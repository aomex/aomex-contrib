import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** pt-BR */
export default I18n.satisfies(zh).define({
  browser_not_ready:
    '[Patchright] O navegador não está pronto ou a conexão foi encerrada',
  close_browser_timeout: 'Tempo esgotado ao fechar o navegador',
  close_browser_failed: '[Patchright] Falha ao fechar, encerramento forçado: {{message}}',
  force_kill_browser: '[Patchright] Processo do Chromium encerrado à força, pid={{pid}}',
  force_kill_failed: '[Patchright] Falha no encerramento forçado: {{message}}',
  close_context_timeout: 'Tempo esgotado ao fechar o Context',
  close_context_failed: '[Patchright] Falha ao fechar o Context: {{message}}',
  xvfb_exited: 'Xvfb encerrou, code={{code}}',
  xvfb_start_failed: 'Falha ao iniciar o Xvfb',
  max_concurrent_invalid: 'maxConcurrent deve ser um inteiro >= 1',
});
