/**
 * 绕过反调试的细项开关。
 * 传给 `bypassAntiDebug` 的对象时：未写的项默认开启，显式 `false` 关闭；`true` 则全部开启。
 */
export type BypassAntiDebugFeatures = {
  /**
   * 屏蔽 `console.clear` 刷屏。
   * 默认值：`true`
   */
  consoleClear?: boolean;
  /**
   * 屏蔽 `console.table`。
   * 默认值：`true`
   */
  consoleTable?: boolean;
  /**
   * 过滤 `console.log` 参数中的 function / 自定义 getter / `toString` 覆盖 / 性能探测大数组。
   * 默认值：`true`
   */
  consoleLog?: boolean;
  /**
   * 剥离通过 `Function` 构造注入的 `debugger`，并打断死循环式注入。
   * 默认值：`true`
   */
  debugger?: boolean;
  /**
   * `iframe` 加载后把已改写的 `console` 同步进子 frame。
   * 默认值：`true`
   */
  iframeConsole?: boolean;
};

/** 解析后的开关；全关时不注入脚本 */
export type ResolvedBypassAntiDebug = {
  consoleClear: boolean;
  consoleTable: boolean;
  consoleLog: boolean;
  debugger: boolean;
  iframeConsole: boolean;
};

const ALL_ON: ResolvedBypassAntiDebug = {
  consoleClear: true,
  consoleTable: true,
  consoleLog: true,
  debugger: true,
  iframeConsole: true,
};

/** `true` / `{}` 全开；对象未写的项默认开，显式 `false` 关；全关或未传 / `false` 返回 `null` */
export function resolveBypassAntiDebug(
  opt: boolean | BypassAntiDebugFeatures | undefined,
): ResolvedBypassAntiDebug | null {
  if (opt == null || opt === false) return null;
  if (opt === true) return { ...ALL_ON };

  const resolved: ResolvedBypassAntiDebug = {
    consoleClear: opt.consoleClear !== false,
    consoleTable: opt.consoleTable !== false,
    consoleLog: opt.consoleLog !== false,
    debugger: opt.debugger !== false,
    iframeConsole: opt.iframeConsole !== false,
  };
  if (
    !resolved.consoleClear &&
    !resolved.consoleTable &&
    !resolved.consoleLog &&
    !resolved.debugger &&
    !resolved.iframeConsole
  ) {
    return null;
  }
  return resolved;
}

const SHARED = /* js */ `
  const Proxy = window.Proxy;
  const Object = window.Object;
  const Array = window.Array;

  const Originals = {
    log: console.log,
    warn: console.warn,
    table: console.table,
    clear: console.clear,
    functionConstructor: window.Function.prototype.constructor,
    createElement: document.createElement,
  };

  const cutoffs = {
    table: { amount: 5, within: 5000 },
    clear: { amount: 5, within: 5000 },
    redactedLog: { amount: 5, within: 5000 },
    debugger: { amount: 10, within: 10000 },
    debuggerThrow: { amount: 10, within: 10000 },
  };

  function shouldLog(type) {
    const cutoff = cutoffs[type];
    if (cutoff.tripped) return false;
    cutoff.current = cutoff.current || 0;
    const now = Date.now();
    cutoff.last = cutoff.last || now;

    if (now - cutoff.last > cutoff.within) {
      cutoff.current = 0;
    }

    cutoff.last = now;
    cutoff.current++;

    if (cutoff.current > cutoff.amount) {
      Originals.warn("Limit reached! Will now ignore " + type);
      cutoff.tripped = true;
      return false;
    }

    return true;
  }

  function wrapFn(newFn, old) {
    return new Proxy(newFn, {
      get: function (target, prop) {
        if (prop === "apply" || prop === "bind" || prop === "call") {
          return target[prop];
        }
        return old[prop];
      },
    });
  }
`;

const CONSOLE_LOG = /* js */ `
  window.console.log = wrapFn((...args) => {
    let redactedCount = 0;
    const newArgs = args.map((a) => {
      if (typeof a === "function") {
        redactedCount++;
        return "Redacted Function";
      }
      if (typeof a !== "object" || a === null) return a;

      const props = Object.getOwnPropertyDescriptors(a);
      for (const name in props) {
        if (props[name].get !== undefined) {
          redactedCount++;
          return "Redacted Getter";
        }
        if (name === "toString") {
          redactedCount++;
          return "Redacted Str";
        }
      }

      if (Array.isArray(a) && a.length === 50 && typeof a[0] === "object") {
        redactedCount++;
        return "Redacted LargeObjArray";
      }

      return a;
    });

    if (redactedCount >= Math.max(args.length - 1, 1)) {
      if (!shouldLog("redactedLog")) return;
    }

    return Originals.log.apply(console, newArgs);
  }, Originals.log);
`;

const CONSOLE_TABLE = /* js */ `
  window.console.table = wrapFn(() => {
    if (shouldLog("table")) {
      Originals.warn("Redacted table");
    }
  }, Originals.table);
`;

const CONSOLE_CLEAR = /* js */ `
  window.console.clear = wrapFn(() => {
    if (shouldLog("clear")) {
      Originals.warn("Prevented clear");
    }
  }, Originals.clear);
`;

const DEBUGGER = /* js */ `
  let debugCount = 0;
  window.Function.prototype.constructor = wrapFn((...args) => {
    const originalFn = Originals.functionConstructor.apply(this, args);
    const fnContent = args[0];
    if (fnContent && String(fnContent).includes("debugger")) {
      if (shouldLog("debugger")) {
        Originals.warn("Prevented debugger");
      }
      debugCount++;
      if (debugCount > 100) {
        if (shouldLog("debuggerThrow")) {
          Originals.warn("Debugger loop detected! Throwing error to stop execution");
        }
        throw new Error("You bad!");
      }
      setTimeout(() => {
        debugCount--;
      }, 1);
      const newArgs = args.slice(0);
      newArgs[0] = String(args[0]).replaceAll("debugger", "");
      return new Proxy(Originals.functionConstructor.apply(this, newArgs), {
        get: function (target, prop) {
          if (prop === "toString") {
            return originalFn.toString;
          }
          return target[prop];
        },
      });
    }
    return originalFn;
  }, Originals.functionConstructor);
`;

const IFRAME_CONSOLE = /* js */ `
  document.createElement = wrapFn((el, o) => {
    const string = el.toString();
    const element = Originals.createElement.apply(document, [string, o]);
    if (string.toLowerCase() === "iframe") {
      element.addEventListener("load", () => {
        try {
          element.contentWindow.window.console = window.console;
        } catch (_) {}
      });
    }
    return element;
  }, Originals.createElement);
`;

/**
 * 按开关拼接注入脚本（只包含开启的能力）。
 * 逻辑改编自 https://github.com/Andrews54757/Anti-Anti-Debug
 */
export function buildBypassAntiDebugScript(flags: ResolvedBypassAntiDebug): string {
  const parts = [
    SHARED,
    flags.consoleLog ? CONSOLE_LOG : '',
    flags.consoleTable ? CONSOLE_TABLE : '',
    flags.consoleClear ? CONSOLE_CLEAR : '',
    flags.debugger ? DEBUGGER : '',
    flags.iframeConsole ? IFRAME_CONSOLE : '',
  ];
  return `(() => {${parts.join('')}})();`;
}
