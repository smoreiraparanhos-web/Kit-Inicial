# Checklist de entrega

Rode tudo antes de dizer que terminou. O que não passar, conserte ou relate com clareza.
Item que não se aplica ao site (não tem ficha, não tem galeria), pule e diga que pulou.

## Conteúdo
- [ ] Nenhum preço, número, depoimento ou foto inventado; provisórios listados no LEIA-ME.
      Site de demonstração: siga "Modo demonstração" do SKILL.md.
- [ ] Nome da marca escrito de um único jeito em todo o site e nos docs.
- [ ] Cada frase lida em voz alta: nada ambíguo, nada repetido na mesma dobra.
- [ ] Texto visível lido como cliente final: nenhum "demonstração", "teste", "fictício",
      "ilustrativo" ou "a combinar" (também no título da aba, na descrição e no rodapé),
      e nenhuma frase explicando a mecânica do site.
- [ ] Horários iguais em todos os lugares: tabela, rodapé, JSON-LD e `horario.js`, se houver.
- [ ] `priceRange` do JSON-LD bate com o menor e o maior preço da tabela ou do cardápio.

## WhatsApp
- [ ] `ferramentas/msg.js`: mensagem certa no botão geral e num item da tabela.
      Com ficha de agendamento: confira também a ficha. Com sacola: `node msg.js --sacola`.
- [ ] Sem `*asteriscos*`; link `api.whatsapp.com/send`; número com 55 + DDD.
- [ ] Sem JS, os botões ainda abrem a conversa.

## Funciona em qualquer situação
- [ ] Celular 390 px e desktop 1440 px: sem rolagem horizontal, nada cortado.
- [ ] **Primeira tela do celular** (`snap.js` grava `celular-tela1.png`): nome do negócio e botão
      principal aparecem sem rolar.
- [ ] **Olhe os screenshots, não só os números.** Nada fixo (topo, abas, barra da sacola) cobre
      conteúdo ou quebra em duas linhas; abas que não cabem rolam de lado numa linha só.
- [ ] Sem JavaScript: todo o conteúdo visível, nenhum botão que não faz nada.
- [ ] Com um módulo JS bloqueado: a abertura aparece em até 3 s.
- [ ] `prefers-reduced-motion: reduce`: nada se mexe sem necessidade.
- [ ] Console sem erros (inclusive violação de CSP).
- [ ] Teclado: Tab percorre tudo com foco visível; Esc fecha qualquer painel ou foto ampliada.
- [ ] Horário: teste com o relógio num dia aberto e num dia fechado (`clock.setFixedTime`).

## Técnico
- [ ] `?v=` atualizado em todos os lugares quando CSS/JS mudaram.
- [ ] Hash da CSP regenerado se o script do head mudou (no HTML e no `_headers`).
- [ ] Imagens WebP com `width`/`height`.
- [ ] Foto de compartilhamento 1200x630: foto real do negócio ou `ferramentas/og.js`.
- [ ] Com domínio: `sitemap.xml` com o domínio e a data atual, `robots.txt` apontando para ele,
      `og:image` e `canonical` com endereço completo (`https://...`).
      Sem domínio ainda: deixe os marcadores `SEU-DOMINIO`, liste no LEIA-ME como pendência e
      avise no relatório. Não invente um domínio.

## Se foi uma correção num site existente
- [ ] `snap.js base` antes, `snap.js depois` depois, `diff.py base depois`: diferenças só onde a
      mudança pretendia. Explique qualquer outra.
- [ ] Nenhuma mudança visual que o dono não aprovou.

## Entrega
- [ ] Commits por assunto, em português, explicando problema e causa.
- [ ] Branch + PR; **o merge é do dono do kit**.
- [ ] Screenshots desktop e celular mostrados ao usuário.
- [ ] Lembrete: testar em aba anônima depois do merge.
