# Checklist de entrega

Rode tudo antes de dizer que terminou. O que não passar, conserte ou relate com clareza.

## Conteúdo
- [ ] Nenhum preço, número, depoimento ou foto inventado; provisórios listados no LEIA-ME.
- [ ] Nome da marca escrito de um único jeito em todo o site e nos docs.
- [ ] Cada frase lida em voz alta: nada ambíguo, nada repetido na mesma dobra.
- [ ] Horários iguais em três lugares: tabela, rodapé e JSON-LD (e em `horario.js`, se houver).
- [ ] `priceRange` do JSON-LD bate com o menor e o maior preço da tabela.

## WhatsApp
- [ ] `ferramentas/msg.js`: mensagem certa no botão geral, num serviço da tabela e na ficha.
- [ ] Sem `*asteriscos*`; link `api.whatsapp.com/send`; número com 55 + DDD.
- [ ] Sem JS, os botões ainda abrem a conversa.

## Funciona em qualquer situação
- [ ] Celular 390 px e desktop 1440 px: sem rolagem horizontal, nada cortado.
- [ ] Sem JavaScript: todo o conteúdo visível, nenhum botão que não faz nada.
- [ ] Com um módulo JS bloqueado: a abertura aparece em até 3 s.
- [ ] `prefers-reduced-motion: reduce`: nada se mexe sem necessidade.
- [ ] Console sem erros (inclusive violação de CSP).
- [ ] Teclado: Tab percorre tudo com foco visível; Esc fecha a foto ampliada.

## Técnico
- [ ] `?v=` atualizado em todos os lugares quando CSS/JS mudaram.
- [ ] Hash da CSP regenerado se o script do head mudou (no HTML e no `_headers`).
- [ ] Imagens WebP com `width`/`height`; foto de compartilhamento 1200x630.
- [ ] `sitemap.xml` com o domínio certo e data atual; `robots.txt` apontando para ele.

## Se foi uma correção num site existente
- [ ] `snap.js base` antes, `snap.js depois` depois, `diff.py base depois`: diferenças só onde a
      mudança pretendia. Explique qualquer outra.
- [ ] Nenhuma mudança visual que o dono não aprovou.

## Entrega
- [ ] Commits por assunto, em português, explicando problema e causa.
- [ ] Branch + PR; **o merge é do dono do kit**.
- [ ] Screenshots desktop e celular mostrados ao usuário.
- [ ] Lembrete: testar em aba anônima depois do merge.
