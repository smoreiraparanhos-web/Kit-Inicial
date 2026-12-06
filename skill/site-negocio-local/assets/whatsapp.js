// Ações pelo WhatsApp: um único ponto monta todos os links do site.
//
// Cada link de ação no index.html tem o atributo data-agendar e, quando é de um item
// específico, data-servico="Nome do item". O preço é lido do próprio link (o mesmo texto que o
// cliente vê na tabela), então a mensagem nunca diverge dos preços.
// Sem JavaScript, o href escrito no HTML (https://wa.me/<número>) continua abrindo a conversa.

// ===== CONFIGURE AQUI =====
// Número comercial, só dígitos: 55 (Brasil) + DDD + número.
export const NUMERO_WHATSAPP = '55DDXXXXXXXXX';
const ABERTURA = 'Olá! 👋 Vim pelo site e quero agendar um horário.';
const PERGUNTA = 'Quais horários estão livres?';
// Ícone da linha do item: 💈 barbearia, 💇 salão, 🍔 lanchonete, 🛍️ loja, 🔧 oficina...
const ICONE_ITEM = '💈';
const ROTULO_ITEM = 'Serviço';
// Seletor do texto de preço dentro de cada link de item.
const SELETOR_PRECO = '.servico-preco';
// ==========================

const LIMITE = 80;
const limpar = (texto) => String(texto ?? '').replace(/\s+/g, ' ').trim().slice(0, LIMITE);

// Preço como aparece na tabela, normalizado: "R$ 35" ou "a partir de R$ 35".
export function precoDoLink(link) {
  return limpar(link.querySelector(SELETOR_PRECO)?.textContent).replace(/^R\$\s*/, 'R$ ');
}

// Um ícone e uma informação por linha; cada linha só entra se tiver valor.
// Sem *negrito*: na caixa de texto, antes de enviar, o WhatsApp mostra os asteriscos crus.
//   Olá! 👋 Vim pelo site e quero agendar um horário.
//
//   💈 Serviço: Platinado
//   💰 Valor: R$ 180
//   📅 Dia: sábado, 5/12
//   🕐 Período: manhã, das 9h às 12h
//
//   Quais horários estão livres?
export function mensagem({ item = '', preco = '', dia = '', periodo = '' } = {}) {
  const nome = limpar(item);
  const detalhes = [
    nome && `${ICONE_ITEM} ${ROTULO_ITEM}: ${nome}`,
    nome && limpar(preco) && `💰 Valor: ${limpar(preco)}`,
    limpar(dia) && `📅 Dia: ${limpar(dia)}`,
    limpar(periodo) && `🕐 Período: ${limpar(periodo)}`,
  ].filter(Boolean);
  return detalhes.length ? `${ABERTURA}\n\n${detalhes.join('\n')}\n\n${PERGUNTA}` : `${ABERTURA} ${PERGUNTA}`;
}

// Link direto para api.whatsapp.com: o wa.me redireciona para lá e, em alguns aparelhos,
// estraga os emojis no caminho. encodeURIComponent cuida de acentos, quebras de linha, & ? #.
export function linkWhatsApp(dados) {
  if (!/^\d{12,13}$/.test(NUMERO_WHATSAPP)) throw new Error('Número do WhatsApp inválido.');
  return `https://api.whatsapp.com/send?phone=${NUMERO_WHATSAPP}&text=${encodeURIComponent(mensagem(dados))}`;
}

export function prepararLinksWhatsApp(raiz = document) {
  for (const link of raiz.querySelectorAll('a[data-agendar]')) {
    const item = link.dataset.servico;
    link.href = linkWhatsApp(item ? { item, preco: precoDoLink(link) } : {});
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
  }
}
