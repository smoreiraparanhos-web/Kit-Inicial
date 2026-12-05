# Padrão técnico

Site estático, sem framework e sem build: abre direto no GitHub Pages ou Cloudflare Pages,
qualquer pessoa consegue manter, e não há dependência que quebre daqui a dois anos.

## Estrutura de pastas

```
index.html            página única
privacidade.html      política de privacidade (o site não coleta dados: diga isso)
favicon.svg, apple-touch-icon.png
robots.txt, sitemap.xml
_headers              cabeçalhos de segurança (valem no Cloudflare Pages/Netlify)
_config.yml           tira docs/ e LEIA-ME do site público no GitHub Pages
css/style.css         um arquivo, organizado por seção na ordem da página
fonts/                fontes servidas pelo próprio site (woff2, só subconjunto latino) + licença
img/                  WebP em duas larguras (480 e 900) + JPG 1200x630 para compartilhar
                      (sem foto boa? ferramentas/og.js tira da abertura do site)
js/main.js            ponto de entrada: importa os módulos e inicia cada um em try/catch
js/whatsapp.js        número e mensagem (ver whatsapp.md)
js/horario.js         horário e aviso aberto/fechado (parta de assets/horario.js)
js/sacola.js          pedido com vários itens (parta de assets/pedido/)
js/<módulo>.js        um arquivo por responsabilidade (galeria, mapa, efeitos...)
docs/                 decisões e pendências que não vão para o site
LEIA-ME.txt           manual para quem mantém: onde mudar preço, horário, número, fotos
```

## HTML

- Semântico: `header`, `nav`, `main`, `section` com `aria-labelledby`, `address`, `table`
  para horários, `dialog` para foto ampliada, `figure`/`figcaption`.
- Um `h1` (o nome do negócio); cada seção com seu `h2`.
- Link "Pular para o conteúdo" no início.
- Imagens: `width` e `height` sempre (evita a página pular), `srcset` + `sizes`,
  `loading="lazy"` fora da primeira dobra, `fetchpriority="high"` + `preload` na foto principal.
- `alt` descritivo nas fotos de conteúdo; `alt=""` nas decorativas.
- `<head>` completo: title com cidade, description, Open Graph com imagem 1200x630,
  canonical, theme-color, JSON-LD do tipo certo (`BarberShop`, `Restaurant`, `Store`...) com
  endereço, geo, horário, telefone, `priceRange` e `sameAs`.
- Todo link que abre o WhatsApp funciona **sem JavaScript** (href `https://wa.me/<número>`);
  o JS só acrescenta a mensagem.

## CSS

- Variáveis no `:root` para cores, fontes, espaçamentos e larguras.
- Organizado por seção, na ordem em que aparecem na página, com comentário de cabeçalho.
- **Cada ajuste vai na regra que já existe.** Não acrescente blocos de sobrescrita no fim do
  arquivo; isso cria seletores duplicados e regras mortas que ninguém entende depois.
- **Nomes de classe com prefixo do componente** (`.nicho-placa`, `.porta-placa`), nunca genéricos
  como `.placa` ou `.card` usados em dois lugares — na barbearia, duas `.placa` vazavam estilos
  uma na outra e a placa do endereço ficava fora do lugar.
- Animações: só `transform` e `opacity` (rodam na GPU); tudo dentro de
  `@media (prefers-reduced-motion: no-preference)` ou desligado em `reduce`.
- `text-wrap: balance` em títulos, `pretty` em parágrafos.
- Celular primeiro: testar em 390 px de largura; nada de rolagem horizontal.

## Conteúdo escondido até a animação

Se algo começa com `opacity: 0` esperando o JS animar, o conteúdo precisa aparecer mesmo
que o JS falhe. Padrão usado (copie `assets/script-head.html`):

1. No `<head>`, um script mínimo marca `html.js` e agenda: se em 3 s o atributo
   `data-modulos` não existir, remove a classe `js`.
2. O CSS esconde só com o prefixo `.js` (`.js .titulo { opacity: 0 }`).
3. A primeira linha do `main.js` depois dos imports faz
   `document.documentElement.dataset.modulos = 'ok'`.

Qualquer recurso que dependa de JS (botão "ver todas as fotos", ficha) também fica atrás de
`.js`, para que sem JS o conteúdo apareça inteiro e nenhum botão morto fique na tela.

## JavaScript

- ES modules (`type="module"`), sem bibliotecas.
- `main.js` inicia cada módulo dentro de `try/catch`: um efeito com erro não derruba o
  agendamento.
- Scroll com `requestAnimationFrame` e `passive: true`; aparecer na tela com
  `IntersectionObserver`.
- Datas e horários sempre no fuso `America/Sao_Paulo`, seja qual for o fuso do visitante.
- Cache: todo `?v=N` (no HTML e nos imports) sobe junto quando CSS ou JS mudam.

## Segurança e privacidade

- CSP em `<meta>` (o GitHub Pages não permite cabeçalhos) e completa no `_headers`:
  `default-src 'none'`, scripts e estilos só do próprio site, o script do head liberado por
  hash `sha256`, `frame-src` só para o mapa do Google. Sem `'unsafe-inline'`.
- Ao mudar o script do head, gere o hash de novo:
  `printf '%s' "<conteúdo do script>" | openssl dgst -sha256 -binary | base64`
- Mapa do Google só carrega quando o visitante pede (botão), para não enviar dados ao Google
  só por abrir a página.
- Fontes no próprio site (nada de Google Fonts).
- Sem formulário que guarde dados, sem cookies, sem rastreamento: o agendamento é a conversa
  no WhatsApp. Diga isso na página de privacidade.
- Links externos com `rel="noopener noreferrer"`.
