import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** el-GR */
export default I18n.satisfies(zh).define({
  browser_not_ready:
    '[Patchright] Το πρόγραμμα περιήγησης δεν είναι έτοιμο ή αποσυνδέθηκε',
  close_browser_timeout:
    '[Patchright] Λήξη χρόνου κατά το κλείσιμο του προγράμματος περιήγησης',
  close_browser_failed:
    '[Patchright] Το κλείσιμο απέτυχε, αναγκαστικός τερματισμός: {{message}}',
  force_kill_browser:
    '[Patchright] Η διεργασία Chromium τερματίστηκε αναγκαστικά, pid={{pid}}',
  force_kill_failed: '[Patchright] Ο αναγκαστικός τερματισμός απέτυχε: {{message}}',
  close_context_timeout: '[Patchright] Λήξη χρόνου κατά το κλείσιμο του Context',
  close_context_failed: '[Patchright] Αποτυχία κλεισίματος του Context: {{message}}',
  xvfb_start_failed: '[Patchright] Αποτυχία εκκίνησης του Xvfb',
  xvfb_missing_command: '[Patchright] Το {{command}} δεν βρέθηκε. Εγκαταστήστε το xvfb',
  max_concurrent_invalid: '[Patchright] Το maxConcurrent πρέπει να είναι ακέραιος >= 1',
  session_unknown: '[Patchright] άγνωστη ή ήδη κλειστή συνεδρία',
  session_ended: '[Patchright] η συνεδρία έχει κλείσει',
});
