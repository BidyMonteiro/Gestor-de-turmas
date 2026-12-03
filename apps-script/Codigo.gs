/**
 * GESTOR DE TURMAS — Backend no Google Sheets
 * ---------------------------------------------
 * Guarda e devolve todos os dados da app numa folha chamada "dados".
 * Instruções de instalação estão no ficheiro "Instrucoes.txt".
 *
 * ATENÇÃO: esta ligação não tem palavra-passe. Quem tiver o endereço
 * da app pode ler e alterar os dados. Não partilhe o endereço com estranhos.
 */

var NOME_FOLHA = 'dados';
var CELULA = 'A1';

/** Garante que a folha existe e devolve-a. */
function _folha() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(NOME_FOLHA);
  if (!sh) {
    sh = ss.insertSheet(NOME_FOLHA);
    sh.getRange(CELULA).setValue('');
  }
  return sh;
}

/** GET: a app pede os dados guardados. */
function doGet(e) {
  var valor = _folha().getRange(CELULA).getValue();
  var saida = valor ? String(valor) : '{}';
  return ContentService
    .createTextOutput(saida)
    .setMimeType(ContentService.MimeType.JSON);
}

/** POST: a app envia os dados para guardar. */
function doPost(e) {
  try {
    var corpo = e.postData.contents;   // JSON com todos os dados
    _folha().getRange(CELULA).setValue(corpo);
    return ContentService
      .createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, erro: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
