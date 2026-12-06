// Screenshots determinísticos da página inteira (desktop 1440 e celular 390) para comparar
// antes/depois. Relógio fixo e animações desligadas: duas execuções iguais dão pixels iguais.
//
// Uso:  node snap.js <pasta-saida> [url]
//   ex.: node snap.js base http://localhost:8811/
// Também grava celular-tela1.png (só a primeira tela do celular) e diz se o botão principal
// (BOTAO_PRINCIPAL) aparece nela sem rolar.
// Sirva o site antes:  python3 -m http.server 8811   (dentro da pasta do site)
const { chromium } = require('playwright');
const fs = require('fs');

const [, , saida = 'snap', url = 'http://localhost:8811/'] = process.argv;
// sexta à tarde: casa aberta, ficha com períodos. Para negócio da noite, troque na linha de comando:
//   RELOGIO=2026-12-04T20:00:00-03:00 node snap.js aberto
const RELOGIO = process.env.RELOGIO || '2026-12-04T15:26:00-03:00';
// Elementos fixos na tela (topo grudado, barra da sacola) aparecem repetidos no print da página
// inteira. Eles são achados pelo CSS calculado: position fixed, ou sticky direto no <body>.
// Uma lista de seletores escondia por engano partes do conteúdo (ex.: <header> do cardápio).
// botão de ação principal da abertura (o primeiro que existir)
const BOTAO_PRINCIPAL = '.abertura a.botao, main a[data-agendar], main a[data-pedido], main .botao';

fs.mkdirSync(saida, { recursive: true });
(async () => {
  const navegador = await chromium.launch();
  for (const [nome, largura, altura] of [['desktop', 1440, 900], ['celular', 390, 844]]) {
    const ctx = await navegador.newContext({ viewport: { width: largura, height: altura }, reducedMotion: 'reduce' });
    const pagina = await ctx.newPage();
    await pagina.clock.setFixedTime(new Date(RELOGIO));
    const erros = [];
    pagina.on('pageerror', (e) => erros.push(e.message));
    pagina.on('console', (m) => m.type() === 'error' && erros.push(m.text()));
    await pagina.goto(url);
    await pagina.waitForTimeout(800);
    if (nome === 'celular') {
      await pagina.screenshot({ path: `${saida}/celular-tela1.png` });
      const caixa = await pagina.locator(BOTAO_PRINCIPAL).first().boundingBox().catch(() => null);
      const ok = caixa && caixa.y + caixa.height <= altura;
      console.log(ok ? 'celular: botão principal visível na primeira tela'
        : '⚠ celular: o botão principal NÃO aparece na primeira tela (veja celular-tela1.png)');
    }
    // rola até o fim para disparar lazy-loading e revelações ao rolar
    const total = await pagina.evaluate(() => document.body.scrollHeight);
    for (let y = 0; y < total; y += altura / 2) {
      await pagina.evaluate((y) => scrollTo(0, y), y);
      await pagina.waitForTimeout(60);
    }
    await pagina.evaluate(() => scrollTo(0, 0));
    await pagina.waitForTimeout(400);
    await pagina.evaluate(() => {
      for (const el of document.querySelectorAll('body *')) {
        const pos = getComputedStyle(el).position;
        if (pos === 'fixed' || (pos === 'sticky' && el.parentElement === document.body)) el.style.visibility = 'hidden';
      }
    });
    await pagina.screenshot({ path: `${saida}/${nome}.png`, fullPage: true });
    const larguraExtra = await pagina.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    console.log(`${nome}: altura ${total}px, rolagem horizontal ${larguraExtra}px,`, erros.length ? erros : 'sem erros');
    await ctx.close();
  }
  await navegador.close();
})();
