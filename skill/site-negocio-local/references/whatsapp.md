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

Para pedidos com carrinho, guarde o carrinho só na memória da página (sem cookie, sem banco)
e monte a mensagem no clique.

## Teste automático

`ferramentas/msg.js` do kit abre o site, clica nos links e decodifica a mensagem gerada.
Rode depois de qualquer mudança em `whatsapp.js` ou na tabela de preços.
