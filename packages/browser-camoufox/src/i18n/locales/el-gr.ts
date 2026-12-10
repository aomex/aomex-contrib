import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** el-GR */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Camoufox] Το πρόγραμμα περιήγησης δεν είναι έτοιμο ή αποσυνδέθηκε',
  close_browser_timeout:
    '[Camoufox] Λήξη χρόνου κατά το κλείσιμο του προγράμματος περιήγησης',
  close_browser_failed:
    '[Camoufox] Το κλείσιμο απέτυχε, αναγκαστικός τερματισμός: {{message}}',
  force_kill_browser:
    '[Camoufox] Η διεργασία Firefox τερματίστηκε αναγκαστικά, pid={{pid}}',
  force_kill_failed: '[Camoufox] Ο αναγκαστικός τερματισμός απέτυχε: {{message}}',
  close_context_timeout: '[Camoufox] Λήξη χρόνου κατά το κλείσιμο του Context',
  close_context_failed: '[Camoufox] Αποτυχία κλεισίματος του Context: {{message}}',
  xvfb_start_failed: '[Camoufox] Αποτυχία εκκίνησης του Xvfb',
  xvfb_missing_command: '[Camoufox] Το {{command}} δεν βρέθηκε. Εγκαταστήστε το xvfb',
  max_concurrent_invalid: '[Camoufox] Το maxConcurrent πρέπει να είναι ακέραιος >= 1',
  session_unknown: '[Camoufox] άγνωστη ή ήδη κλειστή συνεδρία',
  session_ended: '[Camoufox] η συνεδρία έχει κλείσει',
});
