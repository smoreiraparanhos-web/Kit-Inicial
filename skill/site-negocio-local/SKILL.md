---
name: site-negocio-local
description: Método completo para criar, refinar ou corrigir sites comerciais de pequenos negócios locais (barbearia, salão, restaurante, lanchonete, loja, clínica, estúdio, oficina) no padrão profissional — site estático, HTML semântico, CSP, imagens WebP, conteúdo real, agendamento ou pedido pelo WhatsApp com mensagem pronta e ícones, funcionando mesmo sem JavaScript. Use sempre que o pedido envolver site, landing page ou página de um negócio, comércio ou profissional autônomo, botão ou mensagem de WhatsApp, tabela de preços, cardápio, horário de funcionamento, agendamento, ou ajustes e correções num site desses, mesmo que o pedido não diga "skill" nem "negócio local".
---

# Site de negócio local

Sites para negócios de bairro que vendem por WhatsApp. O objetivo não é impressionar outros
desenvolvedores: é fazer o cliente final **agendar ou pedir em poucos toques**, com uma
identidade visual que o dono reconheça como dele.

O projeto de referência é a barbearia Rodrigues The Barber
(github.com/smoreiraparanhos-web/rodriguesthebarber). Quando estiver em dúvida sobre como
algo foi resolvido, olhe lá.

## Como trabalhar com o dono do kit

Estas regras vêm de erros reais; respeitá-las vale mais do que qualquer técnica.

- **Visual e identidade só mudam com aprovação.** O dono do kit gosta de sites ricos em ornamento e
  personalidade (pedra, ouro, molduras, texturas, animações). "Limpar" ou "deixar coerente"
  removendo ornamentos já resultou em reversão completa. Quando achar que algo visual deve mudar,
  **mostre a proposta antes** (descrição + screenshot ou trecho) e espere o sim.
- **Bugs e funcionalidade podem ser corrigidos direto**, desde que o visual não mude. Prove isso
  com regressão visual (`ferramentas/snap.js` + `diff.py` do kit).
- **Nunca faça merge no site publicado sem ele pedir.** Trabalhe em branch, abra PR, explique.
- **Explique o porquê** de cada decisão técnica importante: ele está aprendendo e quer autonomia.
- Responda em português do Brasil.
- **Entregue o nível avançado na primeira versão.** Ele não quer guiar detalhe por detalhe:
  antes de mostrar, revise o site inteiro sozinho (texto, layout, celular) e corrija o que
  estiver fraco, sem esperar o próximo pedido.

## Princípios de conteúdo

- **Só conteúdo real.** Preços, fotos, avaliações, endereço e horários vêm do cliente. Nunca
  invente número, preço, depoimento ou "mais de X clientes". Se faltar algo, deixe claro no
  código e no relatório que é provisório (ex.: foto de banco de imagens) e diga como trocar.
  A única exceção é o site de demonstração (veja "Modo demonstração").
- **Site pronto para vender, mesmo em teste.** O texto visível (página, título da aba,
  descrição de busca, rodapé, privacidade) nunca diz "demonstração", "teste", "fictício",
  "ilustrativo" nem "a combinar", e não explica a mecânica ("toque no tamanho e o item vai
  para o pedido", "o duplo leva dois discos"). Quem visita entende sozinho. Nota para quem
  programa vai em comentário no código ou no LEIA-ME.
- **Sem ambiguidade, sem palavra sobrando, sem repetir a mesma informação** em dois lugares
  da mesma dobra. Leia cada frase perguntando: alguém poderia entender o contrário?
  (Ex. real: "Melhor corte pelo menor preço não existe" soava como crítica ao próprio preço.)
- **O nome da marca escrito de um único jeito** em todo lugar (título, rodapé, JSON-LD, docs),
  igual ao do Google e do Instagram.

## Modo demonstração

Para mostrar a um cliente em potencial antes de fechar, ou para testar o kit, o site pode ter
conteúdo fictício. A página continua com cara de negócio pronto (nenhum aviso visível de
demonstração, veja "Site pronto para vender"); a proteção fica no que não aparece:

- `<meta name="robots" content="noindex">` em todas as páginas: o Google não indexa.
- Comentário no código e LEIA-ME dizendo que o negócio é fictício.
- WhatsApp `5500000000000` (DDD 00 não existe): nenhum teste chega a uma pessoa real.
- Preços plausíveis para a região, endereço inventado sem número de rua real conhecido.
- Mesmo na demonstração, **nada de avaliações, notas ou "mais de X clientes"**: o cliente
  pode achar que é para manter. Sem seção de avaliações até existirem avaliações reais.
- LEIA-ME começa com "NEGÓCIO FICTÍCIO" e lista tudo o que precisa trocar.
- Sem domínio: sitemap e robots com `SEU-DOMINIO`, como pendência (ver checklist).

Ao virar site real, tire o `noindex` e troque número, preços e endereço.

## Fluxo

1. **Briefing** — preencha `references/briefing.md` com o que o usuário passou. Pergunte só o
   que faltar e for bloqueante (nome, WhatsApp, serviços e preços, endereço, horário, fotos).
2. **Estrutura** — siga `references/padrao-tecnico.md`: arquivos, HTML, CSS, JS, segurança.
3. **WhatsApp** — siga `references/whatsapp.md`. Agendamento (barbearia, salão, clínica):
   parta de `assets/whatsapp.js`. Pedido com vários itens (restaurante, lanchonete, loja):
   parta de `assets/pedido/` (sacola pronta; leia o LEIA-ME de lá).
4. **Verificação** — rode o checklist de `references/checklist-entrega.md` antes de dizer que
   terminou. Olhe os screenshots você mesmo (os testes automáticos não veem sobreposição nem
   botão fora da primeira tela) e mostre desktop e celular ao usuário.
5. **Publicação** — branch + PR com descrição clara; o merge é dele. Lembre-o de testar em aba
   anônima (cache do GitHub Pages dura ~10 min).

## Ao corrigir um site existente

- Leia o `LEIA-ME`/`CLAUDE.md` do projeto primeiro; ele registra decisões do cliente.
- Tire o baseline de screenshots **antes** de mexer (`snap.js base`).
- Edite a regra CSS onde ela já existe. **Nunca empilhe uma camada de sobrescritas no fim do
  arquivo** — foi assim que a barbearia chegou a 47 seletores duplicados e a um bug de colisão.
- Um commit por assunto, mensagem em português explicando o problema e a causa.
- Ao final: `snap.js depois` + `diff.py base depois`. Diferença só onde a mudança pretendia.

## Referências

| Arquivo | Quando ler |
|---|---|
| `references/briefing.md` | Início de todo projeto novo |
| `references/padrao-tecnico.md` | Ao criar ou reorganizar arquivos, HTML, CSS, JS, CSP |
| `references/whatsapp.md` | Qualquer coisa envolvendo links ou mensagem do WhatsApp |
| `references/checklist-entrega.md` | Antes de entregar ou abrir PR |
| `assets/` | Arquivos-base para copiar no projeto (whatsapp.js, horario.js, script do head, _headers, robots, sitemap, LEIA-ME do cliente) |
| `assets/pedido/` | Sacola de pedido pelo WhatsApp: JS, HTML, CSS e instruções |
