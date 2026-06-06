const SHEET_NAME = 'Students';

function doPost(e) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
  ensureHeader(sheet);

  const data = JSON.parse((e && e.postData && e.postData.contents) || '{}');
  sheet.appendRow([
    new Date(),
    data.ownerEmail || '',
    data.studentId || '',
    data.name || '',
    data.regNo || '',
    data.year || '',
    data.createdAt || '',
    data.updatedAt || '',
    data.pageUrl || '',
    data.userAgent || ''
  ]);

  return ContentService
    .createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({ ok: true, app: 'student-profile-sheet' }))
    .setMimeType(ContentService.MimeType.JSON);
}

function ensureHeader(sheet) {
  if (sheet.getLastRow() > 0) return;
  sheet.appendRow([
    'Saved At',
    'Owner Email',
    'Student ID',
    'Name',
    'Registration No',
    'Year',
    'Created At',
    'Updated At',
    'Page URL',
    'User Agent'
  ]);
}
