// Ponto de entrada: cada módulo cuida de uma parte da página.
import { prepararLinksWhatsApp } from './whatsapp.js?v=1';
// import { iniciarHorario } from './horario.js?v=1';
// import { iniciarEfeitos } from './efeitos.js?v=1';

// Confirma ao script do <head> que os módulos carregaram. Sem isso, em 3 s ele mostra todo o
// conteúdo sem animação, para nada ficar escondido se o JavaScript falhar.
document.documentElement.dataset.modulos = 'ok';

// Os links do WhatsApp vêm primeiro: são a função principal da página.
prepararLinksWhatsApp();

for (const iniciar of [/* iniciarHorario, iniciarEfeitos */]) {
  // um erro num efeito visual não pode derrubar o resto da página
  try { iniciar(); } catch (erro) { console.error(erro); }
}
