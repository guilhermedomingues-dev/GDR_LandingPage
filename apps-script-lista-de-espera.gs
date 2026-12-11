/**
 * GDR – Lista de espera da landing page
 * Recebe o formulário da landing e grava uma linha por cadastro.
 */
const PLANILHA_ID = '14POgPOap6Z3p-ODx6_bSA5tXDOl0IUzkomYhSxdS3WE';
const ABA = 'Lista de espera';
const COLUNAS = ['Data e hora', 'Nome', 'WhatsApp', 'Gado de corte', 'Lavoura', 'Leite', 'Cavalos', 'Origem'];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const p = (e && e.parameter) || {};
    if (p.site) return resposta({ ok: true }); // campo escondido: robô de spam
    const nome = String(p.nome || '').trim().slice(0, 120);
    const zap = String(p.zap || '').replace(/\D/g, '');
    if (!nome || zap.length < 10) return resposta({ ok: false, erro: 'dados incompletos' });

    const prod = String(p.prod || '').split(',');
    const marca = k => (prod.indexOf(k) >= 0 ? 'Sim' : '');
    const aba = pegarAba();
    aba.appendRow([
      new Date(),
      nome,
      formatarZap(zap),
      marca('corte'), marca('lavoura'), marca('leite'), marca('cavalos'),
      String(p.origem || 'landing').slice(0, 80)
    ]);
    return resposta({ ok: true });
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return resposta({ ok: true, status: 'GDR lista de espera no ar' });
}

function pegarAba() {
  const ss = SpreadsheetApp.openById(PLANILHA_ID);
  let aba = ss.getSheetByName(ABA);
  if (!aba) aba = ss.insertSheet(ABA);
  if (aba.getLastRow() === 0) {
    aba.appendRow(COLUNAS);
    aba.getRange(1, 1, 1, COLUNAS.length).setFontWeight('bold').setBackground('#E6EEE3');
    aba.setFrozenRows(1);
    aba.getRange('A:A').setNumberFormat('dd/MM/yyyy HH:mm');
    aba.getRange('C:C').setNumberFormat('@');
  }
  return aba;
}

function formatarZap(d) {
  if (d.startsWith('55') && d.length > 11) d = d.slice(2);
  if (d.length === 11) return '(' + d.slice(0, 2) + ') ' + d.slice(2, 3) + ' ' + d.slice(3, 7) + '-' + d.slice(7);
  if (d.length === 10) return '(' + d.slice(0, 2) + ') ' + d.slice(2, 6) + '-' + d.slice(6);
  return d;
}

function resposta(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

/** Rode uma vez no editor para criar o cabeçalho e testar. */
function testar() {
  doPost({ parameter: { nome: 'Teste GDR', zap: '31999999999', prod: 'corte,leite', origem: 'teste' } });
}
