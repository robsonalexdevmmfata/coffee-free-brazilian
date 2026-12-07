# Coffee Free Brazilian — Protótipo funcional

Plataforma internacional de cafés especiais: marketplace, vitrine B2B, rede social,
educação e descoberta de origem.

Slogan: "Conectando quem produz a quem aprecia."

## Login (primeira tela)

O app abre na **tela de login** — nada do conteúdo aparece antes de entrar.
Sessão mockada em `localStorage` (`cfb_session`); ao entrar, o usuário cai
direto no **dashboard do perfil** (`Conta → Meu painel`). Sair limpa a sessão
e volta ao login (carrinho e pedidos são mantidos).

- **Entrar:** qualquer e-mail válido + senha com 4+ caracteres. Se o e-mail
  for de uma conta de demonstração, entra com aquele perfil; senão, entra
  como Consumidor com o nome derivado do e-mail. E-mail/senha inválidos
  mostram erro inline e não entram.
- **Criar conta:** nome, e-mail, senha e perfil (8 perfis) — entra direto.
- **Esqueci a senha:** pede o e-mail e mostra confirmação simulada.
- **Contas de demonstração (um toque):** Ana Souza (consumidor),
  Mariana Lopes (produtor), Torrefadora Aurora Ltda. (comprador B2B),
  Lúcia Mendes (barista), Café do Bairro (cafeteria), Bistrô Aroma
  (restaurante), Rafael Torres (torrefador) e Admin Coffee Free
  (administrador).
- O topo mostra `Nome · Perfil` e há botão **Sair** na barra superior e na
  Conta. A menção a demonstração fica discreta no rodapé da tela de login.

## Demonstração

Todos os cafés, produtores, parceiros, cursos, preços, eventos e contatos são
**fictícios**, criados para demonstração. Não há backend, pagamento real nem
login real. Os dados ficam apenas no navegador de quem usa (localStorage).

## Como rodar

Sirva a pasta com qualquer servidor estático (ex.: `python3 -m http.server`
dentro da pasta) e abra `index.html`. Não requer build. Os arquivos do
protótipo precisam estar juntos na mesma pasta.

## Estrutura (arquivos separados para deploy)

- `index.html` — só a estrutura (shell): cabeçalho, navegação, modal de perfil e referências aos arquivos abaixo.
- `styles.css` — todo o CSS do protótipo.
- `app.js` — dados mockados, i18n (6 idiomas), estado/persistência em `localStorage`, navegação e telas principais.
- `dashboards.js` — dashboards por perfil, detalhe do pedido com chat, B2B, admin, comunidade e educação (carregado antes de `app.js`).
- `qr.js` — gerador de QR Code em JS puro (modo byte, correção de erro nível M, versões 1–10), sem dependências; usado no QR do Pix e no QR do passaporte do lote.
- `tour.js` — tour guiado na primeira vez (Lote C): overlay + spotlight + balão, 5 passos (Conta → Marketplace → página do café → carrinho/checkout → Conta), flag `cfb_tour` em `localStorage`, botão "Refazer tour" na Conta.
- `sw.js` + `manifest.json` — PWA (Lote C): service worker com cache versionado (`cfb-v1`) do shell e `manifest.json` (nome "Coffee Free Brazilian", `display: standalone`, cores preto/dourado). Para atualizar o cache a cada deploy, suba `CACHE_VERSION` em `sw.js`.
- `favicon.svg`, `favicon.png`, `logo.svg` — identidade visual. `favicon-192.png` e `favicon-512.png` (gerados a partir do `favicon.png` local, 512×512) **não estão no repositório GitHub** — o upload do usuário nunca chegou e o snapshot-push só aceita UTF-8, então eles precisam ser enviados pelo GitHub web (Add file → Upload files) na raiz do repo; sem eles, o `manifest.json` referencia ícones que retornam 404 no deploy e o Chrome pode não oferecer a instalação. `favicon.png` (512×512) também não está no repo — o `index.html` já o referencia como ícone, então vale subir os três PNGs juntos.
- `escopo-coffee-free-brazilian.pdf` — documento de escopo original.
- `test/` — harness de testes (Puppeteer): `shots.js` (screenshots 360/390),
  `verify.js` (máscara/bloqueio de contatos) e `flows.js` (fluxos de ponta a
  ponta + overflow em 360/390/desktop); screenshots em `test/shots/`.
  `login/` — testes da tela de login, dos 8 dashboards, gráficos,
  notificações, busca e exportação CSV (`login.js`, screenshots em
  `test/login/`). `lote-a/` — testes do checkout, avaliações, compartilhar/QR
  e alerta de preço (`lote-a.js`). `lote-b/` — testes das notificações
  ampliadas, do clube de assinatura e do relatório PDF do admin
  (`lote-b.js`, 28 checks, incluindo download real do PDF validado com
  `pdfinfo`/`pdftotext`). `lote-c/` — testes do tour guiado e do PWA
  (`lote-c.js`, 33 checks: tour completo, pular, exibição única, refazer
  pela Conta, seletor inexistente, manifest, SW, botão instalar e dica iOS).
  Os testes precisam de sessão: antes de carregar a página,
  grave `cfb_session` no `localStorage` (ou entre pela tela de login).

## Telas

Início, Marketplace (mapa dos 10 estados), página do café com passaporte do
lote, carrinho e pedidos, **detalhe do pedido com chat**, leilão simulado,
produtores, painel do produtor, B2B com comparador, administração, comunidade,
educação (6 cursos), rede de parceiros, conta (**8 perfis com dashboard
próprio**), institucional, galeria e aba Telas. Idiomas: PT, EN, ES, IT, DE, ZH.

## Dashboards por perfil (Conta)

Trocar o perfil muda o painel sem perder o estado (pedidos, favoritos,
cotações e mensagens são compartilhados via `localStorage`). Cada dashboard
tem **pelo menos 2 gráficos em SVG puro** (barras, rosca e linha, sem
biblioteca externa), KPIs com variação vs. período anterior e sparklines,
feed de atividade recente e busca rápida (cafés, pedidos, usuários ou
cursos, conforme o perfil). Os valores dos gráficos são consistentes com
os KPIs do mesmo painel (as barras somam o total do KPI; os pedidos do
navegador entram nos gráficos). Exportação CSV real (download) em pedidos,
estoque, cotações e usuários. O sino 🔔 no topo abre o centro de
notificações (contador de não lidas, lista clicável, marcar como lida).

- **Consumidor** — pedidos ativos, favoritos, mensagens, pontos de fidelidade (Bronze/Prata/Ouro) e recomendações.
- **Produtor** — resumo no painel da Conta + Painel do Produtor completo (vendas e receita de 30 dias, gráfico de vendas por café, pedidos recebidos com avanço de status, estoque disponível/reservado, fila de análise com motivo de reprovação, cotações recebidas, documentos pendentes).
- **Comprador B2B** — perfil da empresa, pedidos por volume, cotações enviadas, comparador e fornecedores favoritos.
- **Barista** — progresso nos cursos, eventos, origens favoritas e comunidade.
- **Cafeteria** — pedidos, fornecedores, origens em uso e eventos.
- **Restaurante** — pedidos, fornecedores e origens no cardápio (com sugestões de harmonização).
- **Torrefador** — lotes, perfis de torra, fornecedores e lotes em torra.
- **Administrador** — resumo no painel da Conta + Administração completa (KPIs, fila de aprovação, gestão de usuários com papéis e status, pedidos, cotações, moderação da comunidade e histórico de alterações/auditoria).

## Fluxos ligados (estado único em `localStorage`)

- Comprar no marketplace → checkout (Pix ou cartão, simulado) → pedido criado, estoque do lote diminui (disponível → reservado), carrinho zera; o pedido aparece em Meus Pedidos (consumidor), nos Pedidos do produtor e nos Pedidos do admin, com avanço de status nos três lugares. O comprovante do pagamento fica no pedido (detalhe do pedido mostra forma de pagamento e código de autorização).
- Avaliar um café ou produtor → a avaliação é salva no navegador e a nota média atualiza na página, no perfil do produtor e nos cards do marketplace.
- Compartilhar um café → copia o link `#cafe-<id>` (abre o café direto ao entrar); o passaporte do lote tem QR Code real (gerado por `qr.js`) com o link `#passaporte-<id>`.
- Favoritar um café → botão "Avisar quando baixar o preço" cria um alerta; "Simular queda de preço" (em Conta → Alertas de preço) baixa o preço em 10% e dispara uma notificação no sino.
- Aprovar um lote na fila do admin → o café entra no marketplace; reprovar com motivo → volta ao produtor como "requer correção" com o motivo visível.
- Cotação B2B (individual ou múltipla) → aparece nas cotações do produtor e do admin.
- Favoritar no marketplace → aparece nos favoritos da Conta; lance no leilão atualiza o lote e persiste após reload (e aparece na página do café).
- Detalhe do pedido com chat: mensagens por pedido, com máscara automática de telefone/e-mail/link e bloqueio de contato.
- **Notificações ampliadas (Lote B)** — o sino gera notificações a partir das ações do usuário e de eventos do app: pedido enviado (ao avançar o status para "enviado"), nova cotação recebida (individual e múltipla), lance superado e leilão terminando (menos de 1 minuto), lote aprovado na fila do admin e queda de preço (Lote A). Cada notificação tem tipo, título, texto, data/hora, lida/não lida e alvo — tocar nela abre o item relacionado (pedido, café, leilão, cotação ou lote). Há "Marcar todas como lidas" e a tela "Ver todas as notificações" (link no rodapé do painel do sino).
- **Clube de Assinatura (Lote B)** — 3 planos mensais (Essencial R$ 79, Apreciador R$ 149, Connoisseur R$ 249), com escolha de café e quantidade (pacotes de 250 g). Assinar salva em `localStorage` (`cfb_subscription`); dá para pausar, retomar, trocar de plano e cancelar. A próxima entrega é calculada (1 mês após a assinatura) e o selo "Assinante do Clube" aparece na Conta. Acesso: card na Início e no Marketplace, entrada na Conta e item "Clube" na navegação superior (desktop); a navegação inferior continua com 5 itens.
- **Relatório do admin em PDF (Lote B)** — em Administração → Relatórios, o botão "Baixar relatório em PDF" gera um PDF real em JS puro (sem biblioteca externa/CDN), com resumo, receita por mês, pedidos por status e pedidos da sessão. Os valores são os mesmos dos KPIs e gráficos do admin (receita total R$ 134.500 em jul–dez 2026, comissão de 8% = R$ 10.760). Se a geração falhar, abre a visão de impressão como fallback.
- **Tour guiado na primeira vez (Lote C)** — após o primeiro login, um tour de 5 passos (painel da Conta → Marketplace → página do café → carrinho/checkout → Conta) com overlay escurecido, spotlight dourado no elemento e balão com texto; botões Avançar, Voltar e Pular tour. Exibido uma só vez (flag `cfb_tour` em `localStorage`) e recomeçável pela Conta ("🔄 Refazer tour"). Cada passo espera a tela renderizar e, se o seletor não existir, o passo é pulado sem travar. No passo do carrinho, o tour coloca 1 kg de exemplo (c1) no carrinho se ele estiver vazio, só para mostrar o checkout.
- **PWA — instalar como aplicativo (Lote C)** — `manifest.json` ("Coffee Free Brazilian", `display: standalone`, preto/dourado, ícones SVG + PNG 192/512), `theme-color #0d0d0d`, `sw.js` com cache versionado (`cfb-v1`) do shell e limpeza de caches antigos (`skipWaiting` + `clients.claim`; para atualizar, suba `CACHE_VERSION` a cada deploy). Botão "📲 Instalar app" no cabeçalho aparece quando o navegador dispara `beforeinstallprompt`; no iOS aparece a dica "Adicionar à Tela de Início" em vez do botão. Registro do SW com falha silenciosa (sem SW o app segue normal). **Atenção:** `favicon-192.png`, `favicon-512.png` e `favicon.png` não estão no repo GitHub — suba-os pelo GitHub web para a instalação funcionar no deploy.

## Mapeamento para produção (FlutterFlow + Supabase)

Este protótipo web é uma **demonstração visual** — ele não é o aplicativo
FlutterFlow. Ele serve para validar navegação, telas e regras de negócio
antes do desenvolvimento definitivo. O aplicativo de produção (MVP) será
construído em **FlutterFlow + Supabase**, conforme a descrição do projeto:

### 5 telas principais do MVP
1. **Vitrine / Busca** → `Marketplace` (mapa, filtros por estado/processo/variedade, busca).
2. **Detalhes do Lote (B2B/B2C)** → `Página do café` (origem, vendedor e expedição separados; selos declarado/documentado/verificado; passaporte do lote; estoque disponível/reservado).
3. **Cadastro de Café (Produtor)** → `Painel do Produtor` (formulário, declaração de autorização de imagem, fila de análise antes da publicação).
4. **Meus Pedidos** → `Carrinho` (pedidos com acompanhamento de status: recebido → preparo → enviado → entregue).
5. **Detalhes do Pedido com Chat** → `Detalhe do pedido` (nova tela: status, itens e chat do pedido com **bloqueio de contatos externos**; também acessível por `Conta → Mensagens`).

### 4 tabelas do Supabase
| Tabela | Uso no protótipo |
|---|---|
| `usuarios` | Escolha de perfil (consumidor, produtor, comprador, barista, cafeteria, restaurante, torrefador, administrador) — hoje só em `localStorage`. |
| `lotes_cafe` | Cafés, lotes, estoque (disponível/reservado/produção futura), selos e passaporte do lote. |
| `pedidos` | Carrinho, frete simulado, pedidos e avanço de status. |
| `mensagens_chat` | Mensagens ao produtor e chat do pedido, com bloqueio de contatos externos. |

### Bloqueio de contatos externos no chat (regra do projeto)
- Aviso visível no chat: contatos externos são bloqueados por segurança.
- Telefones, e-mails e links digitados nas mensagens são **mascarados automaticamente** antes de salvar.
- Cada conversa tem o controle **"Bloquear contato"** (simulado; na produção, o bloqueio vale no Supabase e o contato bloqueado não recebe nem envia mensagens).
- Endereço exato do produtor e coordenadas nunca são publicados (só localização aproximada).

### O que ainda falta para produção
Backend (Supabase), autenticação real, pagamentos, frete/logística real,
moderação, notificações, apps nativos iOS/Android e testes de lançamento.
