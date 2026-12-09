import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** pt-BR */
export default I18n.satisfies(zh).define({
  browser_not_ready:
    '[Patchright] O navegador não está pronto ou a conexão foi encerrada',
  close_browser_timeout: '[Patchright] Tempo esgotado ao fechar o navegador',
  close_browser_failed: '[Patchright] Falha ao fechar, encerramento forçado: {{message}}',
  force_kill_browser: '[Patchright] Processo do Chromium encerrado à força, pid={{pid}}',
  force_kill_failed: '[Patchright] Falha no encerramento forçado: {{message}}',
  close_context_timeout: '[Patchright] Tempo esgotado ao fechar o Context',
  close_context_failed: '[Patchright] Falha ao fechar o Context: {{message}}',
  xvfb_start_failed: '[Patchright] Falha ao iniciar o Xvfb',
  xvfb_missing_command: '[Patchright] {{command}} não encontrado. Instale xvfb',
  max_concurrent_invalid: '[Patchright] maxConcurrent deve ser um inteiro >= 1',
  session_unknown: '[Patchright] sessão desconhecida ou já fechada',
  session_ended: '[Patchright] a sessão foi fechada',
});
