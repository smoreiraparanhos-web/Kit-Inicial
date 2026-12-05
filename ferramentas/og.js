// Imagem de compartilhamento (WhatsApp, Instagram, Facebook): 1200x630, tirada da abertura do
// próprio site, com a mesma identidade. Esconde faixas e menus que não fazem sentido na imagem.
//
// Uso:  node og.js <saida.jpg> [url]
//   ex.: node og.js ../meu-site/img/compartilhar.jpg http://localhost:8811/
// Confira a imagem: o nome do negócio precisa ler bem mesmo pequena, na prévia do WhatsApp.
const { chromium } = require('playwright');

const [, , saida = 'compartilhar.jpg', url = 'http://localhost:8811/'] = process.argv;
// o que não entra na imagem: faixa de aviso, menu, botões e textos longos da abertura
const ESCONDER = '.aviso-demo, body > header, .sacola-barra, .abertura-faixa, .abertura-info, .abertura-acoes, .abertura-sub';

(async () => {
  const navegador = await chromium.launch();
  const ctx = await navegador.newContext({ viewport: { width: 1200, height: 630 }, reducedMotion: 'reduce', bypassCSP: true });
  const pagina = await ctx.newPage();
  await pagina.goto(url, { waitUntil: 'networkidle' });
  await pagina.addStyleTag({ content: `${ESCONDER} { display: none !important; }` });
  await pagina.evaluate(() => document.fonts.ready);
  await pagina.screenshot({ path: saida, type: 'jpeg', quality: 82, clip: { x: 0, y: 0, width: 1200, height: 630 } });
  console.log(`${saida}: 1200x630`);
  await navegador.close();
})();
