// Abre o site, lê os links do WhatsApp e mostra a mensagem exata que cada um gera.
// Uso:  node msg.js [url]
const { chromium } = require('playwright');
const url = process.argv[2] || 'http://localhost:8811/';

(async () => {
  const navegador = await chromium.launch();
  const pagina = await navegador.newPage({ viewport: { width: 390, height: 844 } });
  const erros = [];
  pagina.on('pageerror', (e) => erros.push(e.message));
  await pagina.goto(url);
  await pagina.waitForTimeout(800);
  const links = await pagina.$$eval('a[data-agendar]', (as) => {
    const vistos = new Set();
    return as.map((a) => ({ nome: a.dataset.servico || a.textContent.trim().slice(0, 40), href: a.href }))
      .filter((l) => !vistos.has(l.nome) && vistos.add(l.nome));
  });
  for (const { nome, href } of links.slice(0, 4)) {
    const u = new URL(href);
    const texto = u.searchParams.get('text');
    console.log(`--- ${nome}\n${u.origin}${u.pathname}\n${texto ?? '(sem mensagem: o JS não rodou?)'}\n`);
    if (texto && /\*[^*]+\*/.test(texto)) console.log('⚠ tem *asteriscos*: aparecem crus na caixa de texto\n');
    if (u.hostname === 'wa.me' && texto) console.log('⚠ use api.whatsapp.com/send: o wa.me pode estragar emojis\n');
  }
  console.log(`${links.length} links de ação;`, erros.length ? erros : 'sem erros');
  await navegador.close();
})();
