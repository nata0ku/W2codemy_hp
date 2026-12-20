// Kainails在庫管理 backend. Paste into Apps Script bound to spreadsheet
// 1SwhpNxdIzATB-rI-Whop2oRhvpnLFO-ZNPNaIdSBfHI, deploy as Web app:
// Execute as: Me / Who has access: Anyone. Copy the /exec URL into the app's ⚙共有設定.
const SHEET_ID='1SwhpNxdIzATB-rI-Whop2oRhvpnLFO-ZNPNaIdSBfHI';
function sheet(){return SpreadsheetApp.openById(SHEET_ID).getSheetByName('state');}
function doGet(){
  const v=sheet().getRange('A1').getValue();
  return ContentService.createTextOutput(v||'{}').setMimeType(ContentService.MimeType.JSON);
}
function doPost(e){
  const lock=LockService.getScriptLock(); lock.waitLock(10000);
  try{
    const body=e.postData.contents; JSON.parse(body);
    sheet().getRange('A1').setValue(body);
    sheet().getRange('B1').setValue(new Date());
    return ContentService.createTextOutput('{"ok":true}').setMimeType(ContentService.MimeType.JSON);
  } finally { lock.releaseLock(); }
}
