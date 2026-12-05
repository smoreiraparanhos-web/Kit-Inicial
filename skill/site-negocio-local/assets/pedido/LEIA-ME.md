# Pedido com sacola (restaurante, lanchonete, loja)

Quando o cliente precisa montar um pedido com vários itens, em vez de agendar um horário.
Testado nos sites de demonstração da Lume Pizzaria e da Tostado Burger: na hamburgueria,
entrou sem mudar uma linha do JavaScript, só a configuração do `whatsapp.js`.

| Arquivo | Vai para | O que faz |
|---|---|---|
| `whatsapp.js` | `js/whatsapp.js` | Número, mensagem do pedido e links gerais (`a[data-pedido]`). Substitui o `whatsapp.js` de agendamento. |
| `sacola.js` | `js/sacola.js` | Sacola só na memória da página: os botões do cardápio somam itens, o painel ajusta quantidades, entrega/retirada, pagamento e observação. |
| `sacola.html` | `index.html` | Exemplo dos botões do cardápio + barra fixa + painel (`<dialog>`). |
| `sacola.css` | `css/style.css` | Estilos base e estados. Adapte cores e fontes à identidade (as variáveis são as da pizzaria). |
| `../horario.js` | `js/horario.js` | Opcional: avisa na sacola quando a loja está fechada. |

No `main.js`:

```js
import { prepararLinksGerais } from './whatsapp.js?v=1';
import { iniciarSacola } from './sacola.js?v=1';
import { iniciarHorario } from './horario.js?v=1';

document.documentElement.dataset.modulos = 'ok';
prepararLinksGerais();
// a sacola antes do horário: ela escuta o evento 'horario' que o horário dispara
for (const iniciar of [iniciarSacola, iniciarHorario]) {
  try { iniciar(); } catch (erro) { console.error(erro); }
}
```

## Decisões

- **O preço vem do texto do botão** (`.opcao-preco`). Não existe uma segunda lista de preços em
  JS que possa ficar diferente do cardápio.
- **Sem cookie, sem localStorage, sem servidor.** Fechou a página, a sacola some. A página de
  privacidade pode dizer, com verdade, que o site não guarda nada.
- **Sem JS**, os botões ficam como etiquetas de preço (`pointer-events: none`) e aparece o
  aviso `.cardapio-sem-js` com o link geral do WhatsApp. Nenhum botão morto.
- **`<dialog>` com `showModal()`**: o navegador cuida do foco, do Esc e do fundo inerte.
- **Acessibilidade**: cada botão diz quantos itens já estão na sacola (`aria-label`), e um
  `aria-live` anuncia cada item adicionado.

## Testar

Com o site servido em `localhost:8811`, dentro de `ferramentas/` do kit:

```bash
node msg.js --sacola
```

Clica em dois itens, abre a sacola e mostra a mensagem do botão "Enviar pedido".
