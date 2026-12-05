/**
 * UMD Loop website forms: stores each submission in this Google Sheet and
 * emails the team. Deploy as a web app (see docs/forms.md).
 *
 * Each form gets its own tab, named after the form ("contact", "interest").
 * Columns are created from the field names in src/content/forms.yaml the
 * first time a field arrives, so adding a question needs no change here.
 */
const NOTIFY = 'umdloop@gmail.com';
const IGNORED = ['form', 'website', 'elapsed'];
const MIN_MS = 3000; // faster than a person can fill a form: treat as a bot

function doPost(e) {
  const p = (e && e.parameter) || {};
  try {
    // Bots fill the hidden "website" field or submit instantly. Pretend to
    // accept so they do not retry, but store nothing.
    if (p.website || Number(p.elapsed || 0) < MIN_MS) return json({ ok: true });

    const form = String(p.form || '').replace(/[^a-z0-9_-]/gi, '') || 'unknown';
    const fields = Object.keys(p).filter((k) => IGNORED.indexOf(k) === -1);

    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      const book = SpreadsheetApp.getActiveSpreadsheet();
      const sheet = book.getSheetByName(form) || book.insertSheet(form);
      if (sheet.getLastRow() === 0) sheet.appendRow(['Submitted']);
      const headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
      fields.forEach((f) => {
        if (headers.indexOf(f) === -1) {
          headers.push(f);
          sheet.getRange(1, headers.length).setValue(f);
        }
      });
      sheet.appendRow(headers.map((h) => (h === 'Submitted' ? new Date() : cell(p[h]))));
    } finally {
      lock.releaseLock();
    }

    const who = [p.first_name, p.last_name].filter(Boolean).join(' ') || 'someone';
    const body = fields.map((f) => f + ':\n' + p[f]).join('\n\n');
    const options = {};
    if (/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(p.email || '')) options.replyTo = p.email;
    MailApp.sendEmail(NOTIFY, 'Website ' + form + ' form from ' + who, body, options);

    return json({ ok: true });
  } catch (err) {
    return json({ ok: false, error: String(err) });
  }
}

/** A value starting with = + - or @ would run as a spreadsheet formula. */
function cell(v) {
  const s = v == null ? '' : String(v);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
