/**
 * Echobeam website → Google Sheet (brief backup)
 *
 * Paste this whole file into the sheet's Apps Script editor (Extensions → Apps Script).
 * Setup steps: docs/contact-form-setup.md
 */

// Must match SHEET_WEBHOOK_TOKEN in the website's .env
const TOKEN = "PASTE-YOUR-LONG-RANDOM-TOKEN-HERE";

const SHEET_NAME = "Briefs";
const HEADERS = ["Received", "Name", "Email", "Phone", "Company", "Services", "Budget", "Timeline", "Message", "Status"];

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    if (data.token !== TOKEN) return json({ ok: false, error: "unauthorised" });

    const book = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = book.getSheetByName(SHEET_NAME) || book.insertSheet(SHEET_NAME);
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
      sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
      sheet.setFrozenRows(1);
    }

    // Prefix values that look like formulas so a submission can't run spreadsheet code.
    const safe = (v) => {
      const s = String(v == null ? "" : v);
      return /^[=+\-@]/.test(s) ? "'" + s : s;
    };

    sheet.appendRow([
      new Date(data.submittedAt),
      safe(data.name),
      safe(data.email),
      safe(data.phone),
      safe(data.company),
      safe(data.services),
      safe(data.budget),
      safe(data.timeline),
      safe(data.message),
      "New",
    ]);
    return json({ ok: true });
  } catch (err) {
    return json({ ok: false, error: String(err) });
  }
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
