// Abre o site e mostra a mensagem exata que os links do WhatsApp geram.
// Uso:  node msg.js [url]            links de agendamento (a[data-agendar]) e gerais (a[data-pedido])
//       node msg.js --sacola [url]   põe dois itens na sacola e lê o botão "Enviar pedido"
const { chromium } = require('playwright');
const args = process.argv.slice(2);
const sacola = args.includes('--sacola');
const url = args.find((a) => !a.startsWith('--')) || 'http://localhost:8811/';

function conferir(nome, href) {
  const u = new URL(href);
  const texto = u.searchParams.get('text');
  console.log(`--- ${nome}\n${u.origin}${u.pathname}\n${texto ?? '(sem mensagem: o JS não rodou?)'}\n`);
  if (texto && /\*[^*]+\*/.test(texto)) console.log('⚠ tem *asteriscos*: aparecem crus na caixa de texto\n');
  if (u.hostname === 'wa.me' && texto) console.log('⚠ use api.whatsapp.com/send: o wa.me pode estragar emojis\n');
}

(async () => {
  const navegador = await chromium.launch();
  const pagina = await navegador.newPage({ viewport: { width: 390, height: 844 } });
  const erros = [];
  pagina.on('pageerror', (e) => erros.push(e.message));
  await pagina.goto(url);
  await pagina.waitForTimeout(800);

  if (sacola) {
    const botoes = pagina.locator('.opcao[data-item]');
    const total = await botoes.count();
    if (!total) throw new Error('Nenhum botão .opcao[data-item] no cardápio.');
    await botoes.nth(0).click();
    await botoes.nth(0).click();
    await botoes.nth(total - 1).click();
    await pagina.click('#sacola-abrir');
    const endereco = pagina.locator('#endereco');
    if (await endereco.isVisible()) await endereco.fill('Rua de Teste, 10');
    conferir('Sacola: 2x primeiro item + 1x último, entrega', await pagina.getAttribute('#sacola-enviar', 'href'));
    const retirada = pagina.locator('input[name="modo"][value="retirada"]');
    if (await retirada.count()) {
      await retirada.check();
      conferir('Sacola: retirada', await pagina.getAttribute('#sacola-enviar', 'href'));
    }
  } else {
    const links = await pagina.$$eval('a[data-agendar], a[data-pedido]', (as) => {
      const vistos = new Set();
      return as.map((a) => ({ nome: a.dataset.servico || a.textContent.trim().slice(0, 40), href: a.href }))
        .filter((l) => !vistos.has(l.nome) && vistos.add(l.nome));
    });
    for (const { nome, href } of links.slice(0, 4)) conferir(nome, href);
    console.log(`${links.length} links de ação`);
  }
  console.log(erros.length ? erros : 'sem erros de JavaScript');
  await navegador.close();
})();
