# WhatsApp: links e mensagem

O site existe para abrir uma conversa já com tudo escrito, para que o dono responda só o que
importa (o horário, o total, o prazo) e não precise perguntar "qual serviço?", "qual dia?".

## Como montar

Parta de `assets/whatsapp.js`. Um único arquivo monta **todos** os links do site:

- Todo link de ação tem `data-agendar` (ou `data-pedido`); os de um item específico têm
  `data-servico="Nome"`. O preço é lido do próprio link, do mesmo texto que o cliente vê.
  Assim o preço da mensagem nunca diverge da tabela.
- Sem JavaScript, o `href` escrito no HTML (`https://wa.me/<número>`) continua abrindo a conversa.
- Se houver uma ficha (escolher serviço, dia, período), a lista de serviços é **lida da tabela
  de preços**, não duplicada.

## Formato da mensagem

```
Olá! 👋 Vim pelo site e quero agendar um horário.

💈 Serviço: Platinado
💰 Valor: R$ 180
📅 Dia: amanhã, sábado, 5/12
🕐 Período: manhã, das 9h às 12h

Quais horários estão livres?
```

- Um ícone e uma informação por linha; cada linha só entra se tiver valor.
- Sem escolha nenhuma, tudo numa linha: "Olá! 👋 Vim pelo site e quero agendar um horário.
  Quais horários estão livres?"
- Ícone coerente com o negócio na linha do item (💈 barbearia, 💇 salão, 🍔 lanchonete,
  🍕 pizzaria, 🛍️ loja, 🔧 oficina, 🦷 clínica...).
- Termine com uma pergunta clara, que diga ao dono o que responder.

### O que já deu errado (não repita)

- **Sem `*negrito*`.** O WhatsApp só aplica o negrito depois de enviar; na caixa de texto, que é
  onde o cliente lê, muitos aparelhos mostram os asteriscos crus.
- **Link direto `https://api.whatsapp.com/send?phone=<número>&text=<texto>`** no JavaScript.
  O `wa.me` redireciona para lá e, em alguns aparelhos, estraga os emojis no caminho.
- Texto sempre com `encodeURIComponent` (acentos, quebras de linha, `&`, `?`, `#`).
- Para "hoje", só ofereça períodos que ainda não terminaram.
- Ao testar uma mudança na mensagem, use **aba anônima**: o GitHub Pages deixa a página em
  cache por ~10 min e o navegador continua chamando o JS antigo.

## Variações por tipo de negócio

| Negócio | Abertura | Linhas | Pergunta final |
|---|---|---|---|
| Barbearia, salão, clínica | "quero agendar um horário" | serviço, valor, dia, período | "Quais horários estão livres?" |
| Restaurante, lanchonete | "quero fazer um pedido" | itens com quantidade, total, entrega ou retirada, endereço do bairro | "Qual o tempo de entrega?" |
| Loja | "tenho interesse neste produto" | produto, tamanho/cor, valor | "Tem disponível?" |
| Serviço sob orçamento | "quero um orçamento" | serviço, bairro, prazo desejado | "Qual o valor e quando pode vir?" |

## Pedido com sacola

Para restaurante, lanchonete ou loja, parta de `assets/pedido/` (já testado). Guarda a sacola
só na memória da página (sem cookie, sem banco) e monta a mensagem a cada mudança:

```
Olá! 👋 Vim pelo site e quero fazer um pedido.

🍕 2x Margherita grande · R$ 124
🥤 1x Refrigerante lata · R$ 7

💰 Total dos itens: R$ 131
🛵 Entrega: Rua Exemplo, 45, ap 12
💳 Pagamento: Pix
📝 Observação: Sem cebola na metade

Qual o valor da entrega e o tempo de espera?
```

- "Total dos itens", não "Total": a taxa de entrega é combinada na conversa.
- Retirada troca a linha de entrega por "🏃 Retirada no balcão" e a pergunta por
  "Em quanto tempo fica pronto?".
- Fora do horário, a sacola avisa e deixa enviar ("respondemos quando abrirmos").

## Teste automático

`ferramentas/msg.js` do kit abre o site, lê os links e decodifica a mensagem gerada.
Com sacola: `node msg.js --sacola` põe itens, abre o painel e lê o botão de enviar.
Rode depois de qualquer mudança em `whatsapp.js` ou na tabela de preços.
