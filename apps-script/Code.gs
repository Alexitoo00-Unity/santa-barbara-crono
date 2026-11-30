// Receptor para a app Crono Santa Bárbara.
// Pegar en: folla de Drive → Extensións → Apps Script → Code.gs
// Despregar: Implementar → Nova implementación → Aplicación web
//            (Executar como: Eu · Quen ten acceso: Calquera)
//
// Recibe:  .../exec?gid=<pestana>&Dorsal=123&Tempo=04/12/2026 11:23:45&key=<CHAVE>
// Engade unha fila na pestana do gid, poñendo cada parámetro na columna
// que teña ese nome na fila 1 (Dorsal, Tempo...). O resto ignórase.

const CHAVE = 'CAMBIAR_ESTA_CHAVE';   // a mesma que en config.js ('' = sen chave)

function doGet(e) {
  const p = e.parameter;
  if (CHAVE && p.key !== CHAVE) return saida({ ok: false, erro: 'chave incorrecta' });
  if (!p.Dorsal || !p.Tempo) return saida({ ok: false, erro: 'faltan Dorsal ou Tempo' });

  const lock = LockService.getScriptLock();
  lock.waitLock(20000);               // varios móbiles á vez: unha fila de cada vez
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const folla = ss.getSheets().find(s => String(s.getSheetId()) === String(p.gid)) || ss.getSheets()[0];
    const cabeceira = folla.getRange(1, 1, 1, folla.getLastColumn()).getValues()[0];
    const fila = cabeceira.map(nome => (nome in p ? p[nome] : ''));
    folla.appendRow(fila);
    return saida({ ok: true, fila: folla.getLastRow() });
  } finally {
    lock.releaseLock();
  }
}

function saida(obx) {
  return ContentService.createTextOutput(JSON.stringify(obx)).setMimeType(ContentService.MimeType.JSON);
}
