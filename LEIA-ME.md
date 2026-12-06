# Kit: sites para negócios locais

Tudo o que funcionou no site da Rodrigues The Barber, organizado para o próximo cliente
começar do mesmo nível.

## O que tem aqui

| Pasta | Para quê |
|---|---|
| `skill/site-negocio-local/` | A skill: o método completo. O Claude lê sozinho quando o assunto é site de negócio local. |
| `prompts/` | Textos prontos para colar no Claude, um para cada momento do projeto. |
| `templates/` | `CLAUDE.md` (regras de cada projeto novo) e `briefing.md` (o que pedir ao cliente). |
| `ferramentas/` | Testes: screenshots antes/depois, comparação pixel a pixel, conferência da mensagem do WhatsApp (agendamento e sacola) e imagem de compartilhamento. |

## Como instalar a skill

**Claude.ai / app:** envie o arquivo `site-negocio-local.skill` e clique em **Salvar skill**
(ou Configurações → Capabilities → Skills → enviar o arquivo).

**Claude Code no seu computador:** copie a pasta `skill/site-negocio-local` para
`~/.claude/skills/site-negocio-local`.

## Como usar em um projeto novo

1. Crie o repositório do cliente e copie `templates/CLAUDE.md` para a raiz dele.
2. Preencha `templates/briefing.md` com o cliente (5 minutos de conversa, fotos e prints).
3. Cole `prompts/01-novo-site.md` no Claude, com o briefing.
4. Para cada ajuste, use o prompt da situação (bug, visual, WhatsApp, revisão, domínio).

## Como rodar as ferramentas

Precisa de Node.js com Playwright e de Python com Pillow:

```bash
npm install playwright && npx playwright install chromium
pip install pillow
```

Dentro da pasta do site, sirva os arquivos:

```bash
python3 -m http.server 8811
```

Em outro terminal, dentro de `ferramentas/`:

```bash
node snap.js antes
```

(faça a mudança)

```bash
node snap.js depois
```

```bash
python3 diff.py antes depois
```

```bash
node msg.js
```

Site com sacola de pedido (restaurante, lanchonete):

```bash
node msg.js --sacola
```

Imagem de compartilhamento 1200x630 tirada da abertura do site:

```bash
node og.js ../caminho-do-site/img/compartilhar.jpg
```

## As regras que vieram de erros reais

- Visual só muda com a sua aprovação. "Limpar" o site tirando ornamentos piorou o resultado.
- Bug pode ser corrigido direto, desde que o diff prove que a aparência não mudou.
- Mensagem do WhatsApp sem `*negrito*` e com link `api.whatsapp.com/send`.
- Depois de publicar, teste em aba anônima: o cache esconde a versão nova por ~10 min.
- Nunca empilhar CSS de correção no fim do arquivo; nomes de classe com o nome do componente.
- Restaurante ou lanchonete: a sacola pronta está em `skill/site-negocio-local/assets/pedido/`.
- Site pronto para vender, mesmo em teste: nada de "demonstração", "fictício", "ilustrativo", "a combinar" nem frases explicando a mecânica na página.
- Site de demonstração: `noindex`, número 5500000000000, nenhuma avaliação inventada; o aviso de fictício fica só no código e no LEIA-ME.
- Domínio no CPF/CNPJ do dono do negócio, com você como contato técnico.
