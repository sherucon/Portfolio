/**
 * Google Apps Script webhook for the portfolio contact chat.
 *
 * Paste this file into Extensions > Apps Script inside the Google Sheet,
 * replace SHARED_SECRET, then deploy it as a web app.
 * Full setup steps are in GOOGLE_SHEETS_SETUP.md.
 */

const SHARED_SECRET = "REPLACE_ME";
const SPREADSHEET_ID = "";
const HEADERS = [
  "Created",
  "Session ID",
  "Name",
  "Message",
  "Email",
  "Status",
  "Updated",
  "User agent",
];

/** Where new-lead notifications are sent. */
const NOTIFY_EMAIL = "singhshreyansh288@gmail.com";

function sendNewLeadEmail(values) {
  const lead = values || {};

  try {
    MailApp.sendEmail({
      to: NOTIFY_EMAIL,
      subject: `New portfolio lead: ${lead.name || "unknown"}`,
      body: [
        `Name: ${lead.name || "-"}`,
        `Message: ${lead.message || "-"}`,
        `Email: ${lead.email || "-"}`,
        `Status: ${lead.status || "-"}`,
        `Session: ${lead.sessionId || "-"}`,
        `Created: ${lead.created || new Date()}`,
      ].join("\n"),
    });
  } catch (error) {
    // A failed email must not fail the sheet write.
    console.error("Lead email failed", error);
  }
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);

  try {
    const data = JSON.parse((e.postData && e.postData.contents) || "{}");

    if (SHARED_SECRET && data.secret !== SHARED_SECRET) {
      return json({ ok: false, error: "unauthorized" });
    }

    const sheet = getSheet();
    ensureHeaders(sheet);

    const now = new Date();
    const values = {
      created: now,
      sessionId: clean(data.sessionId),
      name: clean(data.name),
      // `topic` keeps old cached clients working during the field rename.
      message: clean(data.message || data.topic),
      email: clean(data.email),
      status: data.complete === true ? "Complete" : "In progress",
      updated: now,
      userAgent: clean(data.userAgent),
    };

    const { headers, index } = readHeaders(sheet);
    const rowValues = toRow(headers, values);
    const row = findRow(sheet, values.sessionId);

    if (row === -1) {
      sheet.appendRow(rowValues);
      sendNewLeadEmail(values);
    } else {
      const createdIndex = index.get("created");
      if (createdIndex !== undefined) {
        const existing = sheet
          .getRange(row, 1, 1, headers.length)
          .getValues()[0];
        rowValues[createdIndex] = existing[createdIndex] || now;
      }
      sheet.getRange(row, 1, 1, rowValues.length).setValues([rowValues]);
    }

    return json({ ok: true });
  } catch (error) {
    console.error("Lead write failed", error);
    return json({ ok: false, error: String(error) });
  } finally {
    lock.releaseLock();
  }
}

function getSheet() {
  const spreadsheet = SPREADSHEET_ID
    ? SpreadsheetApp.openById(SPREADSHEET_ID)
    : SpreadsheetApp.getActiveSpreadsheet();

  if (!spreadsheet) {
    throw new Error("Set SPREADSHEET_ID when the script is not bound to a sheet");
  }

  return spreadsheet.getSheets()[0];
}

function ensureHeaders(sheet) {
  if (sheet.getLastRow() > 0) return;

  sheet.appendRow(HEADERS);
  sheet.setFrozenRows(1);
  sheet
    .getRange(1, 1, 1, HEADERS.length)
    .setFontWeight("bold")
    .setBackground("#f3f3f3");
}

/**
 * Reads the header row so existing sheets keep working after the field
 * reduction. Old sheets keep their Phone / Anything else columns; new writes
 * simply leave those two blank instead of shifting every value.
 */
function readHeaders(sheet) {
  const headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
  const index = new Map();
  headers.forEach((header, i) => {
    index.set(String(header).trim().toLowerCase(), i);
  });
  return { headers, index };
}

function toRow(headers, values) {
  const fields = {
    created: values.created,
    "session id": values.sessionId,
    name: values.name,
    message: values.message,
    // Existing sheets still call this column Topic.
    topic: values.message,
    email: values.email,
    status: values.status,
    updated: values.updated,
    "user agent": values.userAgent,
  };

  return headers.map((header) => {
    const field = fields[String(header).trim().toLowerCase()];
    return field === undefined ? "" : field;
  });
}

function findRow(sheet, sessionId) {
  if (!sessionId || sheet.getLastRow() < 2) return -1;

  const sessionIds = sheet.getRange(2, 2, sheet.getLastRow() - 1, 1).getValues();
  const index = sessionIds.findIndex((row) => row[0] === sessionId);
  return index === -1 ? -1 : index + 2;
}

function clean(value) {
  return typeof value === "string" ? value.trim().slice(0, 1000) : "";
}

function json(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON,
  );
}
