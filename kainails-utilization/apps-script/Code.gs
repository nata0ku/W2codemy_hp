// 稼働率計算データ保存用 Apps Script
// スプレッドシート「稼働率計算データ（Kainails共有）」に紐づけてデプロイしてください。
const SHEET_ID = '1CLXETvdh6ecgNgtvR8CtNQ7v99aiHYJa-IYt7ApcYtI';

function sheet_() {
  return SpreadsheetApp.openById(SHEET_ID).getSheets()[0];
}
function doGet() {
  const v = sheet_().getRange('B2').getValue();
  return ContentService.createTextOutput(v || '{}')
    .setMimeType(ContentService.MimeType.JSON);
}
function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const body = e.postData.contents;
    JSON.parse(body); // validate
    sheet_().getRange('B2').setValue(body);
    sheet_().getRange('B3').setValue(new Date());
    return ContentService.createTextOutput('{"ok":true}')
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}
