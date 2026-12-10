import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** pt-PT */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Camoufox] O navegador não está pronto ou a ligação foi terminada',
  close_browser_timeout: '[Camoufox] Tempo esgotado ao fechar o navegador',
  close_browser_failed: '[Camoufox] Falha ao fechar, encerramento forçado: {{message}}',
  force_kill_browser: '[Camoufox] Processo do Firefox encerrado à força, pid={{pid}}',
  force_kill_failed: '[Camoufox] Falha no encerramento forçado: {{message}}',
  close_context_timeout: '[Camoufox] Tempo esgotado ao fechar o Context',
  close_context_failed: '[Camoufox] Falha ao fechar o Context: {{message}}',
  xvfb_start_failed: '[Camoufox] Falha ao iniciar o Xvfb',
  xvfb_missing_command: '[Camoufox] {{command}} não encontrado. Instale xvfb',
  max_concurrent_invalid: '[Camoufox] maxConcurrent tem de ser um inteiro >= 1',
  session_unknown: '[Camoufox] sessão desconhecida ou já fechada',
  session_ended: '[Camoufox] a sessão foi fechada',
});
