/* app.js — Coffee Free Brazilian (protótipo): dados, i18n, estado, navegação e telas principais. Carregado depois de dashboards.js. */
/* ================= DADOS MOCKADOS (fictícios) ================= */
const IMG = {
  beans:"https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=800&q=80",
  cup:"https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80",
  latte:"https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&q=80",
  farm:"https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=800&q=80",
  pour:"https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=800&q=80",
  roast:"https://images.unsplash.com/photo-1524350876685-274059332603?w=800&q=80",
  brew:"https://images.unsplash.com/photo-1498804103079-a6351b050096?w=800&q=80",
  barista:"https://images.unsplash.com/photo-1511920170033-f8396924c348?w=800&q=80",
  cherry:"https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=800&q=80",
  field:"https://images.unsplash.com/photo-1459755486867-b55449bb39ff?w=800&q=80",
  cupping:"https://images.unsplash.com/photo-1504630083234-14187a9df0f5?w=800&q=80",
  cafe:"https://images.unsplash.com/photo-1512568400610-62da28bc8a13?w=800&q=80",
  shop:"https://images.unsplash.com/photo-1521302080334-4bebac2763a6?w=800&q=80",
  plant:"https://images.unsplash.com/photo-1559496417-e7f25cb247f3?w=800&q=80",
  beans2:"https://images.unsplash.com/photo-1495774856032-8b90bbb32b32?w=800&q=80",
  interior:"https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=800&q=80",
  espresso:"https://images.unsplash.com/photo-1522992319-0365e5f11656?w=800&q=80",
  latteart:"https://images.unsplash.com/photo-1541167760496-1628856ab772?w=800&q=80",
  harvest:"https://images.unsplash.com/photo-1611854779393-1b2da9d400fe?w=800&q=80",
  drying:"https://images.unsplash.com/photo-1610632380989-680fe40816c6?w=800&q=80",
  sack:"https://images.unsplash.com/photo-1587734195503-904fca47e0e9?w=800&q=80",
  hands:"https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?w=800&q=80",
  cup2:"https://images.unsplash.com/photo-1587080413959-06b859fb107d?w=800&q=80"
};
const USD = 5.45; // taxa simulada R$/US$
const PRODUCERS = [
 {id:"p1",name:"Família Andrade",farm:"Fazenda Santa Rosa",region:"Cerrado Mineiro",city:"Patos de Minas",state:"MG",img:IMG.farm,desc:"Terceira geração de cafeicultores no Cerrado Mineiro. Colheita seletiva e secagem em terreiro suspenso.",seal:"verificado"},
 {id:"p2",name:"Mariana Lopes",farm:"Sítio Bela Vista",region:"Sul de Minas",city:"Carmo de Minas",state:"MG",img:IMG.field,desc:"Pequena propriedade familiar focada em microlotes de Bourbon Amarelo e fermentação controlada.",seal:"verificado"},
 {id:"p3",name:"João Batista Ribeiro",farm:"Fazenda Alto da Serra",region:"Chapada Diamantina",city:"Piatã",state:"BA",img:IMG.cherry,desc:"Cafés de altitude na Chapada Diamantina, com colheita manual e processamento lavado.",seal:"documentado"},
 {id:"p4",name:"Cláudia Ferreira",farm:"Fazenda Boa Esperança",region:"Mogiana",city:"Franca",state:"SP",img:IMG.harvest,desc:"Produção de Catuaí e Mundo Novo com rastreabilidade por talhão e secagem lenta.",seal:"verificado"},
 {id:"p5",name:"Sebastião Moura",farm:"Sítio Caparaó Alto",region:"Caparaó",city:"Alto Caparaó",state:"ES",img:IMG.drying,desc:"Agricultura familiar no Caparaó, com Geisha e Catuaí Vermelho em altitude acima de 1.200 m.",seal:"documentado"},
 {id:"p6",name:"Rosa e Antônio Pereira",farm:"Fazenda Três Pedras",region:"Alta Mogiana",city:"Pedregulho",state:"SP",img:IMG.sack,desc:"Casal de produtores com lotes de honey process e fermentação anaeróbica.",seal:"declarado"},
 {id:"p7",name:"Valdir Santos",farm:"Sítio Flor da Mata",region:"Matas de Rondônia",city:"Cacoal",state:"RO",img:IMG.plant,desc:"Café canéfora (robusta amazônico) de qualidade especial, cultivado em sistema agroflorestal.",seal:"documentado"},
 {id:"p8",name:"Helena Duarte",farm:"Fazenda Vista Alegre",region:"Planalto da Conquista",city:"Vitória da Conquista",state:"BA",img:IMG.hands,desc:"Produção de Arara e Catiguá com irrigação por gotejamento e colheita seletiva.",seal:"declarado"}
];
const COFFEES = [
 {id:"c1",name:"Cerrado Dourado — Catuaí Vermelho",producer:"p1",region:"Cerrado Mineiro",state:"MG",variety:"Catuaí Vermelho",process:"Natural",score:86.5,price:95,img:IMG.beans,lot:"Lote 14 — Talhão 3",harvest:"2025/26",altitude:"1.050 m",stock:{avail:420,reserved:120,future:600},seal:"verificado",seller:"Fazenda Santa Rosa — Patos de Minas (MG)",shipFrom:"Armazém parceiro — Uberlândia (MG)",notes:"Chocolate ao leite, rapadura e laranja Bahia.",modality:"Compra direta"},
 {id:"c2",name:"Bourbon Amarelo da Bela Vista",producer:"p2",region:"Sul de Minas",state:"MG",variety:"Bourbon Amarelo",process:"Honey",score:88,price:145,img:IMG.pour,lot:"Lote 07 — Microlote",harvest:"2025/26",altitude:"1.180 m",stock:{avail:85,reserved:40,future:150},seal:"verificado",seller:"Sítio Bela Vista — Carmo de Minas (MG)",shipFrom:"Armazém parceiro — Varginha (MG)",notes:"Mel, damasco e flor de laranjeira. Acidez cítrica brilhante.",modality:"Compra direta"},
 {id:"c3",name:"Chapada Alta — Lavado 1.400 m",producer:"p3",region:"Chapada Diamantina",state:"BA",variety:"Catuaí Amarelo",process:"Lavado",score:87,price:120,img:IMG.cherry,lot:"Lote 22 — Alto da Serra",harvest:"2025/26",altitude:"1.400 m",stock:{avail:210,reserved:60,future:300},seal:"documentado",seller:"Fazenda Alto da Serra — Piatã (BA)",shipFrom:"Armazém parceiro — Salvador (BA)",notes:"Chá preto, limão siciliano e mel.",modality:"Cotação"},
 {id:"c4",name:"Mogiana Clássico — Mundo Novo",producer:"p4",region:"Mogiana",state:"SP",variety:"Mundo Novo",process:"Natural",score:85,price:78,img:IMG.roast,lot:"Lote 09 — Talhão A",harvest:"2025/26",altitude:"980 m",stock:{avail:900,reserved:200,future:1200},seal:"verificado",seller:"Fazenda Boa Esperança — Franca (SP)",shipFrom:"Armazém parceiro — Ribeirão Preto (SP)",notes:"Cacau, castanha-do-pará e melaço.",modality:"Compra direta"},
 {id:"c5",name:"Geisha do Caparaó",producer:"p5",region:"Caparaó",state:"ES",variety:"Geisha",process:"Lavado",score:90,price:280,img:IMG.cupping,lot:"Lote 03 — Geisha (edição limitada)",harvest:"2025/26",altitude:"1.350 m",stock:{avail:28,reserved:12,future:60},seal:"documentado",seller:"Sítio Caparaó Alto — Alto Caparaó (ES)",shipFrom:"Armazém parceiro — Vitória (ES)",notes:"Jasmim, bergamota e pêssego. Corpo sedoso.",modality:"Leilão / Cotação"},
 {id:"c6",name:"Anaeróbico Três Pedras — Topázio",producer:"p6",region:"Alta Mogiana",state:"SP",variety:"Topázio",process:"Fermentação",score:88.5,price:165,img:IMG.brew,lot:"Lote 11 — Fermentação anaeróbica 72h",harvest:"2025/26",altitude:"1.020 m",stock:{avail:140,reserved:35,future:220},seal:"declarado",seller:"Fazenda Três Pedras — Pedregulho (SP)",shipFrom:"Armazém parceiro — Franca (SP)",notes:"Vinho tinto, frutas vermelhas e chocolate 70%.",modality:"Compra direta"},
 {id:"c7",name:"Robusta Amazônico — Flor da Mata",producer:"p7",region:"Matas de Rondônia",state:"RO",variety:"Conilon / Robusta Amazônico",process:"Natural",score:84,price:68,img:IMG.plant,lot:"Lote 05 — Agrofloresta",harvest:"2025/26",altitude:"180 m",stock:{avail:650,reserved:90,future:800},seal:"documentado",seller:"Sítio Flor da Mata — Cacoal (RO)",shipFrom:"Armazém parceiro — Porto Velho (RO)",notes:"Cacau, especiarias e rapadura. Corpo denso.",modality:"Compra direta"},
 {id:"c8",name:"Arara da Conquista",producer:"p8",region:"Planalto da Conquista",state:"BA",variety:"Arara",process:"Honey",score:86,price:110,img:IMG.hands,lot:"Lote 18 — Arara",harvest:"2025/26",altitude:"950 m",stock:{avail:320,reserved:70,future:450},seal:"declarado",seller:"Fazenda Vista Alegre — Vitória da Conquista (BA)",shipFrom:"Armazém parceiro — Salvador (BA)",notes:"Caramelo, maçã vermelha e cacau.",modality:"Compra direta"},
 {id:"c9",name:"Catiguá Reserva — Santa Rosa",producer:"p1",region:"Cerrado Mineiro",state:"MG",variety:"Catiguá",process:"Lavado",score:87.5,price:130,img:IMG.latte,lot:"Lote 19 — Reserva",harvest:"2025/26",altitude:"1.100 m",stock:{avail:180,reserved:45,future:260},seal:"verificado",seller:"Fazenda Santa Rosa — Patos de Minas (MG)",shipFrom:"Armazém parceiro — Uberlândia (MG)",notes:"Avelã, caramelo e acidez málica.",modality:"Cotação"},
 {id:"c10",name:"Bourbon Vermelho — Bela Vista",producer:"p2",region:"Sul de Minas",state:"MG",variety:"Bourbon Vermelho",process:"Natural",score:85.5,price:98,img:IMG.cup,lot:"Lote 12 — Terreiro suspenso",harvest:"2025/26",altitude:"1.150 m",stock:{avail:240,reserved:55,future:320},seal:"verificado",seller:"Sítio Bela Vista — Carmo de Minas (MG)",shipFrom:"Armazém parceiro — Varginha (MG)",notes:"Morango, chocolate ao leite e mel.",modality:"Compra direta"},
 {id:"c11",name:"Acauã do Sertão — Chapada",producer:"p3",region:"Chapada Diamantina",state:"BA",variety:"Acauã",process:"Honey",score:84.5,price:88,img:IMG.beans2,lot:"Lote 30 — Acauã",harvest:"2025/26",altitude:"1.250 m",stock:{avail:260,reserved:40,future:400},seal:"documentado",seller:"Fazenda Alto da Serra — Piatã (BA)",shipFrom:"Armazém parceiro — Salvador (BA)",notes:"Cacau, banana-passa e rapadura.",modality:"Compra direta"},
 {id:"c12",name:"Catuaí 144 — Vista Alegre",producer:"p8",region:"Planalto da Conquista",state:"BA",variety:"Catuaí 144",process:"Fermentação",score:86.5,price:125,img:IMG.espresso,lot:"Lote 21 — Fermentação 48h",harvest:"2025/26",altitude:"1.000 m",stock:{avail:150,reserved:25,future:200},seal:"declarado",seller:"Fazenda Vista Alegre — Vitória da Conquista (BA)",shipFrom:"Armazém parceiro — Salvador (BA)",notes:"Frutas tropicais, mel e chocolate.",modality:"Cotação"}
];
const REGIONS = [
 {name:"Cerrado Mineiro",state:"MG",n:2},{name:"Sul de Minas",state:"MG",n:2},{name:"Chapada Diamantina",state:"BA",n:2},
 {name:"Mogiana",state:"SP",n:1},{name:"Caparaó",state:"ES",n:1},{name:"Alta Mogiana",state:"SP",n:1},
 {name:"Matas de Rondônia",state:"RO",n:1},{name:"Planalto da Conquista",state:"BA",n:2}
];
const COURSES = [
 {id:"k1",title:"Do grão à xícara",price:0,lessons:["A planta e o fruto","Colheita e processamento","Torra e moagem","Métodos de preparo"],img:IMG.cup,desc:"Trilha completa para quem está começando no mundo dos cafés especiais."},
 {id:"k2",title:"Torra para iniciantes",price:89,lessons:["O que é torra","Perfis de torra","Primeira torra guiada","Erros comuns"],img:IMG.roast,desc:"Aprenda a torrar em casa ou na torrefação com segurança."},
 {id:"k3",title:"Cupping e avaliação sensorial",price:149,lessons:["Protocolo SCA de cupping","A roda de sabores","Pontuação de 0 a 100","Calibração sensorial"],img:IMG.cupping,desc:"Avalie cafés como um provador profissional."},
 {id:"k4",title:"Exportação de cafés especiais",price:249,lessons:["Mercado internacional","Documentação e embarque","Contratos e câmbio","Logística e frete"],img:IMG.sack,desc:"Do lote na fazenda ao porto: o caminho da exportação."},
 {id:"k5",title:"Barista profissional",price:199,lessons:["Espresso perfeito","Vaporização de leite","Latte art","Atendimento em cafeteria"],img:IMG.barista,desc:"Formação completa para trabalhar em cafeterias especiais."},
 {id:"k6",title:"Sustentabilidade na lavoura",price:0,lessons:["Solo vivo","Água e sombra","Agrofloresta","Certificações e selos"],img:IMG.field,desc:"Práticas sustentáveis que valorizam o café e o produtor."}
];
const EVENTS = [
 {d:"12 dez 2026",t:"Cupping aberto — Cerrado Mineiro",where:"Online · 19h"},
 {d:"18 dez 2026",t:"Feira de cafés especiais — São Paulo",where:"São Paulo (SP) · 10h"},
 {d:"09 jan 2027",t:"Semana do produtor — Chapada Diamantina",where:"Piatã (BA) · 9h"},
 {d:"23 jan 2027",t:"Leilão de microlotes — Caparaó",where:"Online · 15h"}
];
const PARTNERS = [
 {name:"Café do Bairro",type:"Cafeteria",city:"São Paulo (SP)",img:IMG.cafe,desc:"Cafeteria de bairro com torra própria e cafés do Cerrado."},
 {name:"Torra & Cia",type:"Torrefadora",city:"Belo Horizonte (MG)",img:IMG.roast,desc:"Torrefadora artesanal que compra direto de pequenos produtores."},
 {name:"Bistrô Aroma",type:"Restaurante",city:"Rio de Janeiro (RJ)",img:IMG.interior,desc:"Restaurante com carta de cafés especiais no encerramento."},
 {name:"Escola do Café",type:"Escola",city:"Curitiba (PR)",img:IMG.barista,desc:"Escola de baristas e cursos de torra e cupping."},
 {name:"Lúcia Mendes",type:"Barista",city:"Salvador (BA)",img:IMG.latteart,desc:"Barista campeã regional, especialista em métodos filtrados."},
 {name:"Café Alto",type:"Cafeteria",city:"Vitória (ES)",img:IMG.shop,desc:"Cafeteria no Caparaó com vista para as montanhas."},
 {name:"Rafael Torres",type:"Barista",city:"Manaus (AM)",img:IMG.pour,desc:"Barista e educador, leva café especial para a Amazônia."},
 {name:"Padaria Pão Dourado",type:"Restaurante",city:"Goiânia (GO)",img:IMG.cup2,desc:"Padaria e café da manhã com cafés de origem."}
];
const POSTS = [
 {author:"Mariana Lopes · Sítio Bela Vista",time:"há 2 h",text:"Começamos a colheita do Bourbon Amarelo! Microlote 07 com fermentação controlada. Em breve na plataforma. ☕",img:IMG.field,sponsored:false,likes:128},
 {author:"Café do Bairro",time:"há 5 h",text:"Novo lote do Cerrado Mineiro na nossa torra: chocolate ao leite e rapadura. Passa aqui para provar!",img:IMG.latte,sponsored:false,likes:96},
 {author:"Torra & Cia",time:"há 8 h",text:"Torra fresca toda sexta-feira. Assine e receba cafés de pequenos produtores em casa.",img:IMG.roast,sponsored:true,likes:54},
 {author:"João Batista Ribeiro · Fazenda Alto da Serra",time:"ontem",text:"1.400 m de altitude, colheita manual e muita paciência. O lavado da Chapada está no ponto.",img:IMG.cherry,sponsored:false,likes:203},
 {author:"Escola do Café",time:"ontem",text:"Turma nova de Barista Profissional em janeiro. Vagas limitadas — inscreva-se na aba Educação.",img:IMG.barista,sponsored:true,likes:41}
];
const STATES = ["AM","RO","MT","GO","BA","MG","ES","RJ","SP","PR"];

/* ================= I18N ================= */
const I18N = {
pt:{subtitle:"Marketplace internacional de cafés especiais",demo:"Demonstração",demoTxt:"dados fictícios, sem pagamento real e sem login real. Nada aqui é uma venda de verdade.",language:"Idioma",cart:"Carrinho",chooseProfile:"Como você quer entrar?",chooseProfileTxt:"Escolha um perfil para personalizar sua experiência. Você pode trocar quando quiser.",later:"Depois",privacy:"Privacidade e LGPD: nenhum dado pessoal real é coletado neste protótipo.",home:"Início",market:"Marketplace",coffee:"Café",producers:"Produtores",panel:"Painel do Produtor",b2b:"B2B",admin:"Administração",community:"Comunidade",education:"Educação",partners:"Parceiros",account:"Conta",about:"Institucional",gallery:"Galeria",auction:"Leilão",screens:"Telas",search:"Buscar por nome, região ou variedade…",addCart:"Adicionar ao carrinho",favorite:"Favoritar",favorited:"Favoritado",quote:"Pedir cotação",sample:"Pedir amostra",message:"Mensagem ao produtor",view:"Ver café",compare:"Comparar",checkout:"Finalizar pedido",emptyCart:"Seu carrinho está vazio.",favorites:"Favoritos",orders:"Pedidos",messages:"Mensagens",quotes:"Cotações",sponsored:"Patrocinado",enroll:"Inscrever-se",enrolled:"Inscrito ✓",lessons:"aulas",free:"Gratuito",events:"Eventos",all:"Todos",approve:"Aprovar",reject:"Reprovar",reason:"Motivo",history:"Histórico de alterações",indicators:"Indicadores",pendingDocs:"Documentos pendentes",registerCoffee:"Cadastrar café",submitReview:"Enviar para análise",queue:"Fila de análise",stock:"Estoque",available:"Disponível",reserved:"Reservado",future:"Produção futura",origin:"Origem",seller:"Vendedor",shipping:"Expedição",passport:"Passaporte do lote",traceability:"Rastreabilidade",verified:"Verificado",documented:"Documentado",declared:"Declarado",perKg:"por kg",freight:"Frete simulado",total:"Total",orderPlaced:"Pedido realizado! (simulação)",status:"Status",received:"Recebido",preparing:"Em preparo",shipped:"Enviado",delivered:"Entregue",advance:"Avançar status",bid:"Dar lance",currentBid:"Lance atual",timeLeft:"Tempo restante",live:"AO VIVO",placeBid:"Seu lance foi registrado (simulação).",upload:"Enviar foto",myPhotos:"Minhas fotos",profileSaved:"Perfil salvo.",added:"Adicionado ao carrinho.",removed:"Removido dos favoritos.",quoteSent:"Cotação enviada ao produtor (simulação).",sampleSent:"Pedido de amostra enviado (simulação).",msgSent:"Mensagem enviada ao produtor (simulação).",welcome:"Bem-vindo à Coffee Free Brazilian!",highlights:"Cafés em destaque",regions:"Regiões produtoras",featuredContent:"Conteúdos em destaque",explore:"Explorar marketplace",filterState:"Estado",filterProcess:"Processo",filterVariety:"Variedade",clearFilters:"Limpar filtros",results:"café(s) encontrado(s)",noResults:"Nenhum café encontrado com esses filtros.",compareTitle:"Comparador B2B",selectToCompare:"Selecione até 3 cafés para comparar.",minVolume:"Volume mínimo (kg)",species:"Espécie / variedade",companyProfile:"Perfil da empresa",multiQuote:"Cotação para vários produtores",sendMultiQuote:"Enviar cotação a todos os selecionados",pending:"Aguardando análise",approved:"Aprovado",published:"Publicado",draft:"Rascunho",needsFix:"Requer correção",authDecl:"Declaro que tenho autorização de uso das imagens enviadas.",required:"Campo obrigatório.",save:"Salvar",cancel:"Cancelar",back:"← Voltar",close:"Fechar",name:"Nome",farm:"Fazenda",region:"Região",city:"Cidade aproximada",variety:"Variedade",process:"Processo",harvest:"Safra",altitude:"Altitude",lot:"Lote",score:"Nota",price:"Preço (R$/kg)",notes:"Notas sensoriais",modality:"Modalidade",approxLoc:"Localização aproximada — o endereço exato do produtor não é publicado.",myListings:"Meus cadastros",myOrders:"Pedidos recebidos",receivedQuotes:"Cotações recebidas",docsReminder:"Lembrete: envie o comprovante de propriedade e a declaração de origem para acelerar a análise.",mission:"Nossa missão",who:"Quem participa",offers:"O que a plataforma oferece",commitments:"Nossos compromissos",screensTitle:"Telas do protótipo",screensTxt:"Todas as telas estruturais deste protótipo. Toque em uma para abrir.",langNote:"IT/DE/ZH: textos principais da interface traduzidos; conteúdo dinâmico permanece em português (conforme o escopo).",mvpTitle:"Telas principais do MVP",mvpTxt:"As 5 telas do aplicativo (FlutterFlow + Supabase). Toque para abrir a demonstração de cada uma.",mvp1t:"Vitrine / Busca",mvp1d:"Descubra cafés por origem, estado e variedade.",mvp2t:"Detalhes do Lote",mvp2d:"Origem, vendedor, expedição, selos e passaporte do lote.",mvp3t:"Cadastro de Café",mvp3d:"O produtor cadastra o café e acompanha a fila de análise.",mvp4t:"Meus Pedidos",mvp4d:"Pedidos com acompanhamento de status, do recebido à entrega.",mvp5t:"Pedido com Chat",mvp5d:"Conversa do pedido com bloqueio de contatos externos.",chatWarn:"Por segurança, contatos externos são bloqueados neste chat — telefones, e-mails e links são removidos automaticamente.",contactRemoved:"Contato externo removido da mensagem (bloqueio de segurança).",blockContact:"Bloquear contato",unblockContact:"Desbloquear contato",contactBlocked:"Contato bloqueado",blockedHidden:"Conteúdo oculto — contato bloqueado.",loginSubtitle:"Acesse seu painel — produtor, comprador, barista ou apreciador de café.",loginEmail:"E-mail",loginPassword:"Senha",loginBtn:"Entrar",loginCreate:"Criar conta",loginForgot:"Esqueci a senha",loginDemo:"Contas de demonstração",loginDemoTxt:"Toque em uma conta para entrar direto — sem senha.",loginErrorEmail:"Digite um e-mail válido.",loginErrorPass:"A senha precisa ter ao menos 4 caracteres.",signupTitle:"Criar conta",signupName:"Nome completo",signupProfile:"Perfil",signupBtn:"Criar conta e entrar",signupErrorName:"Digite seu nome.",forgotTitle:"Recuperar senha",forgotTxt:"Digite seu e-mail e enviaremos um link de recuperação (simulação).",forgotBtn:"Enviar link de recuperação",forgotSent:"Link de recuperação enviado para ",backToLogin:"← Voltar ao login",logout:"Sair",myPanel:"Meu painel",quickSearch:"Busca rápida",searchPh:"Buscar cafés, pedidos, usuários…",searchNoResults:"Nenhum resultado encontrado.",exportCsv:"Exportar CSV",notifications:"Notificações",markAllRead:"Marcar todas como lidas",noNotifications:"Nenhuma notificação.",activity:"Atividade recente",demoNote:"Demonstração — dados fictícios",logoutDone:"Sessão encerrada.",loginAs:"Entrar como",open:"Abrir",
payTitle:"Pagamento",payMethod:"Forma de pagamento",payPix:"Pix",payCard:"Cartão de crédito",pixCodeLabel:"Código Pix copia e cola (simulação)",copyCode:"Copiar código",codeCopied:"Código Pix copiado!",payNow:"Pagar",payProcessing:"Processando pagamento…",payApproved:"Pagamento aprovado! (simulação)",payInvalidCard:"Verifique os dados do cartão.",receipt:"Comprovante de pagamento",cardNumber:"Número do cartão",cardName:"Nome impresso no cartão",cardExpiry:"Validade (MM/AA)",cardCvv:"CVV",installments:"Parcelas",installmentOf:"parcela de",trackOrder:"Acompanhar pedido",orderSummary:"Resumo do pedido",paymentMethod:"Pagamento",authCode:"Código de autorização",receiptSim:"Comprovante simulado — sem pagamento real.",pixExpires:"O código expira em 30 minutos (simulação).",pixHow:"Pague com o app do seu banco escaneando o QR ou copiando o código.",payTotal:"Total a pagar",
reviews:"Avaliações",writeReview:"Escreva sua avaliação",yourName:"Seu nome",yourComment:"Seu comentário",sendReview:"Enviar avaliação",reviewSaved:"Avaliação enviada! Obrigado.",noReviews:"Ainda não há avaliações — seja o primeiro a avaliar.",basedOn:"avaliações",yourRating:"Sua nota",reviewTextPh:"Conte como foi o café…",
share:"Compartilhar",linkCopied:"Link copiado!",shareTitle:"Compartilhar café",
passportQR:"QR do passaporte do lote",scanQR:"Escaneie para ver o passaporte deste lote.",
priceAlert:"Avisar quando baixar o preço",priceAlertOn:"Alerta de preço ativo ✓",priceAlerts:"Alertas de preço",simulateDrop:"Simular queda de preço",priceDropped:"Queda de preço!",priceDropTxt:"baixou de",priceNow:"agora custa",removeAlert:"Remover",noAlerts:"Nenhum alerta de preço ativo.",alertCreated:"Alerta de preço criado! Avisaremos quando o preço baixar.",alertRemoved:"Alerta de preço removido.",alertFor:"Alerta criado quando custava",alertedOn:"Criado em",priceNowIs:"Preço atual",date:"Data",
club:"Clube de Assinatura",clubDesc:"Receba cafés especiais em casa todo mês — escolha o plano, o café e a quantidade. Cancele quando quiser.",clubPerMonth:"/mês",clubChooseCoffee:"Escolha o café",clubQty:"Pacotes de 250 g por mês",subscribe:"Assinar",clubActive:"Assinatura ativa",clubManage:"Gerenciar assinatura",clubPause:"Pausar assinatura",clubResume:"Retomar assinatura",clubCancel:"Cancelar assinatura",clubNextDelivery:"Próxima entrega",clubPlan:"Plano",clubCoffee:"Café escolhido",clubSince:"Assinante desde",clubPaused:"Pausada",clubCancelled:"Cancelada",clubSubscriber:"Assinante do Clube",clubSubscribeOk:"Assinatura criada! Bem-vindo(a) ao Clube ☕",clubPausedOk:"Assinatura pausada.",clubResumedOk:"Assinatura retomada.",clubCancelledOk:"Assinatura cancelada.",clubChangePlan:"Trocar de plano",clubPausedNote:"Sua assinatura está pausada — nenhuma entrega será enviada até você retomar.",clubCancelledNote:"Sua assinatura foi cancelada. Você pode assinar novamente quando quiser.",clubPlans:"Planos mensais",clubPerMonthCoffees:"café(s) por mês",clubFreeShipping:"Frete grátis",clubHow:"Como funciona",clubHowTxt:"1. Escolha o plano e o café. 2. Receba em casa todo mês, na data da próxima entrega. 3. Pause, troque o plano ou cancele quando quiser — sem fidelidade.",
notifAuctionEnding:"Leilão terminando!",notifOutbid:"Seu lance foi superado",notifOrderShipped:"Pedido enviado!",notifQuoteReceived:"Nova cotação recebida",notifLotApproved:"Lote aprovado!",notifClubWelcome:"Bem-vindo(a) ao Clube!",notifAll:"Ver todas as notificações",notifEndingSoon:"termina em menos de 1 minuto",notifOutbidTxt:"alguém deu um lance maior que o seu no leilão.",
pdfReport:"Baixar relatório em PDF",pdfReportDesc:"Vendas, pedidos e comissões do período — os mesmos valores dos KPIs e gráficos desta página (demonstração).",pdfDownloaded:"Relatório PDF baixado.",pdfFailed:"Não foi possível gerar o PDF — abrindo a visão de impressão.",
tourNext:"Avançar",tourBack:"Voltar",tourSkip:"Pular tour",tourFinish:"Concluir ✓",tourRedo:"🔄 Refazer tour",tourStepOf:"Passo {n} de {total}",
tourS1T:"Bem-vindo(a) ao seu painel",tourS1X:"Este é o painel do seu perfil: pedidos, favoritos, mensagens e cotações ficam aqui. Vamos conhecer a plataforma em 5 passos rápidos.",
tourS2T:"Marketplace: explore os cafés",tourS2X:"Busque por nome, região ou variedade e filtre por estado no mapa. Toque em um café para ver origem, selos e passaporte do lote.",
tourS3T:"Página do café",tourS3X:"Aqui estão origem, vendedor, expedição, estoque e avaliações. Adicione ao carrinho, favorite ou peça uma cotação ao produtor.",
tourS4T:"Carrinho e checkout",tourS4X:"Colocamos 1 kg de exemplo no seu carrinho para mostrar: revise os itens, simule o frete e finalize com Pix ou cartão (tudo simulado).",
tourS5T:"Sua Conta, sempre à mão",tourS5X:"Na Conta você troca de perfil, gerencia a assinatura do Clube e refaz este tour quando quiser. Bom café! ☕",
installApp:"Instalar app",installOk:"App instalado! Você já pode abrir pela tela inicial.",installLater:"Você pode instalar depois pelo menu do navegador.",installIosTip:"Para instalar no iPhone/iPad: toque no botão Compartilhar e depois em “Adicionar à Tela de Início”."},
en:{subtitle:"International specialty coffee marketplace",demo:"Demo",demoTxt:"fictitious data, no real payment and no real login. Nothing here is a real sale.",language:"Language",cart:"Cart",chooseProfile:"How would you like to enter?",chooseProfileTxt:"Choose a profile to personalize your experience. You can change it anytime.",later:"Later",privacy:"Privacy and LGPD: no real personal data is collected in this prototype.",home:"Home",market:"Marketplace",coffee:"Coffee",producers:"Producers",panel:"Producer Panel",b2b:"B2B",admin:"Admin",community:"Community",education:"Education",partners:"Partners",account:"Account",about:"About",gallery:"Gallery",auction:"Auction",screens:"Screens",search:"Search by name, region or variety…",addCart:"Add to cart",favorite:"Favorite",favorited:"Favorited",quote:"Request quote",sample:"Request sample",message:"Message the producer",view:"View coffee",compare:"Compare",checkout:"Place order",emptyCart:"Your cart is empty.",favorites:"Favorites",orders:"Orders",messages:"Messages",quotes:"Quotes",sponsored:"Sponsored",enroll:"Enroll",enrolled:"Enrolled ✓",lessons:"lessons",free:"Free",events:"Events",all:"All",approve:"Approve",reject:"Reject",reason:"Reason",history:"Change history",indicators:"Indicators",pendingDocs:"Pending documents",registerCoffee:"Register coffee",submitReview:"Send for review",queue:"Review queue",stock:"Stock",available:"Available",reserved:"Reserved",future:"Future production",origin:"Origin",seller:"Seller",shipping:"Shipping",passport:"Lot passport",traceability:"Traceability",verified:"Verified",documented:"Documented",declared:"Declared",perKg:"per kg",freight:"Simulated freight",total:"Total",orderPlaced:"Order placed! (simulation)",status:"Status",received:"Received",preparing:"Preparing",shipped:"Shipped",delivered:"Delivered",advance:"Advance status",bid:"Place bid",currentBid:"Current bid",timeLeft:"Time left",live:"LIVE",placeBid:"Your bid was placed (simulation).",upload:"Upload photo",myPhotos:"My photos",profileSaved:"Profile saved.",added:"Added to cart.",removed:"Removed from favorites.",quoteSent:"Quote sent to the producer (simulation).",sampleSent:"Sample request sent (simulation).",msgSent:"Message sent to the producer (simulation).",welcome:"Welcome to Coffee Free Brazilian!",highlights:"Featured coffees",regions:"Producing regions",featuredContent:"Featured content",explore:"Explore marketplace",filterState:"State",filterProcess:"Process",filterVariety:"Variety",clearFilters:"Clear filters",results:"coffee(s) found",noResults:"No coffee found with these filters.",compareTitle:"B2B Comparator",selectToCompare:"Select up to 3 coffees to compare.",minVolume:"Minimum volume (kg)",species:"Species / variety",companyProfile:"Company profile",multiQuote:"Quote to several producers",sendMultiQuote:"Send quote to all selected",pending:"Awaiting review",approved:"Approved",published:"Published",draft:"Draft",needsFix:"Needs correction",authDecl:"I declare I am authorized to use the images submitted.",required:"Required field.",save:"Save",cancel:"Cancel",back:"← Back",close:"Close",name:"Name",farm:"Farm",region:"Region",city:"Approximate city",variety:"Variety",process:"Process",harvest:"Harvest",altitude:"Altitude",lot:"Lot",score:"Score",price:"Price (R$/kg)",notes:"Tasting notes",modality:"Modality",approxLoc:"Approximate location — the producer's exact address is not published.",myListings:"My listings",myOrders:"Orders received",receivedQuotes:"Quotes received",docsReminder:"Reminder: send proof of ownership and the origin declaration to speed up review.",mission:"Our mission",who:"Who takes part",offers:"What the platform offers",commitments:"Our commitments",screensTitle:"Prototype screens",screensTxt:"All structural screens of this prototype. Tap one to open it.",langNote:"IT/DE/ZH: main interface texts translated; dynamic content stays in Portuguese (per scope).",mvpTitle:"Main MVP screens",mvpTxt:"The 5 app screens (FlutterFlow + Supabase). Tap to open the demo of each one.",mvp1t:"Showcase / Search",mvp1d:"Discover coffees by origin, state and variety.",mvp2t:"Lot Details",mvp2d:"Origin, seller, shipping, seals and lot passport.",mvp3t:"Coffee Registration",mvp3d:"The producer registers the coffee and follows the review queue.",mvp4t:"My Orders",mvp4d:"Orders with status tracking, from received to delivered.",mvp5t:"Order with Chat",mvp5d:"Order conversation with external-contact blocking.",chatWarn:"For safety, external contacts are blocked in this chat — phones, e-mails and links are removed automatically.",contactRemoved:"External contact removed from the message (safety block).",blockContact:"Block contact",unblockContact:"Unblock contact",contactBlocked:"Contact blocked",blockedHidden:"Content hidden — contact blocked.",loginSubtitle:"Open your dashboard — producer, buyer, barista or coffee lover.",loginEmail:"E-mail",loginPassword:"Password",loginBtn:"Sign in",loginCreate:"Create account",loginForgot:"Forgot password",loginDemo:"Demo accounts",loginDemoTxt:"Tap an account to sign in instantly — no password needed.",loginErrorEmail:"Enter a valid e-mail address.",loginErrorPass:"The password must be at least 4 characters.",signupTitle:"Create account",signupName:"Full name",signupProfile:"Profile",signupBtn:"Create account and sign in",signupErrorName:"Enter your name.",forgotTitle:"Recover password",forgotTxt:"Enter your e-mail and we will send a recovery link (simulation).",forgotBtn:"Send recovery link",forgotSent:"Recovery link sent to ",backToLogin:"← Back to sign in",logout:"Sign out",myPanel:"My dashboard",quickSearch:"Quick search",searchPh:"Search coffees, orders, users…",searchNoResults:"No results found.",exportCsv:"Export CSV",notifications:"Notifications",markAllRead:"Mark all as read",noNotifications:"No notifications.",activity:"Recent activity",demoNote:"Demo — fictitious data",logoutDone:"Signed out.",loginAs:"Sign in as",open:"Open",
payTitle:"Payment",payMethod:"Payment method",payPix:"Pix",payCard:"Credit card",pixCodeLabel:"Pix copy-and-paste code (simulation)",copyCode:"Copy code",codeCopied:"Pix code copied!",payNow:"Pay",payProcessing:"Processing payment…",payApproved:"Payment approved! (simulation)",payInvalidCard:"Please check the card details.",receipt:"Payment receipt",cardNumber:"Card number",cardName:"Name on card",cardExpiry:"Expiry (MM/YY)",cardCvv:"CVV",installments:"Installments",installmentOf:"installment of",trackOrder:"Track order",orderSummary:"Order summary",paymentMethod:"Payment",authCode:"Authorization code",receiptSim:"Simulated receipt — no real payment.",pixExpires:"The code expires in 30 minutes (simulation).",pixHow:"Pay with your bank app by scanning the QR code or copying the code.",payTotal:"Total to pay",
reviews:"Reviews",writeReview:"Write your review",yourName:"Your name",yourComment:"Your comment",sendReview:"Send review",reviewSaved:"Review sent! Thank you.",noReviews:"No reviews yet — be the first to review.",basedOn:"reviews",yourRating:"Your rating",reviewTextPh:"Tell us about the coffee…",
share:"Share",linkCopied:"Link copied!",shareTitle:"Share coffee",
passportQR:"Lot passport QR code",scanQR:"Scan to see this lot's passport.",
priceAlert:"Notify me when the price drops",priceAlertOn:"Price alert active ✓",priceAlerts:"Price alerts",simulateDrop:"Simulate price drop",priceDropped:"Price drop!",priceDropTxt:"dropped from",priceNow:"now costs",removeAlert:"Remove",noAlerts:"No active price alerts.",alertCreated:"Price alert created! We will notify you when the price drops.",alertRemoved:"Price alert removed.",alertFor:"Alert created when it cost",alertedOn:"Created on",priceNowIs:"Current price",date:"Date",
club:"Coffee Club",clubDesc:"Get specialty coffee at home every month — pick a plan, a coffee and the quantity. Cancel anytime.",clubPerMonth:"/month",clubChooseCoffee:"Choose the coffee",clubQty:"250 g packs per month",subscribe:"Subscribe",clubActive:"Active subscription",clubManage:"Manage subscription",clubPause:"Pause subscription",clubResume:"Resume subscription",clubCancel:"Cancel subscription",clubNextDelivery:"Next delivery",clubPlan:"Plan",clubCoffee:"Chosen coffee",clubSince:"Member since",clubPaused:"Paused",clubCancelled:"Cancelled",clubSubscriber:"Coffee Club member",clubSubscribeOk:"Subscription created! Welcome to the Club ☕",clubPausedOk:"Subscription paused.",clubResumedOk:"Subscription resumed.",clubCancelledOk:"Subscription cancelled.",clubChangePlan:"Change plan",clubPausedNote:"Your subscription is paused — no delivery will be sent until you resume it.",clubCancelledNote:"Your subscription was cancelled. You can subscribe again anytime.",clubPlans:"Monthly plans",clubPerMonthCoffees:"coffee(s) per month",clubFreeShipping:"Free shipping",clubHow:"How it works",clubHowTxt:"1. Pick a plan and a coffee. 2. Receive it at home every month, on the next delivery date. 3. Pause, change plan or cancel anytime — no lock-in.",
notifAuctionEnding:"Auction ending soon!",notifOutbid:"Your bid was outbid",notifOrderShipped:"Order shipped!",notifQuoteReceived:"New quote received",notifLotApproved:"Lot approved!",notifClubWelcome:"Welcome to the Club!",notifAll:"See all notifications",notifEndingSoon:"ends in less than 1 minute",notifOutbidTxt:"someone placed a higher bid in the auction.",
pdfReport:"Download PDF report",pdfReportDesc:"Sales, orders and commissions for the period — the same figures as the KPIs and charts on this page (demo).",pdfDownloaded:"PDF report downloaded.",pdfFailed:"Could not generate the PDF — opening the print view.",
tourNext:"Next",tourBack:"Back",tourSkip:"Skip tour",tourFinish:"Finish ✓",tourRedo:"🔄 Replay tour",tourStepOf:"Step {n} of {total}",
tourS1T:"Welcome to your dashboard",tourS1X:"This is your profile dashboard: orders, favorites, messages and quotes live here. Let's tour the platform in 5 quick steps.",
tourS2T:"Marketplace: explore the coffees",tourS2X:"Search by name, region or variety and filter by state on the map. Tap a coffee to see its origin, seals and lot passport.",
tourS3T:"Coffee page",tourS3X:"Here you find origin, seller, shipping, stock and reviews. Add to cart, favorite it or ask the producer for a quote.",
tourS4T:"Cart and checkout",tourS4X:"We added 1 kg as an example to your cart to show you: review the items, simulate shipping and check out with Pix or card (all simulated).",
tourS5T:"Your Account, always at hand",tourS5X:"In your Account you can switch profiles, manage your Club subscription and replay this tour anytime. Enjoy your coffee! ☕",
installApp:"Install app",installOk:"App installed! You can now open it from your home screen.",installLater:"You can install it later from your browser menu.",installIosTip:"To install on iPhone/iPad: tap Share and then “Add to Home Screen”."},
es:{subtitle:"Marketplace internacional de cafés especiales",demo:"Demostración",demoTxt:"datos ficticios, sin pago real y sin inicio de sesión real. Nada aquí es una venta real.",language:"Idioma",cart:"Carrito",chooseProfile:"¿Cómo quieres entrar?",chooseProfileTxt:"Elige un perfil para personalizar tu experiencia. Puedes cambiarlo cuando quieras.",later:"Después",privacy:"Privacidad y LGPD: en este prototipo no se recopilan datos personales reales.",home:"Inicio",market:"Marketplace",coffee:"Café",producers:"Productores",panel:"Panel del Productor",b2b:"B2B",admin:"Administración",community:"Comunidad",education:"Educación",partners:"Socios",account:"Cuenta",about:"Institucional",gallery:"Galería",auction:"Subasta",screens:"Pantallas",search:"Buscar por nombre, región o variedad…",addCart:"Añadir al carrito",favorite:"Favorito",favorited:"Favorito",quote:"Pedir cotización",sample:"Pedir muestra",message:"Mensaje al productor",view:"Ver café",compare:"Comparar",checkout:"Finalizar pedido",emptyCart:"Tu carrito está vacío.",favorites:"Favoritos",orders:"Pedidos",messages:"Mensajes",quotes:"Cotizaciones",sponsored:"Patrocinado",enroll:"Inscribirse",enrolled:"Inscrito ✓",lessons:"clases",free:"Gratuito",events:"Eventos",all:"Todos",approve:"Aprobar",reject:"Rechazar",reason:"Motivo",history:"Historial de cambios",indicators:"Indicadores",pendingDocs:"Documentos pendientes",registerCoffee:"Registrar café",submitReview:"Enviar a revisión",queue:"Cola de revisión",stock:"Existencias",available:"Disponible",reserved:"Reservado",future:"Producción futura",origin:"Origen",seller:"Vendedor",shipping:"Expedición",passport:"Pasaporte del lote",traceability:"Trazabilidad",verified:"Verificado",documented:"Documentado",declared:"Declarado",perKg:"por kg",freight:"Envío simulado",total:"Total",orderPlaced:"¡Pedido realizado! (simulación)",status:"Estado",received:"Recibido",preparing:"En preparación",shipped:"Enviado",delivered:"Entregado",advance:"Avanzar estado",bid:"Pujar",currentBid:"Puja actual",timeLeft:"Tiempo restante",live:"EN VIVO",placeBid:"Tu puja fue registrada (simulación).",upload:"Subir foto",myPhotos:"Mis fotos",profileSaved:"Perfil guardado.",added:"Añadido al carrito.",removed:"Eliminado de favoritos.",quoteSent:"Cotización enviada al productor (simulación).",sampleSent:"Solicitud de muestra enviada (simulación).",msgSent:"Mensaje enviado al productor (simulación).",welcome:"¡Bienvenido a Coffee Free Brazilian!",highlights:"Cafés destacados",regions:"Regiones productoras",featuredContent:"Contenido destacado",explore:"Explorar marketplace",filterState:"Estado",filterProcess:"Proceso",filterVariety:"Variedad",clearFilters:"Limpiar filtros",results:"café(s) encontrado(s)",noResults:"No se encontró café con esos filtros.",compareTitle:"Comparador B2B",selectToCompare:"Selecciona hasta 3 cafés para comparar.",minVolume:"Volumen mínimo (kg)",species:"Especie / variedad",companyProfile:"Perfil de la empresa",multiQuote:"Cotización a varios productores",sendMultiQuote:"Enviar cotización a todos los seleccionados",pending:"En revisión",approved:"Aprobado",published:"Publicado",draft:"Borrador",needsFix:"Requiere corrección",authDecl:"Declaro que tengo autorización de uso de las imágenes enviadas.",required:"Campo obligatorio.",save:"Guardar",cancel:"Cancelar",back:"← Volver",close:"Cerrar",name:"Nombre",farm:"Finca",region:"Región",city:"Ciudad aproximada",variety:"Variedad",process:"Proceso",harvest:"Cosecha",altitude:"Altitud",lot:"Lote",score:"Puntaje",price:"Precio (R$/kg)",notes:"Notas sensoriales",modality:"Modalidad",approxLoc:"Ubicación aproximada — la dirección exacta del productor no se publica.",myListings:"Mis registros",myOrders:"Pedidos recibidos",receivedQuotes:"Cotizaciones recibidas",docsReminder:"Recordatorio: envía el comprobante de propiedad y la declaración de origen para agilizar la revisión.",mission:"Nuestra misión",who:"Quiénes participan",offers:"Qué ofrece la plataforma",commitments:"Nuestros compromisos",screensTitle:"Pantallas del prototipo",screensTxt:"Todas las pantallas estructurales de este prototipo. Toca una para abrirla.",langNote:"IT/DE/ZH: textos principales de la interfaz traducidos; el contenido dinámico permanece en portugués (según el alcance).",mvpTitle:"Pantallas principales del MVP",mvpTxt:"Las 5 pantallas de la aplicación (FlutterFlow + Supabase). Toca para abrir la demostración de cada una.",mvp1t:"Vitrina / Búsqueda",mvp1d:"Descubre cafés por origen, estado y variedad.",mvp2t:"Detalles del Lote",mvp2d:"Origen, vendedor, expedición, sellos y pasaporte del lote.",mvp3t:"Registro de Café",mvp3d:"El productor registra el café y sigue la cola de revisión.",mvp4t:"Mis Pedidos",mvp4d:"Pedidos con seguimiento de estado, de recibido a entregado.",mvp5t:"Pedido con Chat",mvp5d:"Conversación del pedido con bloqueo de contactos externos.",chatWarn:"Por seguridad, los contactos externos están bloqueados en este chat — teléfonos, correos y enlaces se eliminan automáticamente.",contactRemoved:"Contacto externo eliminado del mensaje (bloqueo de seguridad).",blockContact:"Bloquear contacto",unblockContact:"Desbloquear contacto",contactBlocked:"Contacto bloqueado",blockedHidden:"Contenido oculto — contacto bloqueado.",loginSubtitle:"Abre tu panel — productor, comprador, barista o amante del café.",loginEmail:"Correo electrónico",loginPassword:"Contraseña",loginBtn:"Entrar",loginCreate:"Crear cuenta",loginForgot:"Olvidé la contraseña",loginDemo:"Cuentas de demostración",loginDemoTxt:"Toca una cuenta para entrar al instante — sin contraseña.",loginErrorEmail:"Ingresa un correo válido.",loginErrorPass:"La contraseña debe tener al menos 4 caracteres.",signupTitle:"Crear cuenta",signupName:"Nombre completo",signupProfile:"Perfil",signupBtn:"Crear cuenta y entrar",signupErrorName:"Ingresa tu nombre.",forgotTitle:"Recuperar contraseña",forgotTxt:"Ingresa tu correo y te enviaremos un enlace de recuperación (simulación).",forgotBtn:"Enviar enlace de recuperación",forgotSent:"Enlace de recuperación enviado a ",backToLogin:"← Volver al inicio de sesión",logout:"Salir",myPanel:"Mi panel",quickSearch:"Búsqueda rápida",searchPh:"Buscar cafés, pedidos, usuarios…",searchNoResults:"No se encontraron resultados.",exportCsv:"Exportar CSV",notifications:"Notificaciones",markAllRead:"Marcar todas como leídas",noNotifications:"No hay notificaciones.",activity:"Actividad reciente",demoNote:"Demostración — datos ficticios",logoutDone:"Sesión cerrada.",loginAs:"Entrar como",open:"Abrir",
payTitle:"Pago",payMethod:"Forma de pago",payPix:"Pix",payCard:"Tarjeta de crédito",pixCodeLabel:"Código Pix para copiar y pegar (simulación)",copyCode:"Copiar código",codeCopied:"¡Código Pix copiado!",payNow:"Pagar",payProcessing:"Procesando el pago…",payApproved:"¡Pago aprobado! (simulación)",payInvalidCard:"Verifica los datos de la tarjeta.",receipt:"Comprobante de pago",cardNumber:"Número de tarjeta",cardName:"Nombre en la tarjeta",cardExpiry:"Vencimiento (MM/AA)",cardCvv:"CVV",installments:"Cuotas",installmentOf:"cuota de",trackOrder:"Seguir pedido",orderSummary:"Resumen del pedido",paymentMethod:"Pago",authCode:"Código de autorización",receiptSim:"Comprobante simulado — sin pago real.",pixExpires:"El código vence en 30 minutos (simulación).",pixHow:"Paga con la app de tu banco escaneando el QR o copiando el código.",payTotal:"Total a pagar",
reviews:"Reseñas",writeReview:"Escribe tu reseña",yourName:"Tu nombre",yourComment:"Tu comentario",sendReview:"Enviar reseña",reviewSaved:"¡Reseña enviada! Gracias.",noReviews:"Aún no hay reseñas — sé el primero en opinar.",basedOn:"reseñas",yourRating:"Tu puntuación",reviewTextPh:"Cuéntanos cómo estuvo el café…",
share:"Compartir",linkCopied:"¡Enlace copiado!",shareTitle:"Compartir café",
passportQR:"QR del pasaporte del lote",scanQR:"Escanea para ver el pasaporte de este lote.",
priceAlert:"Avisarme cuando baje el precio",priceAlertOn:"Alerta de precio activa ✓",priceAlerts:"Alertas de precio",simulateDrop:"Simular caída de precio",priceDropped:"¡Caída de precio!",priceDropTxt:"bajó de",priceNow:"ahora cuesta",removeAlert:"Eliminar",noAlerts:"No hay alertas de precio activas.",alertCreated:"¡Alerta de precio creada! Te avisaremos cuando baje el precio.",alertRemoved:"Alerta de precio eliminada.",alertFor:"Alerta creada cuando costaba",alertedOn:"Creada el",priceNowIs:"Precio actual",date:"Fecha",
club:"Club de Suscripción",clubDesc:"Recibe cafés especiales en casa cada mes — elige el plan, el café y la cantidad. Cancela cuando quieras.",clubPerMonth:"/mes",clubChooseCoffee:"Elige el café",clubQty:"Paquetes de 250 g por mes",subscribe:"Suscribirse",clubActive:"Suscripción activa",clubManage:"Gestionar suscripción",clubPause:"Pausar suscripción",clubResume:"Reanudar suscripción",clubCancel:"Cancelar suscripción",clubNextDelivery:"Próxima entrega",clubPlan:"Plan",clubCoffee:"Café elegido",clubSince:"Miembro desde",clubPaused:"Pausada",clubCancelled:"Cancelada",clubSubscriber:"Miembro del Club",clubSubscribeOk:"¡Suscripción creada! Bienvenido(a) al Club ☕",clubPausedOk:"Suscripción pausada.",clubResumedOk:"Suscripción reanudada.",clubCancelledOk:"Suscripción cancelada.",clubChangePlan:"Cambiar de plan",clubPausedNote:"Tu suscripción está pausada — no se enviará ninguna entrega hasta que la reanudes.",clubCancelledNote:"Tu suscripción fue cancelada. Puedes suscribirte de nuevo cuando quieras.",clubPlans:"Planes mensuales",clubPerMonthCoffees:"café(s) por mes",clubFreeShipping:"Envío gratis",clubHow:"Cómo funciona",clubHowTxt:"1. Elige el plan y el café. 2. Recíbelo en casa cada mes, en la fecha de la próxima entrega. 3. Pausa, cambia de plan o cancela cuando quieras — sin permanencia.",
notifAuctionEnding:"¡La subasta está terminando!",notifOutbid:"Tu puja fue superada",notifOrderShipped:"¡Pedido enviado!",notifQuoteReceived:"Nueva cotización recibida",notifLotApproved:"¡Lote aprobado!",notifClubWelcome:"¡Bienvenido(a) al Club!",notifAll:"Ver todas las notificaciones",notifEndingSoon:"termina en menos de 1 minuto",notifOutbidTxt:"alguien hizo una puja mayor que la tuya en la subasta.",
pdfReport:"Descargar informe en PDF",pdfReportDesc:"Ventas, pedidos y comisiones del período — las mismas cifras de los KPI y gráficos de esta página (demostración).",pdfDownloaded:"Informe PDF descargado.",pdfFailed:"No se pudo generar el PDF — abriendo la vista de impresión.",
tourNext:"Siguiente",tourBack:"Atrás",tourSkip:"Saltar tour",tourFinish:"Terminar ✓",tourRedo:"🔄 Repetir tour",tourStepOf:"Paso {n} de {total}",
tourS1T:"Bienvenido(a) a tu panel",tourS1X:"Este es el panel de tu perfil: pedidos, favoritos, mensajes y cotizaciones están aquí. Conozcamos la plataforma en 5 pasos rápidos.",
tourS2T:"Marketplace: explora los cafés",tourS2X:"Busca por nombre, región o variedad y filtra por estado en el mapa. Toca un café para ver su origen, sellos y pasaporte del lote.",
tourS3T:"Página del café",tourS3X:"Aquí están el origen, el vendedor, el envío, el stock y las reseñas. Añade al carrito, marca como favorito o pide una cotización al productor.",
tourS4T:"Carrito y pago",tourS4X:"Añadimos 1 kg de ejemplo a tu carrito para mostrarte: revisa los artículos, simula el envío y paga con Pix o tarjeta (todo simulado).",
tourS5T:"Tu Cuenta, siempre a mano",tourS5X:"En tu Cuenta puedes cambiar de perfil, gestionar tu suscripción al Club y repetir este tour cuando quieras. ¡Buen café! ☕",
installApp:"Instalar app",installOk:"¡App instalada! Ya puedes abrirla desde la pantalla de inicio.",installLater:"Puedes instalarla después desde el menú del navegador.",installIosTip:"Para instalar en iPhone/iPad: toca Compartir y luego “Añadir a pantalla de inicio”."},
it:{subtitle:"Marketplace internazionale di caffè speciali",demo:"Dimostrazione",demoTxt:"dati fittizi, nessun pagamento reale e nessun accesso reale.",language:"Lingua",cart:"Carrello",chooseProfile:"Come vuoi entrare?",chooseProfileTxt:"Scegli un profilo per personalizzare la tua esperienza.",later:"Dopo",privacy:"Privacy e LGPD: in questo prototipo non vengono raccolti dati personali reali.",home:"Home",market:"Marketplace",coffee:"Caffè",producers:"Produttori",panel:"Pannello Produttore",b2b:"B2B",admin:"Amministrazione",community:"Comunità",education:"Formazione",partners:"Partner",account:"Account",about:"Chi siamo",gallery:"Galleria",auction:"Asta",screens:"Schermate",search:"Cerca per nome, regione o varietà…",addCart:"Aggiungi al carrello",favorite:"Preferito",favorited:"Preferito",quote:"Richiedi preventivo",sample:"Richiedi campione",message:"Messaggio al produttore",view:"Vedi caffè",compare:"Confronta",checkout:"Completa ordine",emptyCart:"Il carrello è vuoto.",favorites:"Preferiti",orders:"Ordini",messages:"Messaggi",quotes:"Preventivi",sponsored:"Sponsorizzato",enroll:"Iscriviti",enrolled:"Iscritto ✓",lessons:"lezioni",free:"Gratuito",events:"Eventi",all:"Tutti",approve:"Approva",reject:"Rifiuta",reason:"Motivo",history:"Cronologia modifiche",indicators:"Indicatori",pendingDocs:"Documenti in sospeso",registerCoffee:"Registra caffè",submitReview:"Invia per revisione",queue:"Coda di revisione",stock:"Scorte",available:"Disponibile",reserved:"Riservato",future:"Produzione futura",origin:"Origine",seller:"Venditore",shipping:"Spedizione",passport:"Passaporto del lotto",traceability:"Tracciabilità",verified:"Verificato",documented:"Documentato",declared:"Dichiarato",perKg:"al kg",freight:"Spedizione simulata",total:"Totale",orderPlaced:"Ordine effettuato! (simulazione)",status:"Stato",received:"Ricevuto",preparing:"In preparazione",shipped:"Spedito",delivered:"Consegnato",advance:"Avanza stato",bid:"Fai un'offerta",currentBid:"Offerta attuale",timeLeft:"Tempo rimasto",live:"LIVE",placeBid:"La tua offerta è stata registrata (simulazione).",upload:"Carica foto",myPhotos:"Le mie foto",profileSaved:"Profilo salvato.",added:"Aggiunto al carrello.",removed:"Rimosso dai preferiti.",quoteSent:"Preventivo inviato (simulazione).",sampleSent:"Richiesta campione inviata (simulazione).",msgSent:"Messaggio inviato (simulazione).",welcome:"Benvenuto in Coffee Free Brazilian!",highlights:"Caffè in evidenza",regions:"Regioni produttrici",featuredContent:"Contenuti in evidenza",explore:"Esplora il marketplace",filterState:"Stato",filterProcess:"Processo",filterVariety:"Varietà",clearFilters:"Cancella filtri",results:"caffè trovati",noResults:"Nessun caffè trovato.",compareTitle:"Comparatore B2B",selectToCompare:"Seleziona fino a 3 caffè da confrontare.",minVolume:"Volume minimo (kg)",species:"Specie / varietà",companyProfile:"Profilo aziendale",multiQuote:"Preventivo a più produttori",sendMultiQuote:"Invia preventivo a tutti i selezionati",pending:"In revisione",approved:"Approvato",published:"Pubblicato",draft:"Bozza",needsFix:"Richiede correzione",authDecl:"Dichiaro di avere l'autorizzazione all'uso delle immagini inviate.",required:"Campo obbligatorio.",save:"Salva",cancel:"Annulla",back:"← Indietro",close:"Chiudi",name:"Nome",farm:"Azienda",region:"Regione",city:"Città approssimativa",variety:"Varietà",process:"Processo",harvest:"Raccolto",altitude:"Altitudine",lot:"Lotto",score:"Punteggio",price:"Prezzo (R$/kg)",notes:"Note sensoriali",modality:"Modalità",approxLoc:"Posizione approssimativa — l'indirizzo esatto del produttore non è pubblicato.",myListings:"Le mie inserzioni",myOrders:"Ordini ricevuti",receivedQuotes:"Preventivi ricevuti",docsReminder:"Promemoria: invia la prova di proprietà e la dichiarazione di origine.",mission:"La nostra missione",who:"Chi partecipa",offers:"Cosa offre la piattaforma",commitments:"I nostri impegni",screensTitle:"Schermate del prototipo",screensTxt:"Tutte le schermate strutturali di questo prototipo.",langNote:"IT/DE/ZH: testi principali tradotti; i contenuti dinamici restano in portoghese."},
de:{subtitle:"Internationaler Marktplatz für Spezialitätenkaffee",demo:"Demo",demoTxt:"fiktive Daten, keine echte Zahlung und kein echter Login.",language:"Sprache",cart:"Warenkorb",chooseProfile:"Wie möchten Sie eintreten?",chooseProfileTxt:"Wählen Sie ein Profil, um Ihre Erfahrung anzupassen.",later:"Später",privacy:"Datenschutz und LGPD: In diesem Prototyp werden keine echten personenbezogenen Daten erfasst.",home:"Start",market:"Marktplatz",coffee:"Kaffee",producers:"Produzenten",panel:"Produzenten-Panel",b2b:"B2B",admin:"Verwaltung",community:"Community",education:"Bildung",partners:"Partner",account:"Konto",about:"Über uns",gallery:"Galerie",auction:"Auktion",screens:"Bildschirme",search:"Nach Name, Region oder Sorte suchen…",addCart:"In den Warenkorb",favorite:"Merken",favorited:"Gemerkt",quote:"Angebot anfragen",sample:"Muster anfragen",message:"Nachricht an den Produzenten",view:"Kaffee ansehen",compare:"Vergleichen",checkout:"Bestellung abschließen",emptyCart:"Ihr Warenkorb ist leer.",favorites:"Favoriten",orders:"Bestellungen",messages:"Nachrichten",quotes:"Angebote",sponsored:"Gesponsert",enroll:"Anmelden",enrolled:"Angemeldet ✓",lessons:"Lektionen",free:"Kostenlos",events:"Veranstaltungen",all:"Alle",approve:"Genehmigen",reject:"Ablehnen",reason:"Grund",history:"Änderungsverlauf",indicators:"Kennzahlen",pendingDocs:"Ausstehende Dokumente",registerCoffee:"Kaffee registrieren",submitReview:"Zur Prüfung senden",queue:"Prüfliste",stock:"Bestand",available:"Verfügbar",reserved:"Reserviert",future:"Künftige Produktion",origin:"Herkunft",seller:"Verkäufer",shipping:"Versand",passport:"Los-Pass",traceability:"Rückverfolgbarkeit",verified:"Verifiziert",documented:"Dokumentiert",declared:"Deklariert",perKg:"pro kg",freight:"Simulierter Versand",total:"Gesamt",orderPlaced:"Bestellung aufgegeben! (Simulation)",status:"Status",received:"Eingegangen",preparing:"In Vorbereitung",shipped:"Versendet",delivered:"Geliefert",advance:"Status vorrücken",bid:"Bieten",currentBid:"Aktuelles Gebot",timeLeft:"Restzeit",live:"LIVE",placeBid:"Ihr Gebot wurde registriert (Simulation).",upload:"Foto hochladen",myPhotos:"Meine Fotos",profileSaved:"Profil gespeichert.",added:"Zum Warenkorb hinzugefügt.",removed:"Aus Favoriten entfernt.",quoteSent:"Angebot gesendet (Simulation).",sampleSent:"Musteranfrage gesendet (Simulation).",msgSent:"Nachricht gesendet (Simulation).",welcome:"Willkommen bei Coffee Free Brazilian!",highlights:"Kaffee-Highlights",regions:"Anbauregionen",featuredContent:"Empfohlene Inhalte",explore:"Marktplatz erkunden",filterState:"Bundesstaat",filterProcess:"Verfahren",filterVariety:"Sorte",clearFilters:"Filter löschen",results:"Kaffee(s) gefunden",noResults:"Kein Kaffee mit diesen Filtern gefunden.",compareTitle:"B2B-Vergleich",selectToCompare:"Wählen Sie bis zu 3 Kaffees zum Vergleichen.",minVolume:"Mindestmenge (kg)",species:"Art / Sorte",companyProfile:"Firmenprofil",multiQuote:"Angebot an mehrere Produzenten",sendMultiQuote:"Angebot an alle Ausgewählten senden",pending:"In Prüfung",approved:"Genehmigt",published:"Veröffentlicht",draft:"Entwurf",needsFix:"Korrektur erforderlich",authDecl:"Ich erkläre, dass ich zur Verwendung der übermittelten Bilder berechtigt bin.",required:"Pflichtfeld.",save:"Speichern",cancel:"Abbrechen",back:"← Zurück",close:"Schließen",name:"Name",farm:"Farm",region:"Region",city:"Ungefähre Stadt",variety:"Sorte",process:"Verfahren",harvest:"Ernte",altitude:"Höhe",lot:"Los",score:"Punktzahl",price:"Preis (R$/kg)",notes:"Sensorische Noten",modality:"Modus",approxLoc:"Ungefährer Standort — die genaue Adresse des Produzenten wird nicht veröffentlicht.",myListings:"Meine Einträge",myOrders:"Eingegangene Bestellungen",receivedQuotes:"Eingegangene Angebote",docsReminder:"Hinweis: Senden Sie Eigentumsnachweis und Herkunftserklärung, um die Prüfung zu beschleunigen.",mission:"Unsere Mission",who:"Wer nimmt teil",offers:"Was die Plattform bietet",commitments:"Unsere Verpflichtungen",screensTitle:"Bildschirme des Prototyps",screensTxt:"Alle strukturellen Bildschirme dieses Prototyps.",langNote:"IT/DE/ZH: Haupttexte übersetzt; dynamische Inhalte bleiben auf Portugiesisch."},
zh:{subtitle:"国际精品咖啡市场",demo:"演示",demoTxt:"虚构数据，无真实付款，无真实登录。此处没有任何真实销售。",language:"语言",cart:"购物车",chooseProfile:"您想以什么身份进入？",chooseProfileTxt:"选择一个身份以个性化您的体验。您可以随时更改。",later:"稍后",privacy:"隐私与 LGPD：本原型不收集任何真实个人数据。",home:"首页",market:"市场",coffee:"咖啡",producers:"生产者",panel:"生产者面板",b2b:"B2B",admin:"管理",community:"社区",education:"教育",partners:"合作伙伴",account:"账户",about:"关于我们",gallery:"画廊",auction:"拍卖",screens:"页面",search:"按名称、产区或品种搜索…",addCart:"加入购物车",favorite:"收藏",favorited:"已收藏",quote:"请求报价",sample:"请求样品",message:"给生产者留言",view:"查看咖啡",compare:"比较",checkout:"提交订单",emptyCart:"您的购物车是空的。",favorites:"收藏",orders:"订单",messages:"消息",quotes:"报价",sponsored:"赞助",enroll:"报名",enrolled:"已报名 ✓",lessons:"课时",free:"免费",events:"活动",all:"全部",approve:"批准",reject:"拒绝",reason:"原因",history:"变更记录",indicators:"指标",pendingDocs:"待处理文件",registerCoffee:"登记咖啡",submitReview:"提交审核",queue:"审核队列",stock:"库存",available:"可售",reserved:"已预留",future:"未来产量",origin:"产地",seller:"卖家",shipping:"发货",passport:"批次护照",traceability:"可追溯性",verified:"已验证",documented:"有文件",declared:"声明",perKg:"每公斤",freight:"模拟运费",total:"总计",orderPlaced:"订单已提交！（模拟）",status:"状态",received:"已收到",preparing:"准备中",shipped:"已发货",delivered:"已送达",advance:"推进状态",bid:"出价",currentBid:"当前出价",timeLeft:"剩余时间",live:"直播",placeBid:"您的出价已记录（模拟）。",upload:"上传照片",myPhotos:"我的照片",profileSaved:"身份已保存。",added:"已加入购物车。",removed:"已取消收藏。",quoteSent:"报价已发送（模拟）。",sampleSent:"样品请求已发送（模拟）。",msgSent:"消息已发送（模拟）。",welcome:"欢迎来到 Coffee Free Brazilian！",highlights:"精选咖啡",regions:"产区",featuredContent:"精选内容",explore:"探索市场",filterState:"州",filterProcess:"加工法",filterVariety:"品种",clearFilters:"清除筛选",results:"个咖啡",noResults:"没有符合筛选的咖啡。",compareTitle:"B2B 比较",selectToCompare:"最多选择 3 个咖啡进行比较。",minVolume:"最小数量（kg）",species:"种类 / 品种",companyProfile:"公司简介",multiQuote:"向多位生产者询价",sendMultiQuote:"发送给所有选定对象",pending:"待审核",approved:"已批准",published:"已发布",draft:"草稿",needsFix:"需要修改",authDecl:"我声明我有权使用所提交的图片。",required:"必填字段。",save:"保存",cancel:"取消",back:"← 返回",close:"关闭",name:"名称",farm:"农场",region:"产区",city:"大致城市",variety:"品种",process:"加工法",harvest:"收获季",altitude:"海拔",lot:"批次",score:"评分",price:"价格（雷亚尔/公斤）",notes:"风味描述",modality:"方式",approxLoc:"大致位置——生产者的确切地址不予公布。",myListings:"我的登记",myOrders:"收到的订单",receivedQuotes:"收到的报价",docsReminder:"提醒：请发送所有权证明和产地声明以加快审核。",mission:"我们的使命",who:"参与者",offers:"平台提供什么",commitments:"我们的承诺",screensTitle:"原型页面",screensTxt:"本原型的所有结构页面。点击即可打开。",langNote:"IT/DE/ZH：界面主要文本已翻译；动态内容保留葡萄牙语。"}
};
const PROFILES = [
 {id:"consumidor",pt:"Consumidor",en:"Consumer",es:"Consumidor",it:"Consumatore",de:"Verbraucher",zh:"消费者",desc:"Comprar cafés, favoritar e acompanhar pedidos."},
 {id:"produtor",pt:"Produtor",en:"Producer",es:"Productor",it:"Produttore",de:"Produzent",zh:"生产者",desc:"Cadastrar cafés, lotes e acompanhar vendas."},
 {id:"comprador",pt:"Comprador profissional (B2B)",en:"Professional buyer (B2B)",es:"Comprador profesional (B2B)",it:"Acquirente professionale (B2B)",de:"Professioneller Einkäufer (B2B)",zh:"专业买家 (B2B)",desc:"Comprar em volume, comparar e pedir cotações."},
 {id:"barista",pt:"Barista",en:"Barista",es:"Barista",it:"Barista",de:"Barista",zh:"咖啡师",desc:"Conteúdos, cursos e rede de parceiros."},
 {id:"cafeteria",pt:"Cafeteria",en:"Coffee shop",es:"Cafetería",it:"Caffetteria",de:"Café",zh:"咖啡馆",desc:"Abastecer a casa com cafés de origem."},
 {id:"restaurante",pt:"Restaurante",en:"Restaurant",es:"Restaurante",it:"Ristorante",de:"Restaurant",zh:"餐厅",desc:"Carta de cafés especiais para o seu cardápio."},
 {id:"torrefador",pt:"Torrefador",en:"Roaster",es:"Tostador",it:"Torrefattore",de:"Röster",zh:"烘焙师",desc:"Comprar lotes, criar perfis de torra e vender café torrado."},
 {id:"administrador",pt:"Administrador",en:"Administrator",es:"Administrador",it:"Amministratore",de:"Administrator",zh:"管理员",desc:"Aprovar cadastros, gerir usuários e moderar a plataforma."}
];
/* Contas de demonstração (um toque) — um nome, um e-mail e um perfil por conta */
const DEMO_ACCOUNTS=[
 {profile:"consumidor",name:"Ana Souza",email:"ana.souza@demo.coffeefree.com.br",initial:"AS"},
 {profile:"produtor",name:"Mariana Lopes",email:"mariana.lopes@demo.coffeefree.com.br",initial:"ML"},
 {profile:"comprador",name:"Torrefadora Aurora Ltda.",email:"contato@torrefadora-aurora.demo.com.br",initial:"TA"},
 {profile:"barista",name:"Lúcia Mendes",email:"lucia.mendes@demo.coffeefree.com.br",initial:"LM"},
 {profile:"cafeteria",name:"Café do Bairro",email:"contato@cafedobairro.demo.com.br",initial:"CB"},
 {profile:"restaurante",name:"Bistrô Aroma",email:"contato@bistroaroma.demo.com.br",initial:"BA"},
 {profile:"torrefador",name:"Rafael Torres",email:"rafael.torres@demo.coffeefree.com.br",initial:"RT"},
 {profile:"administrador",name:"Admin Coffee Free",email:"admin@demo.coffeefree.com.br",initial:"AD"}
];
/* Perfis de torra (mock) do torrefador — derivados dos lotes existentes */
const ROASTS=[
 {coffee:"c1",profile:"Média",temp:"205 °C",time:"9:30",note:"Chocolate ao leite e rapadura — ideal para espresso."},
 {coffee:"c4",profile:"Média-escura",temp:"212 °C",time:"10:15",note:"Cacau e castanha — corpo denso para coado e prensa."},
 {coffee:"c2",profile:"Média-clara",temp:"198 °C",time:"8:45",note:"Mel e damasco — preservar a acidez cítrica do honey."},
 {coffee:"c5",profile:"Clara",temp:"192 °C",time:"8:10",note:"Jasmim e bergamota — torra curta para o Geisha."}
];
/* Usuários mockados da plataforma (gestão do administrador) */
const USERS_DEFAULT=[
 {id:"u1",name:"Ana Souza",role:"consumidor",status:"ativo"},
 {id:"u2",name:"Torrefadora Aurora Ltda.",role:"comprador",status:"ativo"},
 {id:"u3",name:"Mariana Lopes — Sítio Bela Vista",role:"produtor",status:"ativo"},
 {id:"u4",name:"Café do Bairro",role:"cafeteria",status:"ativo"},
 {id:"u5",name:"Lúcia Mendes",role:"barista",status:"ativo"},
 {id:"u6",name:"Rafael Torres",role:"torrefador",status:"pendente"},
 {id:"u7",name:"Bistrô Aroma",role:"restaurante",status:"ativo"},
 {id:"u8",name:"João Batista Ribeiro — Fazenda Alto da Serra",role:"produtor",status:"suspenso"}
];
/* Vendas-base dos últimos 30 dias (kg, simulação) por café do produtor p1 */
const SALES_BASE={c1:320,c9:180};
/* ================= CLUBE DE ASSINATURA (planos mensais, mock) ================= */
const CLUB_PLANS=[
 {id:"essencial",name:"Essencial",price:79,coffees:1,grams:250,benefits:["1 café por mês (250 g)","Frete grátis","Troca de café todo mês"]},
 {id:"apreciador",name:"Apreciador",price:149,coffees:2,grams:500,benefits:["2 cafés por mês (500 g)","Frete grátis","Brinde surpresa na primeira entrega","Acesso ao cupping online mensal"]},
 {id:"connoisseur",name:"Connoisseur",price:249,coffees:3,grams:750,benefits:["3 cafés por mês (750 g)","Frete grátis","1 microlote exclusivo por mês","Prioridade no leilão de microlotes","Degustação guiada com barista"]}
];
function clubPlan(id){return CLUB_PLANS.find(p=>p.id===id)}
function clubNextDelivery(sub){
  if(!sub)return null;
  const start=new Date(sub.start+"T12:00:00");
  const next=new Date(start.getFullYear(),start.getMonth()+1,start.getDate());
  return next.toLocaleDateString("pt-BR");
}
function clubBadgeHTML(){
  const s=state.subscription;
  if(!s||s.status==="cancelada")return "";
  const p=clubPlan(s.planId);
  return `<p><span class="pill" style="background:rgba(201,162,39,.18);font-size:14px;padding:6px 12px">☕ ${t("clubSubscriber")} — ${esc(p?p.name:"")} ${s.status==="pausada"?"· "+t("clubPaused"):"· "+t("clubActive")}</span></p>`;
}
function subscribeClub(planId){
  const plan=clubPlan(planId);if(!plan)return;
  const coffeeSel=document.getElementById("clubCoffee");
  const qtySel=document.getElementById("clubQty");
  const coffeeId=coffeeSel?coffeeSel.value:"c1";
  const qty=qtySel?Math.max(1,Math.min(3,parseInt(qtySel.value)||1)):1;
  const today=new Date().toISOString().slice(0,10);
  state.subscription={planId,coffeeId,qty,start:today,status:"ativa"};
  save(LS.subscription,state.subscription);
  pushDynNotif({id:"n-club-"+Date.now(),icon:"☕",type:"club",title:t("notifClubWelcome"),text:t("clubSubscribeOk")+" "+plan.name+" — "+coffee(coffeeId).name+".",view:"clube",time:"agora"});
  toast(t("clubSubscribeOk"));render();
}
function changeClubPlan(planId){
  if(!state.subscription)return;
  state.subscription.planId=planId;save(LS.subscription,state.subscription);toast(t("clubChangePlan")+" — "+clubPlan(planId).name);render();
}
function pauseClub(){if(!state.subscription)return;state.subscription.status="pausada";save(LS.subscription,state.subscription);toast(t("clubPausedOk"));render()}
function resumeClub(){if(!state.subscription)return;state.subscription.status="ativa";save(LS.subscription,state.subscription);toast(t("clubResumedOk"));render()}
function cancelClub(){if(!state.subscription)return;state.subscription.status="cancelada";save(LS.subscription,state.subscription);toast(t("clubCancelledOk"));render()}
function clubManageHTML(){
  const s=state.subscription;if(!s)return "";
  const p=clubPlan(s.planId);const c=coffee(s.coffeeId);
  const statusBadge=s.status==="ativa"?`<span class="badge ok">✓ ${t("clubActive")}</span>`:s.status==="pausada"?`<span class="badge warn">⏸ ${t("clubPaused")}</span>`:`<span class="badge bad">✕ ${t("clubCancelled")}</span>`;
  return `<div class="box" style="border-color:var(--gold)"><h3>☕ ${t("clubManage")}</h3>
  <dl class="kv"><dt>${t("clubPlan")}</dt><dd><b style="color:var(--gold2)">${esc(p?p.name:"")}</b> — ${p?BRL(p.price):""}${t("clubPerMonth")}</dd>
  <dt>${t("clubCoffee")}</dt><dd>${c?esc(c.name):"—"} · ${s.qty} pacote(s) de 250 g</dd>
  <dt>${t("clubSince")}</dt><dd>${new Date(s.start+"T12:00:00").toLocaleDateString("pt-BR")}</dd>
  <dt>${t("clubNextDelivery")}</dt><dd>${s.status==="cancelada"?"—":clubNextDelivery(s)}</dd>
  <dt>${t("status")}</dt><dd>${statusBadge}</dd></dl>
  ${s.status==="pausada"?`<p class="note">${t("clubPausedNote")}</p>`:""}
  ${s.status==="cancelada"?`<p class="note">${t("clubCancelledNote")}</p>`:""}
  <div class="row">
  ${s.status==="ativa"?`<button class="btn ghost" onclick="pauseClub()">⏸ ${t("clubPause")}</button>`:""}
  ${s.status==="pausada"?`<button class="btn" onclick="resumeClub()">▶ ${t("clubResume")}</button>`:""}
  ${s.status!=="cancelada"?`<button class="btn danger" onclick="cancelClub()">✕ ${t("clubCancel")}</button>`:""}
  </div>
  ${s.status!=="cancelada"?`<h4>${t("clubChangePlan")}</h4><div class="row">${CLUB_PLANS.map(pl=>`<button class="btn ${pl.id===s.planId?"":"ghost"} small" onclick="changeClubPlan('${pl.id}')">${esc(pl.name)} — ${BRL(pl.price)}${t("clubPerMonth")}</button>`).join("")}</div>`:""}
  </div>`;
}
function clubPromoHTML(){
  return `<div class="box" style="border-color:var(--gold)"><h3>☕ ${t("club")}</h3><p>${t("clubDesc")}</p><p class="tagline">A partir de ${BRL(79)}${t("clubPerMonth")} · ${t("clubFreeShipping")}</p><button class="btn" onclick="go('clube')">${t("club")} →</button></div>`;
}
function vClub(){
  const s=state.subscription;
  const coffeeOpts=COFFEES.map(c=>`<option value="${c.id}">${esc(c.name)} — ${BRL(c.price)}/kg</option>`).join("");
  return `<section class="view active"><button class="btn ghost small" onclick="go('inicio')">${t("back")}</button>
  <h2 class="sec" style="margin-top:12px">☕ ${t("club")}</h2>
  <p class="lead">${t("clubDesc")}</p>
  ${s&&s.status!=="cancelada"?clubManageHTML():""}
  ${s&&s.status==="cancelada"?clubManageHTML():""}
  <div class="box"><h3>🎁 ${t("clubHow")}</h3><p>${t("clubHowTxt")}</p></div>
  <h2 class="sec">${t("clubPlans")}</h2>
  <div class="box"><h3>${t("clubChooseCoffee")}</h3>
  <div class="row"><select id="clubCoffee" style="flex:2;min-width:200px">${coffeeOpts}</select>
  <select id="clubQty" style="flex:1;min-width:150px"><option value="1">1 × 250 g</option><option value="2">2 × 250 g</option><option value="3">3 × 250 g</option></select></div>
  <p class="tagline">${t("clubQty")} — o café escolhido vale para todos os planos; a quantidade é de pacotes por mês.</p></div>
  <div class="grid">${CLUB_PLANS.map(pl=>`<article class="card"><div class="pad">
  <h3>${esc(pl.name)}</h3>
  <p class="price" style="font-size:26px">${BRL(pl.price)} <small>${t("clubPerMonth")}</small></p>
  <p class="tagline">${pl.coffees} ${t("clubPerMonthCoffees")} · ${pl.grams} g/mês · ${t("clubFreeShipping")}</p>
  <ul style="margin:10px 0 10px 18px">${pl.benefits.map(b=>`<li>${esc(b)}</li>`).join("")}</ul>
  <button class="btn" onclick="subscribeClub('${pl.id}')">${s&&s.status!=="cancelada"&&s.planId===pl.id?"✓ "+t("clubActive"):t("subscribe")+" — "+esc(pl.name)}</button>
  </div></article>`).join("")}</div>
  <p class="tagline">Simulação — sem pagamento real. A assinatura fica salva neste navegador e pode ser pausada, retomada ou cancelada a qualquer momento.</p></section>`;
}
/* ================= ESTADO / PERSISTÊNCIA ================= */
const LS = {cart:"cfb_cart",fav:"cfb_fav",orders:"cfb_orders",lang:"cfb_lang",profile:"cfb_profile",photos:"cfb_photos",courses:"cfb_courses",quotes:"cfb_quotes",msgs:"cfb_msgs",listings:"cfb_listings",adminLog:"cfb_adminlog",compare:"cfb_compare",bids:"cfb_bids",blocked:"cfb_blocked",stock:"cfb_stock",extra:"cfb_extra",users:"cfb_users",mod:"cfb_mod",session:"cfb_session",notif:"cfb_notif",reviews:"cfb_reviews",priceAlerts:"cfb_pricealerts",dynNotif:"cfb_dynnotif",subscription:"cfb_subscription",tour:"cfb_tour"};
function load(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}}
function save(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
let state = {
  view:"inicio", lang:load(LS.lang,"pt"), profile:load(LS.profile,null),
  session:load(LS.session,null),
  cart:load(LS.cart,[]), fav:load(LS.fav,[]), orders:load(LS.orders,[]),
  photos:load(LS.photos,[]), courses:load(LS.courses,{}), quotes:load(LS.quotes,[]),
  msgs:load(LS.msgs,[]), listings:load(LS.listings,null), adminLog:load(LS.adminLog,[]),
  compare:load(LS.compare,[]), blocked:load(LS.blocked,[]),
  extra:load(LS.extra,[]), users:load(LS.users,null), mod:load(LS.mod,[]),
  reviews:load(LS.reviews,null), priceAlerts:load(LS.priceAlerts,[]), dynNotif:load(LS.dynNotif,[]),
  subscription:load(LS.subscription,null),
  shipRegion:"Sudeste", payMethod:"pix", reviewRating:5, lastReceipt:null,
  filters:{state:"",process:"",variety:"",q:""},
  coffeeId:null, producerId:null, orderId:null, partnerType:"all"
};
if(!state.listings){ state.listings=[
 {id:"l1",name:"Bourbon Amarelo da Bela Vista",status:"publicado",date:"02 dez 2026",variety:"Bourbon Amarelo",process:"Honey",price:145,lot:"Lote 07 — Microlote",harvest:"2025/26"},
 {id:"l2",name:"Geisha do Caparaó — microlote",status:"aguardando análise",date:"06 dez 2026",variety:"Geisha",process:"Lavado",price:280,lot:"Lote 03 — Geisha",harvest:"2025/26"},
 {id:"l3",name:"Catuaí 144 — fermentação 48h",status:"rascunho",date:"07 dez 2026",variety:"Catuaí 144",process:"Fermentação",price:125,lot:"Lote 21",harvest:"2025/26"},
 {id:"l4",name:"Arara da Conquista — honey",status:"requer correção",date:"05 dez 2026",variety:"Arara",process:"Honey",price:110,lot:"Lote 18",harvest:"2025/26",reason:"Faltou a declaração de origem do lote."}
]; save(LS.listings,state.listings); }
if(!state.users){state.users=USERS_DEFAULT;save(LS.users,state.users)}
/* Avaliações mockadas (target: "coffee" ou "producer") — novas avaliações do usuário entram aqui */
const REVIEWS_SEED=[
 {target:"coffee",id:"c1",name:"Ana Souza",rating:5,text:"Café encorpado, chocolate ao leite bem presente. Chegou rápido e bem embalado.",date:"28 nov 2026"},
 {target:"coffee",id:"c1",name:"Rafael Torres",rating:4,text:"Ótimo custo-benefício para o dia a dia. Torra média perfeita para espresso.",date:"02 dez 2026"},
 {target:"coffee",id:"c1",name:"Lúcia Mendes",rating:5,text:"Doce, com final de rapadura. Um dos melhores Cerrados que já provei.",date:"05 dez 2026"},
 {target:"coffee",id:"c2",name:"Juliana Paiva",rating:5,text:"O honey deixa o café com doçura de mel e damasco. Virou meu favorito.",date:"30 nov 2026"},
 {target:"coffee",id:"c2",name:"Pedro Henrique",rating:4,text:"Acidez cítrica brilhante, muito elegante. Vale cada centavo.",date:"03 dez 2026"},
 {target:"coffee",id:"c3",name:"Fernanda Lima",rating:4,text:"Lavado limpo, lembra chá preto com limão. Ótimo para coado.",date:"01 dez 2026"},
 {target:"coffee",id:"c3",name:"Bruno Alves",rating:5,text:"Altitude faz diferença: café delicado e muito aromático.",date:"04 dez 2026"},
 {target:"coffee",id:"c4",name:"Camila Rocha",rating:4,text:"Clássico da Mogiana, cacau e castanha. Bom para o café da manhã.",date:"29 nov 2026"},
 {target:"coffee",id:"c4",name:"Diego Santos",rating:5,text:"Corpo denso, perfeito na prensa francesa.",date:"06 dez 2026"},
 {target:"coffee",id:"c5",name:"Ana Souza",rating:5,text:"Geisha espetacular: jasmim e bergamota, corpo sedoso. Experiência única.",date:"02 dez 2026"},
 {target:"coffee",id:"c5",name:"Thiago Nogueira",rating:5,text:"Lote limitado que justifica o preço. O melhor café da plataforma.",date:"05 dez 2026"},
 {target:"coffee",id:"c5",name:"Patrícia Gomes",rating:4,text:"Floral e delicado. Pêssego bem presente na xícara.",date:"06 dez 2026"},
 {target:"coffee",id:"c6",name:"Rafael Torres",rating:5,text:"Fermentação anaeróbica com notas de vinho tinto. Surpreendente.",date:"01 dez 2026"},
 {target:"coffee",id:"c6",name:"Juliana Paiva",rating:4,text:"Frutas vermelhas e chocolate 70%. Diferente de tudo que já provei.",date:"04 dez 2026"},
 {target:"coffee",id:"c7",name:"Bruno Alves",rating:4,text:"Robusta amazônico com corpo denso e cacau. Ótimo para blends.",date:"30 nov 2026"},
 {target:"coffee",id:"c7",name:"Fernanda Lima",rating:4,text:"Especiarias e rapadura, final longo. Bom custo-benefício.",date:"03 dez 2026"},
 {target:"coffee",id:"c8",name:"Camila Rocha",rating:5,text:"Caramelo e maçã vermelha, muito equilibrado.",date:"02 dez 2026"},
 {target:"coffee",id:"c8",name:"Diego Santos",rating:4,text:"Honey bem feito, doce na medida.",date:"05 dez 2026"},
 {target:"coffee",id:"c9",name:"Lúcia Mendes",rating:5,text:"Avelã e caramelo, acidez málica elegante. Reserva de verdade.",date:"01 dez 2026"},
 {target:"coffee",id:"c9",name:"Pedro Henrique",rating:4,text:"Ótimo para espresso, crema dourada e persistente.",date:"04 dez 2026"},
 {target:"coffee",id:"c10",name:"Ana Souza",rating:5,text:"Morango e chocolate ao leite — parece sobremesa.",date:"03 dez 2026"},
 {target:"coffee",id:"c10",name:"Thiago Nogueira",rating:4,text:"Doce e frutado, muito bom no coado.",date:"06 dez 2026"},
 {target:"coffee",id:"c11",name:"Patrícia Gomes",rating:4,text:"Cacau e banana-passa, café aconchegante.",date:"29 nov 2026"},
 {target:"coffee",id:"c11",name:"Carlos Mendes",rating:4,text:"Bom corpo, final de rapadura. Recomendo.",date:"05 dez 2026"},
 {target:"coffee",id:"c12",name:"Juliana Paiva",rating:5,text:"Fermentação 48h com frutas tropicais. Complexo e doce.",date:"02 dez 2026"},
 {target:"coffee",id:"c12",name:"Rafael Torres",rating:4,text:"Mel e chocolate, torra média-clara realça tudo.",date:"06 dez 2026"},
 {target:"producer",id:"p1",name:"Ana Souza",rating:5,text:"Fazenda Santa Rosa: lotes consistentes e envio caprichoso. Confiança total.",date:"28 nov 2026"},
 {target:"producer",id:"p1",name:"Carlos Mendes",rating:5,text:"Terceira geração fazendo café com seriedade. Recomendo.",date:"03 dez 2026"},
 {target:"producer",id:"p2",name:"Lúcia Mendes",rating:5,text:"Microlotes impecáveis, a Mariana cuida de cada detalhe.",date:"01 dez 2026"},
 {target:"producer",id:"p2",name:"Pedro Henrique",rating:4,text:"Bourbon Amarelo de altíssima qualidade.",date:"05 dez 2026"},
 {target:"producer",id:"p3",name:"Fernanda Lima",rating:5,text:"Cafés de altitude com colheita manual — dá para sentir o cuidado.",date:"02 dez 2026"},
 {target:"producer",id:"p4",name:"Bruno Alves",rating:4,text:"Rastreabilidade por talhão, café sempre no mesmo padrão.",date:"04 dez 2026"},
 {target:"producer",id:"p5",name:"Ana Souza",rating:5,text:"Geisha do Caparaó é outro nível. Produtor sério e atencioso.",date:"05 dez 2026"},
 {target:"producer",id:"p6",name:"Diego Santos",rating:4,text:"Honey process e fermentação anaeróbica muito bem executados.",date:"30 nov 2026"},
 {target:"producer",id:"p7",name:"Camila Rocha",rating:4,text:"Robusta amazônico de qualidade, agrofloresta faz diferença.",date:"03 dez 2026"},
 {target:"producer",id:"p8",name:"Thiago Nogueira",rating:5,text:"Arara e Catiguá excelentes, colheita seletiva de verdade.",date:"06 dez 2026"}
];
if(!state.reviews){state.reviews=REVIEWS_SEED.slice();save(LS.reviews,state.reviews)}
/* Sessão ativa: perfil e landing no dashboard do perfil */
if(state.session){state.profile=state.session.profile;save(LS.profile,state.profile);state.view="conta"}
/* Cafés publicados pela administração entram no marketplace e persistem */
state.extra.forEach(c=>{if(!COFFEES.find(x=>x.id===c.id))COFFEES.push(c)});
/* Estoque persistido: compras movem unidades de disponível para reservado */
const _stock=load(LS.stock,{});
Object.keys(_stock).forEach(id=>{const c=coffee(id);if(c&&_stock[id]){c.stock.avail=_stock[id].avail;c.stock.reserved=_stock[id].reserved}});
function saveStock(){const m={};COFFEES.forEach(c=>{m[c.id]={avail:c.stock.avail,reserved:c.stock.reserved}});save(LS.stock,m)}
function t(k){const d=I18N[state.lang]||I18N.pt;return d[k]||I18N.pt[k]||k}
function BRL(v){return "R$ "+v.toFixed(2).replace(".",",")}
function US(v){return "US$ "+(v/USD).toFixed(2)}
function prod(id){return PRODUCERS.find(p=>p.id===id)}
function coffee(id){return COFFEES.find(c=>c.id===id)}
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;")}
function imgTag(src,alt){return `<img src="${src}" alt="${esc(alt||"")}" loading="lazy" onerror="this.onerror=null;this.style.display='none';this.parentElement&&this.parentElement.classList.add('noimg')">`}
function toast(msg){const el=document.getElementById("toast");el.textContent=msg;el.style.display="block";clearTimeout(el._t);el._t=setTimeout(()=>el.style.display="none",2600)}
function sealPill(seal){const cls=seal==="verificado"?"verified":seal==="documentado"?"documented":"declared";return `<span class="pill ${cls}">${seal==="verificado"?"✓ "+t("verified"):seal==="documentado"?"◈ "+t("documented"):"○ "+t("declared")}</span>`}
function sealNote(seal){return seal==="verificado"?"Selo verificado: informações conferidas pela plataforma (demonstração).":seal==="documentado"?"Documentado: produtor enviou documentos; aguardando verificação completa.":"Declarado: informação declarada pelo produtor, sem comprovação anexada. Uma declaração nunca vira certificação."}
function setLang(l){state.lang=l;save(LS.lang,l);document.getElementById("langSel").value=l;applyI18n();render()}
function applyI18n(){document.querySelectorAll("[data-i18n]").forEach(el=>{const k=el.getAttribute("data-i18n");if(I18N[state.lang]&&I18N[state.lang][k])el.textContent=I18N[state.lang][k]});document.documentElement.lang=state.lang;const pl=PROFILES.find(p=>p.id===state.profile);const plName=pl?(pl[state.lang]||pl.pt):"";document.getElementById("profileLabel").textContent=state.session&&state.session.name?(state.session.name+" · "+plName):(pl?plName:t("chooseProfile"));updateNotifBadge()}

/* ================= NAVEGAÇÃO ================= */
const TABS = [
 {id:"inicio",icon:"🏠"},{id:"marketplace",icon:"☕"},{id:"clube",icon:"🎁"},{id:"leilao",icon:"🔨"},{id:"produtores",icon:"🌱"},
 {id:"painel",icon:"📋"},{id:"b2b",icon:"🏢"},{id:"admin",icon:"⚙️"},{id:"comunidade",icon:"💬"},
 {id:"educacao",icon:"🎓"},{id:"parceiros",icon:"🤝"},{id:"conta",icon:"👤"},{id:"institucional",icon:"ℹ️"},
 {id:"galeria",icon:"🖼️"}
];
function tabLabel(id){const map={inicio:"home",marketplace:"market",clube:"club",leilao:"auction",produtores:"producers",painel:"panel",b2b:"b2b",admin:"admin",comunidade:"community",educacao:"education",parceiros:"partners",conta:"account",institucional:"about",galeria:"gallery",telas:"screens"};return t(map[id]||id)}
function buildNav(){
  document.getElementById("topNav").innerHTML=TABS.map(x=>`<button data-tab="${x.id}" onclick="go('${x.id}')" class="${state.view===x.id?'active':''}">${x.icon} ${tabLabel(x.id)}</button>`).join("")+`<button onclick="go('carrinho')" class="${state.view==='carrinho'?'active':''}">🛒 ${t("cart")}</button>`;
  const BTABS=["inicio","marketplace","produtores","comunidade","conta"];
  document.getElementById("bottomNav").innerHTML=BTABS.map(id=>{const x=TABS.find(t=>t.id===id);return `<button data-tab="${id}" onclick="go('${id}')" class="${state.view===id?'active':''}"><span class="ic">${x.icon}</span>${tabLabel(id)}</button>`}).join("");
  document.getElementById("cartCount").textContent=state.cart.reduce((a,i)=>a+i.qty,0);
}
function go(view,arg){
  if(view==="cafe"){state.coffeeId=arg}
  if(view==="produtor"){state.producerId=arg}
  if(view==="pedido"){state.orderId=arg||(state.orders.length?state.orders[0].id:null)}
  state.view=view;window.scrollTo({top:0});render();
}
function render(){
  if(!state.session){document.body.classList.add("logged-out");renderLogin();return}
  document.body.classList.remove("logged-out");
  buildNav();applyI18n();const app=document.getElementById("app");
  const V={inicio:vInicio,marketplace:vMarket,cafe:vCoffee,carrinho:vCart,checkout:vCheckout,comprovante:vReceipt,leilao:vAuction,produtores:vProducers,produtor:vProducer,painel:vPanel,b2b:vB2B,admin:vAdmin,comunidade:vCommunity,educacao:vEdu,parceiros:vPartners,conta:vAccount,institucional:vAbout,galeria:vGallery,telas:vScreens,pedido:vOrder,clube:vClub,notificacoes:vNotifs};
  app.innerHTML=(V[state.view]||vInicio)();
  if(state.view==="cafe")drawPassportQR();
  if(state.view==="checkout"&&(state.payMethod||"pix")==="pix")drawPixQR();
  if(state.view==="leilao")startAuction();
  if(state.view==="marketplace")drawMap();
}
/* ================= HELPERS DE AÇÃO ================= */
function addCart(id,qty){qty=qty||1;const it=state.cart.find(i=>i.id===id);if(it)it.qty+=qty;else state.cart.push({id,qty});save(LS.cart,state.cart);buildNav();toast(t("added"))}
function addCartQty(id){const el=document.getElementById("coffeeQty");const q=el?Math.max(1,Math.min(coffee(id).stock.avail,parseInt(el.value)||1)):1;addCart(id,q)}
function toggleFav(id){const i=state.fav.indexOf(id);if(i>=0){state.fav.splice(i,1);toast(t("removed"))}else{state.fav.push(id);toast("♥ "+t("favorited"))}save(LS.fav,state.fav);render()}
function isFav(id){return state.fav.includes(id)}
function sendQuote(id){const c=coffee(id);state.quotes.push({coffee:c.name,coffeeId:c.id,producer:prod(c.producer).farm,producerId:c.producer,date:new Date().toLocaleDateString("pt-BR"),status:"enviada"});save(LS.quotes,state.quotes);pushDynNotif({id:"n-quote-"+id+"-"+Date.now(),icon:"📄",type:"quote",title:t("notifQuoteReceived"),text:"Nova cotação recebida: "+c.name+" — "+prod(c.producer).farm+".",view:"painel",time:"agora"});toast(t("quoteSent"))}
function sendSample(id){toast(t("sampleSent"))}
function maskContacts(s){return String(s).replace(/[\w.+-]+@[\w-]+\.[\w.]+/g,"[contato bloqueado]").replace(/https?:\/\/\S+|www\.\S+/gi,"[link bloqueado]").replace(/\(?\d{2}\)?\s?\d{4,5}[- ]?\d{4}/g,"[telefone bloqueado]")}
function hasContact(s){return /[\w.+-]+@[\w-]+\.[\w.]+|https?:\/\/|www\.|\d{4,5}[- ]?\d{4}/.test(s)}
function sendMsg(id){const c=coffee(id);const m=prompt(t("message")+" — "+c.name+"\n\n"+(state.lang==="pt"?"Escreva sua mensagem ao produtor:":"Write your message to the producer:"));if(m){const clean=hasContact(m)?maskContacts(m):m;if(clean!==m)toast(t("contactRemoved"));state.msgs.push({to:prod(c.producer).farm,coffee:c.name,text:clean,date:new Date().toLocaleDateString("pt-BR")});save(LS.msgs,state.msgs);toast(t("msgSent"))}}
function isBlocked(farm){return (state.blocked||[]).includes(farm)}
function toggleBlock(farm){if(!state.blocked)state.blocked=[];const i=state.blocked.indexOf(farm);if(i>=0){state.blocked.splice(i,1);toast(t("unblockContact")+" — "+farm)}else{state.blocked.push(farm);toast("🚫 "+t("contactBlocked")+" — "+farm)}save(LS.blocked,state.blocked);render()}
function vMsgs(){
  const warn=`<p class="note">🔒 ${t("chatWarn")}</p>`;
  if(!state.msgs.length)return warn+`<p class="tagline">Nenhuma mensagem enviada ainda.</p>`;
  const byTo={};state.msgs.forEach(m=>{(byTo[m.to]=byTo[m.to]||[]).push(m)});
  return warn+Object.keys(byTo).map(farm=>{const blocked=isBlocked(farm);
    const body=blocked?`<p class="tagline">🚫 ${t("blockedHidden")}</p>`:byTo[farm].map(m=>`<p><b>${esc(m.coffee)}</b><br><span class="tagline">${esc(maskContacts(m.text))} · ${esc(m.date)}</span></p>`).join("");
    return `<div style="border-top:1px solid #262626;padding:10px 0"><div class="row" style="justify-content:space-between"><b>${esc(farm)}</b>${blocked?`<span class="badge bad">${t("contactBlocked")}</span>`:""}<button class="btn ${blocked?"":"danger"} small" onclick="toggleBlock('${esc(farm)}')">${blocked?t("unblockContact"):"🚫 "+t("blockContact")}</button></div>${body}</div>`}).join("");
}
function toggleCompare(id){const i=state.compare.indexOf(id);if(i>=0)state.compare.splice(i,1);else{if(state.compare.length>=3){toast(t("selectToCompare"));return}state.compare.push(id)}save(LS.compare,state.compare);render()}
/* ================= AVALIAÇÕES E COMENTÁRIOS ================= */
function reviewsFor(target,id){return (state.reviews||[]).filter(r=>r.target===target&&r.id===id)}
function avgRating(target,id){const l=reviewsFor(target,id);if(!l.length)return {avg:0,n:0};const s=l.reduce((a,r)=>a+r.rating,0);return {avg:s/l.length,n:l.length}}
function starsHTML(avg){let h="";for(let i=1;i<=5;i++){h+=i<=Math.round(avg)?"★":"☆"}return `<span class="stars" aria-label="Nota ${avg.toFixed(1)} de 5">${h}</span>`}
function setReviewRating(n){state.reviewRating=n;document.querySelectorAll(".rate-star").forEach((b,i)=>{b.classList.toggle("on",i<n);b.textContent=i<n?"★":"☆"})}
function submitReview(target,id){
  const nameEl=document.getElementById("reviewName"),txtEl=document.getElementById("reviewText");
  const name=nameEl&&nameEl.value.trim()?nameEl.value.trim():(state.session?state.session.name:"Visitante");
  const text=txtEl?txtEl.value.trim():"";
  if(!text){toast(t("required"));if(txtEl)txtEl.focus();return}
  state.reviews.push({target,id,name,rating:state.reviewRating||5,text,date:new Date().toLocaleDateString("pt-BR")});
  save(LS.reviews,state.reviews);state.reviewRating=5;toast(t("reviewSaved"));render();
}
function reviewSection(target,id){
  const list=reviewsFor(target,id);const a=avgRating(target,id);
  const rating=state.reviewRating||5;
  return `<div class="box"><h3>⭐ ${t("reviews")}${a.n?` — ${a.avg.toFixed(1).replace(".",",")} ${starsHTML(a.avg)} <small class="tagline">(${a.n} ${t("basedOn")})</small>`:""}</h3>
  ${list.length?list.map(r=>`<div style="border-top:1px solid #262626;padding:10px 0"><b>${esc(r.name)}</b> ${starsHTML(r.rating)} <span class="tagline">· ${esc(r.date)}</span><br>${esc(r.text)}</div>`).join(""):`<p class="tagline">${t("noReviews")}</p>`}
  <h4 style="margin-top:12px">${t("writeReview")}</h4>
  <label class="login-label">${t("yourRating")}</label>
  <div class="row rate-row">${[1,2,3,4,5].map(n=>`<button type="button" class="rate-star ${n<=rating?"on":""}" onclick="setReviewRating(${n})" aria-label="${n} estrelas">${n<=rating?"★":"☆"}</button>`).join("")}</div>
  <label class="login-label">${t("yourName")}</label>
  <input id="reviewName" value="${esc(state.session?state.session.name:"")}" placeholder="${t("yourName")}">
  <label class="login-label">${t("yourComment")}</label>
  <textarea id="reviewText" rows="3" placeholder="${t("reviewTextPh")}"></textarea>
  <button class="btn" onclick="submitReview('${target}','${id}')">${t("sendReview")}</button></div>`;
}
/* ================= ALERTA DE PREÇO NOS FAVORITOS ================= */
function hasPriceAlert(id){return (state.priceAlerts||[]).some(a=>a.coffeeId===id)}
function togglePriceAlert(id){
  const c=coffee(id);if(!c)return;
  const i=state.priceAlerts.findIndex(a=>a.coffeeId===id);
  if(i>=0){state.priceAlerts.splice(i,1);toast(t("alertRemoved"))}
  else{state.priceAlerts.push({coffeeId:id,price:c.price,date:new Date().toLocaleDateString("pt-BR"),triggered:false});toast(t("alertCreated"))}
  save(LS.priceAlerts,state.priceAlerts);render();
}
function removePriceAlert(id){state.priceAlerts=state.priceAlerts.filter(a=>a.coffeeId!==id);save(LS.priceAlerts,state.priceAlerts);toast(t("alertRemoved"));render()}
function pushDynNotif(n){state.dynNotif.unshift(n);state.dynNotif=state.dynNotif.slice(0,10);save(LS.dynNotif,state.dynNotif);updateNotifBadge()}
function simulatePriceDrop(id){
  const c=coffee(id);if(!c)return;
  const old=c.price;
  const nw=Math.max(10,Math.round(old*0.9));
  c.price=nw;
  const a=state.priceAlerts.find(x=>x.coffeeId===id);
  if(a){a.triggered=true;a.oldPrice=old;a.newPrice=nw;save(LS.priceAlerts,state.priceAlerts)}
  pushDynNotif({id:"n-price-"+id+"-"+Date.now(),icon:"🔔",type:"price",title:t("priceDropped"),text:t("priceDropped")+" "+c.name+" "+t("priceDropTxt")+" "+BRL(old)+" — "+t("priceNow")+" "+BRL(nw)+".",view:"cafe",arg:id,time:"agora"});
  toast("🔔 "+t("priceDropped")+" "+c.name+" — "+BRL(nw));
  render();
}
function priceAlertsHTML(){
  const list=state.priceAlerts||[];
  return `<div class="box"><h3>🔔 ${t("priceAlerts")}</h3>${list.length?list.map(a=>{const c=coffee(a.coffeeId);if(!c)return "";return `<p><a href="javascript:go('cafe','${c.id}')">${esc(c.name)}</a> — ${t("alertFor")} ${BRL(a.price)} · ${t("alertedOn")} ${esc(a.date)} ${a.triggered?`<span class="badge ok">✓ ${t("priceDropped")} ${BRL(a.newPrice)}</span>`:""}<br><span class="tagline">${t("priceNowIs")}: ${BRL(c.price)}/kg</span><br><button class="btn ghost small" onclick="simulatePriceDrop('${c.id}')">📉 ${t("simulateDrop")}</button> <button class="btn danger small" onclick="removePriceAlert('${c.id}')">✕ ${t("removeAlert")}</button></p>`}).join(""):`<p class="tagline">${t("noAlerts")}</p>`}</div>`;
}
function coffeeCard(c){
  const rt=avgRating("coffee",c.id);
  return `<article class="card">${imgTag(c.img,c.name)}<div class="pad">
  <h3><a href="javascript:go('cafe','${c.id}')">${esc(c.name)}</a></h3>
  <p class="meta">${esc(prod(c.producer).farm)} · ${esc(c.region)} (${c.state})</p>
  <p>${sealPill(c.seal)}<span class="pill">⭐ ${c.score}</span>${rt.n?`<span class="pill">★ ${rt.avg.toFixed(1).replace(".",",")} (${rt.n})</span>`:""}<span class="pill">${esc(c.process)}</span><span class="pill">${esc(c.variety)}</span></p>
  <p class="price">${BRL(c.price)} <small>${t("perKg")} · ${US(c.price)}</small></p>
  <p class="tagline">${t("available")}: ${c.stock.avail} kg · ${t("reserved")}: ${c.stock.reserved} kg</p>
  <div class="row"><button class="btn small" onclick="go('cafe','${c.id}')">${t("view")}</button>
  <button class="btn ghost small" onclick="addCart('${c.id}')">${t("addCart")}</button>
  <button class="btn ghost small" onclick="toggleFav('${c.id}')">${isFav(c.id)?"♥ "+t("favorited"):"♡ "+t("favorite")}</button>
  ${isFav(c.id)?`<button class="btn ghost small" onclick="togglePriceAlert('${c.id}')" title="${t("priceAlert")}">${hasPriceAlert(c.id)?"🔔 "+t("priceAlertOn"):"🔔 "+t("priceAlert")}</button>`:""}</div>
  </div></article>`;
}
/* ================= 1. INÍCIO ================= */
function vInicio(){
  const feat=[COFFEES[4],COFFEES[1],COFFEES[5]];
  const posts=visiblePosts().slice(0,2);
  return `<section class="view active">
  <div class="hero">${imgTag(IMG.beans,"Café especial brasileiro")}
    <div class="ov"><div class="top-eyebrow" style="padding:0 0 6px">Documento de escopo &nbsp;|&nbsp; Protótipo funcional</div>
    <div class="wordmark">Coffee Free<span>Brazilian</span></div>
    <p class="slogan">“Conectando quem produz a quem aprecia.”</p>
    <p style="color:var(--silver);max-width:560px;margin-top:10px">${esc(t("subtitle"))} — ${COFFEES.length} cafés, ${PRODUCERS.length} produtores e 10 estados em um só lugar.</p>
    <div class="cta"><button class="btn" onclick="go('marketplace')">${t("explore")} →</button>
    <button class="btn ghost" onclick="go('leilao')">🔨 ${t("auction")} — ${t("live")}</button></div></div></div>
  <h2 class="sec">${t("mvpTitle")}</h2><p class="lead">${t("mvpTxt")}</p>
  <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(200px,1fr))">
  ${[["marketplace","mvp1t","mvp1d","☕"],["cafe","mvp2t","mvp2d","🛂"],["painel","mvp3t","mvp3d","➕"],["carrinho","mvp4t","mvp4d","📦"],["pedido","mvp5t","mvp5d","💬"]].map(s=>`<article class="card"><div class="pad"><h3>${s[3]} ${t(s[1])}</h3><p class="tagline">${t(s[2])}</p><button class="btn small" onclick="go('${s[0]}')">${t("open")} →</button></div></article>`).join("")}</div>
  <h2 class="sec">${t("highlights")}</h2><p class="lead">${t("welcome")}</p>
  <div class="grid">${feat.map(coffeeCard).join("")}</div>
  ${clubPromoHTML()}
  <h2 class="sec">${t("regions")}</h2><p class="lead">Do Cerrado Mineiro às Matas de Rondônia — nenhuma região fica invisível por ser pequena.</p>
  <div class="region-grid">${REGIONS.map(r=>`<button class="region" onclick="state.filters.state='${r.state}';go('marketplace')"><b>${esc(r.name)}</b><small>${r.state} · ${r.n} ${r.n>1?"cafés":"café"}</small></button>`).join("")}</div>
  <h2 class="sec">${t("featuredContent")}</h2>
  <div class="grid">${posts.map(p=>`<article class="card">${imgTag(p.img,p.author)}<div class="pad"><p class="meta">${esc(p.author)} · ${esc(p.time)}</p><p>${esc(p.text)}</p><p class="tagline">♥ ${p.likes}</p></div></article>`).join("")}
  <article class="card">${imgTag(IMG.cupping,"Curso de cupping")}<div class="pad"><h3>Cupping e avaliação sensorial</h3><p class="meta">${t("education")} · 4 ${t("lessons")} · R$ 149,00</p><p>Aprenda a avaliar cafés como um provador profissional.</p><button class="btn small" onclick="go('educacao')">${t("enroll")}</button></div></article></div>
  </section>`;
}
/* ================= 2. MARKETPLACE + MAPA ================= */
function mapSVG(){
  // Mapa esquemático (posições aproximadas, não geográficas exatas)
  const S={AM:{x:60,y:60,w:150,h:90},RO:{x:110,y:170,w:80,h:60},MT:{x:210,y:150,w:130,h:90},GO:{x:270,y:250,w:90,h:70},BA:{x:390,y:170,w:110,h:120},MG:{x:330,y:290,w:110,h:90},ES:{x:450,y:300,w:55,h:70},RJ:{x:400,y:380,w:60,h:40},SP:{x:300,y:390,w:100,h:60},PR:{x:300,y:460,w:100,h:55}};
  return `<svg class="map-svg" viewBox="0 0 560 540" role="img" aria-label="Mapa esquemático do Brasil — 10 estados produtores">
  ${STATES.map(st=>{const b=S[st];return `<g class="st" data-state="${st}" onclick="filterState('${st}')"><rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" rx="10"/><text x="${b.x+b.w/2}" y="${b.y+b.h/2+5}" text-anchor="middle">${st}</text></g>`}).join("")}
  <text x="280" y="525" text-anchor="middle" style="fill:#777;font-size:12px">Mapa esquemático — posições aproximadas</text></svg>`;
}
function drawMap(){document.querySelectorAll(".map-svg .st").forEach(g=>{if(g.dataset.state===state.filters.state)g.classList.add("sel")})}
function filterState(st){state.filters.state=state.filters.state===st?"":st;render()}
function vMarket(){
  const f=state.filters;
  const procs=[...new Set(COFFEES.map(c=>c.process))], vars=[...new Set(COFFEES.map(c=>c.variety))];
  let list=COFFEES.filter(c=>(!f.state||c.state===f.state)&&(!f.process||c.process===f.process)&&(!f.variety||c.variety===f.variety)&&(!f.q||(c.name+" "+c.region+" "+c.variety+" "+prod(c.producer).farm).toLowerCase().includes(f.q.toLowerCase())));
  return `<section class="view active">
  <h2 class="sec">${t("market")}</h2><p class="lead">Descubra cafés por origem. Toque em um estado no mapa para filtrar.</p>
  ${clubPromoHTML()}
  <div class="map-wrap">${mapSVG()}
  <div style="flex:1"><div class="box"><h3>🔎 ${t("search")}</h3>
  <div class="filters"><input id="mq" type="search" placeholder="${t("search")}" value="${esc(f.q)}" oninput="state.filters.q=this.value;refreshMarketList()">
  <select onchange="state.filters.state=this.value;render()"><option value="">${t("filterState")}: ${t("all")}</option>${STATES.map(s=>`<option ${f.state===s?"selected":""}>${s}</option>`).join("")}</select>
  <select onchange="state.filters.process=this.value;render()"><option value="">${t("filterProcess")}: ${t("all")}</option>${procs.map(p=>`<option ${f.process===p?"selected":""}>${p}</option>`).join("")}</select>
  <select onchange="state.filters.variety=this.value;render()"><option value="">${t("filterVariety")}: ${t("all")}</option>${vars.map(v=>`<option ${f.variety===v?"selected":""}>${v}</option>`).join("")}</select>
  <button class="btn ghost small" onclick="state.filters={state:'',process:'',variety:'',q:''};render()">${t("clearFilters")}</button></div>
  <p class="tagline">${f.state?("📍 "+f.state+" · "):""}<span id="mcount">${list.length}</span> ${t("results")}</p></div>
  <div class="note">💡 <b>${t("approxLoc")}</b></div></div></div>
  <div class="grid" id="mlist">${list.length?list.map(coffeeCard).join(""):`<p>${t("noResults")}</p>`}</div>
  </section>`;
}
function refreshMarketList(){
  const f=state.filters;
  const list=COFFEES.filter(c=>(!f.state||c.state===f.state)&&(!f.process||c.process===f.process)&&(!f.variety||c.variety===f.variety)&&(!f.q||(c.name+" "+c.region+" "+c.variety+" "+prod(c.producer).farm).toLowerCase().includes(f.q.toLowerCase())));
  const el=document.getElementById("mlist");if(el)el.innerHTML=list.length?list.map(coffeeCard).join(""):`<p>${t("noResults")}</p>`;
  const mc=document.getElementById("mcount");if(mc)mc.textContent=list.length;
}
/* ================= 3. PÁGINA DO CAFÉ ================= */
function vCoffee(){
  const c=coffee(state.coffeeId)||COFFEES[0];const p=prod(c.producer);
  const steps=[["Brasil",c.region],["Estado",c.state+" — região aproximada"],["Município",p.city+" (aprox.)"],["Propriedade",p.farm],["Lote",c.lot],["Safra",c.harvest]];
  return `<section class="view active">
  <button class="btn ghost small" onclick="go('marketplace')">${t("back")}</button>
  <div class="hero" style="margin-top:12px">${imgTag(c.img,c.name)}<div class="ov"><h1 class="wordmark" style="font-size:clamp(30px,5.5vw,50px)">${esc(c.name)}</h1><p class="slogan">⭐ ${c.score} · ${esc(c.variety)} · ${esc(c.process)}</p></div></div>
  <div class="row"><p>${sealPill(c.seal)}</p><p class="price" style="font-size:24px">${BRL(c.price)} <small>${t("perKg")} · ${US(c.price)}</small></p></div>
  ${c.id==="c5"?`<p class="tagline">🔨 ${t("currentBid")}: <b style="color:var(--gold2)">${BRL(auction.bid)}</b>/kg — <a href="javascript:go('leilao')">${t("auction")} (${t("live")})</a></p>`:""}
  <p class="note">${sealNote(c.seal)}</p>
  <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(260px,1fr))">
  <div class="box"><h3>📍 ${t("origin")}</h3><dl class="kv"><dt>${t("region")}</dt><dd>${esc(c.region)}</dd><dt>${t("city")}</dt><dd>${esc(p.city)} (${c.state})</dd><dt>${t("altitude")}</dt><dd>${esc(c.altitude)}</dd><dt>${t("notes")}</dt><dd>${esc(c.notes)}</dd></dl><p class="tagline" style="margin-top:8px">${t("approxLoc")}</p></div>
  <div class="box"><h3>👨‍🌾 ${t("seller")}</h3><div class="flex">${imgTag(p.img,p.farm).replace("<img","<img class=\"avatar\" style=\"width:64px;height:64px\"")}<div><b>${esc(p.name)}</b><br><span class="tagline">${esc(p.farm)} — ${esc(p.region)}</span></div></div><p style="margin-top:8px">${esc(p.desc)}</p><button class="btn ghost small" onclick="go('produtor','${p.id}')">${t("producers")} →</button></div>
  <div class="box"><h3>🚚 ${t("shipping")}</h3><dl class="kv"><dt>${t("shipping")}</dt><dd>${esc(c.shipFrom)}</dd><dt>${t("modality")}</dt><dd>${esc(c.modality)}</dd><dt>${t("freight")}</dt><dd>Simulado no carrinho, por região e peso</dd></dl></div>
  </div>
  <div class="box"><h3>🛂 ${t("passport")}</h3>
  <dl class="kv"><dt>${t("lot")}</dt><dd>${esc(c.lot)}</dd><dt>${t("harvest")}</dt><dd>${esc(c.harvest)}</dd><dt>${t("altitude")}</dt><dd>${esc(c.altitude)}</dd><dt>${t("process")}</dt><dd>${esc(c.process)}</dd><dt>${t("variety")}</dt><dd>${esc(c.variety)}</dd><dt>${t("score")}</dt><dd>${c.score} / 100</dd></dl>
  <h4>📦 ${t("stock")}</h4>
  <p>${t("available")}: <b style="color:var(--gold2)">${c.stock.avail} kg</b> · ${t("reserved")}: ${c.stock.reserved} kg · ${t("future")}: ${c.stock.future} kg (${t("harvest")} 2026/27)</p>
  <div class="progress"><i style="width:${Math.round(c.stock.avail/(c.stock.avail+c.stock.reserved+c.stock.future)*100)}%"></i></div>
  <h4>🔗 ${t("traceability")}</h4><p>${steps.map(s=>s[0]+": "+s[1]).join(" → ")}</p>
  <h4>🔳 ${t("passportQR")}</h4>
  <div class="qr-wrap"><canvas id="passportQR" width="220" height="220" aria-label="QR do passaporte do lote"></canvas></div>
  <p class="tagline">${t("scanQR")}</p></div>
  ${reviewSection("coffee",c.id)}
  <div class="row actions">
  <label class="qty">kg: <input id="coffeeQty" type="number" min="1" max="${c.stock.avail}" value="1" style="width:72px"></label>
  <button class="btn" onclick="addCartQty('${c.id}')">${t("addCart")}</button>
  <button class="btn ghost" onclick="toggleFav('${c.id}')">${isFav(c.id)?"♥ "+t("favorited"):"♡ "+t("favorite")}</button>
  <button class="btn ghost" onclick="sendMsg('${c.id}')">✉️ ${t("message")}</button>
  <button class="btn ghost" onclick="sendQuote('${c.id}')">📄 ${t("quote")}</button>
  <button class="btn ghost" onclick="sendSample('${c.id}')">🧪 ${t("sample")}</button>
  <button class="btn ghost" onclick="shareCoffee('${c.id}')">🔗 ${t("share")}</button>
  <label style="display:flex;gap:6px;align-items:center"><input type="checkbox" style="width:auto" ${state.compare.includes(c.id)?"checked":""} onchange="toggleCompare('${c.id}')"> ${t("compare")} (B2B)</label>
  </div></section>`;
}
/* ================= 4. CARRINHO + PEDIDO ================= */
function freightFor(region){return {Sudeste:18,Sul:22,"Centro-Oeste":26,Nordeste:32,Norte:38}[region]||25}
function vCart(){
  const items=state.cart.map(i=>({c:coffee(i.id),qty:i.qty})).filter(x=>x.c);
  const sub=items.reduce((a,x)=>a+x.c.price*x.qty,0);
  const kg=items.reduce((a,x)=>a+x.qty,0);
  const region=state.shipRegion||"Sudeste";
  const freight=items.length?freightFor(region)+Math.max(0,kg-1)*4:0;
  const favs=state.fav.map(coffee).filter(Boolean);
  return `<section class="view active"><h2 class="sec">🛒 ${t("cart")}</h2>
  ${items.length?"":`<p class="lead">${t("emptyCart")}</p><button class="btn" onclick="go('marketplace')">${t("explore")}</button>`}
  ${items.map(x=>`<div class="box"><div class="flex">${imgTag(x.c.img,x.c.name).replace("<img","<img class=\"avatar\" style=\"border-radius:10px\"")}<div style="flex:1"><b>${esc(x.c.name)}</b><br><span class="tagline">${esc(x.c.region)} · ${BRL(x.c.price)}/kg</span><br>
  <label>kg: <input type="number" min="1" max="${x.c.stock.avail}" value="${x.qty}" style="width:80px;display:inline-block" onchange="setQty('${x.c.id}',this.value)"></label>
  <button class="btn danger small" onclick="removeCart('${x.c.id}')">✕</button></div><b style="color:var(--gold2)">${BRL(x.c.price*x.qty)}</b></div></div>`).join("")}
  ${items.length?`<div class="box"><h3>${t("freight")}</h3>
  <label>${t("region")}: <select id="shipRegion" onchange="state.shipRegion=this.value;render()" style="max-width:220px"><option ${region==="Sudeste"?"selected":""}>Sudeste</option><option ${region==="Sul"?"selected":""}>Sul</option><option ${region==="Centro-Oeste"?"selected":""}>Centro-Oeste</option><option ${region==="Nordeste"?"selected":""}>Nordeste</option><option ${region==="Norte"?"selected":""}>Norte</option></select></label>
  <p style="margin-top:8px">Subtotal: <b>${BRL(sub)}</b> · ${t("freight")}: <b>${BRL(freight)}</b> (${kg} kg) · <span style="color:var(--gold2);font-size:20px">${t("total")}: <b>${BRL(sub+freight)}</b></span></p>
  <p class="tagline">Simulação — sem pagamento real. Cada compra reserva unidades do estoque.</p>
  <button class="btn" onclick="go('checkout')">${t("checkout")}</button></div>`:""}
  <h2 class="sec">${t("orders")}</h2>
  ${state.orders.length?state.orders.map(o=>`<div class="box"><b>Pedido #${o.id}</b> · ${o.date} · <b style="color:var(--gold2)">${BRL(o.total)}</b><br>
  <span class="badge ${o.step>=3?"ok":"warn"}">${t("status")}: ${[t("received"),t("preparing"),t("shipped"),t("delivered")][o.step]}</span>
  <div class="progress"><i style="width:${(o.step+1)*25}%"></i></div>
  <p class="tagline">${esc(orderItemsText(o))}</p>
  <div class="row"><button class="btn ghost small" onclick="go('pedido',${o.id})">Ver pedido + chat →</button>
  ${o.step<3?`<button class="btn ghost small" onclick="advanceOrder(${o.id})">${t("advance")} →</button>`:""}</div></div>`).join(""):`<p class="tagline">Nenhum pedido ainda.</p>`}
  <h2 class="sec">♥ ${t("favorites")}</h2>
  ${favs.length?`<div class="grid">${favs.map(coffeeCard).join("")}</div>`:`<p class="tagline">Nenhum favorito ainda.</p>`}
  </section>`;
}
function setQty(id,v){const it=state.cart.find(i=>i.id===id);if(it){it.qty=Math.max(1,Math.min(coffee(id).stock.avail,parseInt(v)||1));save(LS.cart,state.cart)}render()}
function removeCart(id){state.cart=state.cart.filter(i=>i.id!==id);save(LS.cart,state.cart);render()}
function createOrder(total,payment){
  const id=Date.now()%100000;
  const items=state.cart.map(i=>{const c=coffee(i.id);return {id:i.id,name:c.name,qty:i.qty,price:c.price,producer:c.producer}});
  items.forEach(it=>{const c=coffee(it.id);if(c){const q=Math.min(it.qty,c.stock.avail);c.stock.avail-=q;c.stock.reserved+=q}});
  saveStock();
  const order={id,total,step:0,date:new Date().toLocaleDateString("pt-BR"),items};
  if(payment)order.payment=payment;
  state.orders.unshift(order);
  state.cart=[];save(LS.orders,state.orders);save(LS.cart,state.cart);
  return id;
}
function placeOrder(total){createOrder(total);toast(t("orderPlaced"));render()}
function advanceOrder(id){const o=state.orders.find(x=>x.id===id);if(o&&o.step<3){o.step++;save(LS.orders,state.orders);
  if(o.step===2)pushDynNotif({id:"n-ship-"+id+"-"+Date.now(),icon:"📦",type:"order",title:t("notifOrderShipped"),text:t("notifOrderShipped")+" Pedido #"+o.id+" — "+BRL(o.total)+".",view:"pedido",arg:o.id,time:"agora"});
  render()}}

/* ================= 4b. CHECKOUT SIMULADO (Pix / cartão) ================= */
function crc16(str){let crc=0xFFFF;for(let i=0;i<str.length;i++){crc^=str.charCodeAt(i)<<8;for(let j=0;j<8;j++){crc=(crc&0x8000)?((crc<<1)^0x1021):(crc<<1);crc&=0xFFFF}}return crc.toString(16).toUpperCase().padStart(4,"0")}
function emv(id,val){return id+String(val.length).padStart(2,"0")+val}
function buildPixCode(total){ /* payload EMV do Pix (BR Code), chave fictícia */
  const gui=emv("00","BR.GOV.BCB.PIX")+emv("01","123e4567-e89b-12d3-a456-426614174000");
  const p=emv("00","01")+emv("26",gui)+emv("52","0000")+emv("53","986")+emv("54",total.toFixed(2))+emv("58","BR")+emv("59","COFFEE FREE")+emv("60","SAO PAULO")+emv("62",emv("05","***"))+"6304";
  return p+crc16(p);
}
function cartTotals(){const items=state.cart.map(i=>({c:coffee(i.id),qty:i.qty})).filter(x=>x.c);const sub=items.reduce((a,x)=>a+x.c.price*x.qty,0);const kg=items.reduce((a,x)=>a+x.qty,0);const region=state.shipRegion||"Sudeste";const freight=items.length?freightFor(region)+Math.max(0,kg-1)*4:0;return {items,sub,kg,region,freight,total:sub+freight}}
function setPayMethod(m){state.payMethod=m;render()}
function luhnCheck(num){let s=0,alt=false;for(let i=num.length-1;i>=0;i--){let d=parseInt(num[i],10);if(alt){d*=2;if(d>9)d-=9}s+=d;alt=!alt}return num.length>=13&&s%10===0}
function cardBrand(num){return num.startsWith("4")?"Visa":num.startsWith("5")?"Mastercard":num.startsWith("6")?"Elo":"Cartão"}
function fmtCardNum(el){el.value=el.value.replace(/\D/g,"").slice(0,16).replace(/(\d{4})(?=\d)/g,"$1 ")}
function fmtExpiry(el){let v=el.value.replace(/\D/g,"").slice(0,4);if(v.length>2)v=v.slice(0,2)+"/"+v.slice(2);el.value=v}
function copyText(txt,okMsg){
  const done=()=>toast(okMsg);
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(done).catch(()=>fallbackCopy(txt,done))}
  else fallbackCopy(txt,done);
}
function fallbackCopy(txt,done){
  const ta=document.createElement("textarea");ta.value=txt;ta.style.position="fixed";ta.style.opacity="0";document.body.appendChild(ta);ta.select();
  try{document.execCommand("copy");done()}catch(e){prompt("Copie o código:",txt)}
  document.body.removeChild(ta);
}
function copyPixCode(){copyText(state._pixCode||"",t("codeCopied"))}
function drawPixQR(){const cv=document.getElementById("pixQR");if(!cv||!window.QRCode||!state._pixCode)return;try{QRCode.draw(cv,state._pixCode,{pixels:220})}catch(e){cv.style.display="none"}}
function payCheckout(){
  const tot=cartTotals();if(!tot.items.length)return;
  let payment;
  if((state.payMethod||"pix")==="card"){
    const num=(document.getElementById("cardNum").value||"").replace(/\D/g,"");
    const name=(document.getElementById("cardName").value||"").trim();
    const exp=(document.getElementById("cardExp").value||"").trim();
    const cvv=(document.getElementById("cardCvv").value||"").replace(/\D/g,"");
    const inst=parseInt((document.getElementById("cardInst")||{}).value||"1",10);
    const m=exp.match(/^(0[1-9]|1[0-2])\/(\d{2})$/);
    let expOk=false;
    if(m){const yy=2000+parseInt(m[2],10),mm=parseInt(m[1],10);const now=new Date();expOk=yy>now.getFullYear()||(yy===now.getFullYear()&&mm>=now.getMonth()+1)}
    if(!luhnCheck(num)||name.length<3||!expOk||!(cvv.length===3||cvv.length===4)){toast(t("payInvalidCard"));return}
    payment={method:"card",brand:cardBrand(num),last4:num.slice(-4),name,installments:inst,installmentValue:tot.total/inst,auth:"CFB-"+String(Math.floor(100000+Math.random()*900000)),date:new Date().toLocaleString("pt-BR")};
  }else{
    payment={method:"pix",pixCode:state._pixCode||buildPixCode(tot.total),auth:"CFB-"+String(Math.floor(100000+Math.random()*900000)),date:new Date().toLocaleString("pt-BR")};
  }
  const btn=document.getElementById("payBtn");if(btn){btn.disabled=true;btn.textContent=t("payProcessing")}
  setTimeout(()=>{const id=createOrder(tot.total,payment);state.lastReceipt={orderId:id,payment,total:tot.total};toast(t("payApproved"));state.view="comprovante";render()},900);
}
function vCheckout(){
  const tot=cartTotals();
  if(!tot.items.length)return `<section class="view active"><h2 class="sec">💳 ${t("payTitle")}</h2><p class="lead">${t("emptyCart")}</p><button class="btn" onclick="go('marketplace')">${t("explore")}</button></section>`;
  const method=state.payMethod||"pix";
  state._pixCode=buildPixCode(tot.total);
  const instOpts=[];for(let i=1;i<=12;i++){instOpts.push(`<option value="${i}">${i}x ${t("installmentOf")} ${BRL(tot.total/i)}${i===1?" (à vista)":""}</option>`)}
  return `<section class="view active"><button class="btn ghost small" onclick="go('carrinho')">${t("back")}</button>
  <h2 class="sec" style="margin-top:12px">💳 ${t("payTitle")}</h2>
  <p class="lead">Simulação — sem pagamento real.</p>
  <div class="box"><h3>${t("orderSummary")}</h3>
  ${tot.items.map(x=>`<p><b>${esc(x.c.name)}</b> — ${x.qty} kg × ${BRL(x.c.price)} = <b style="color:var(--gold2)">${BRL(x.c.price*x.qty)}</b></p>`).join("")}
  <p>Subtotal: <b>${BRL(tot.sub)}</b> · ${t("freight")} (${esc(tot.region)}): <b>${BRL(tot.freight)}</b></p>
  <p style="font-size:20px">${t("payTotal")}: <b style="color:var(--gold2)">${BRL(tot.total)}</b></p></div>
  <div class="box"><h3>${t("payMethod")}</h3>
  <div class="row"><button class="btn ${method==="pix"?"":"ghost"}" onclick="setPayMethod('pix')">⚡ ${t("payPix")}</button>
  <button class="btn ${method==="card"?"":"ghost"}" onclick="setPayMethod('card')">💳 ${t("payCard")}</button></div>
  ${method==="pix"?`<p class="tagline" style="margin-top:10px">${t("pixHow")}</p>
  <div class="qr-wrap"><canvas id="pixQR" width="220" height="220" aria-label="QR Code Pix"></canvas></div>
  <label class="login-label">${t("pixCodeLabel")}</label>
  <textarea id="pixCodeTxt" readonly rows="3" onclick="this.select()">${esc(state._pixCode)}</textarea>
  <div class="row"><button class="btn ghost" onclick="copyPixCode()">📋 ${t("copyCode")}</button></div>
  <p class="tagline">${t("pixExpires")}</p>`
  :`<div style="margin-top:10px">
  <label class="login-label">${t("cardNumber")}</label><input id="cardNum" inputmode="numeric" placeholder="4111 1111 1111 1111" oninput="fmtCardNum(this)">
  <label class="login-label">${t("cardName")}</label><input id="cardName" placeholder="MARIA SILVA" autocomplete="cc-name">
  <div class="row"><div style="flex:1;min-width:140px"><label class="login-label">${t("cardExpiry")}</label><input id="cardExp" inputmode="numeric" placeholder="MM/AA" oninput="fmtExpiry(this)"></div>
  <div style="flex:1;min-width:100px"><label class="login-label">${t("cardCvv")}</label><input id="cardCvv" inputmode="numeric" maxlength="4" placeholder="123"></div></div>
  <label class="login-label">${t("installments")}</label><select id="cardInst">${instOpts.join("")}</select>
  <p class="tagline">Cartão fictício para teste: 4111 1111 1111 1111, qualquer validade futura e CVV 123.</p></div>`}
  </div>
  <button class="btn" id="payBtn" onclick="payCheckout()">💳 ${t("payNow")} ${BRL(tot.total)}</button>
  <p class="tagline">Simulação — nenhum valor é cobrado e nenhum dado de cartão sai do seu navegador.</p></section>`;
}
function vReceipt(){
  const r=state.lastReceipt;
  const o=r?state.orders.find(x=>x.id===r.orderId):null;
  if(!r||!o)return `<section class="view active"><h2 class="sec">🧾 ${t("receipt")}</h2><p class="tagline">Nenhum pagamento recente.</p><button class="btn" onclick="go('marketplace')">${t("explore")}</button></section>`;
  const p=r.payment;
  const methodTxt=p.method==="pix"?t("payPix"):t("payCard")+" "+p.brand+" •••• "+p.last4;
  return `<section class="view active"><h2 class="sec">🧾 ${t("receipt")}</h2>
  <p class="lead" style="color:#a9d18e;font-size:20px">✓ ${t("payApproved")}</p>
  <div class="box"><dl class="kv">
  <dt>${t("orders")}</dt><dd>Pedido #${o.id}</dd>
  <dt>${t("paymentMethod")}</dt><dd>${esc(methodTxt)}</dd>
  <dt>${t("total")}</dt><dd><b style="color:var(--gold2)">${BRL(r.total)}</b></dd>
  <dt>${t("authCode")}</dt><dd>${esc(p.auth)}</dd>
  <dt>${t("date")}</dt><dd>${esc(p.date)}</dd>
  ${p.method==="card"?`<dt>${t("installments")}</dt><dd>${p.installments}x ${t("installmentOf")} ${BRL(p.installmentValue)}</dd>`:""}
  </dl>
  ${p.method==="pix"?`<label class="login-label">${t("pixCodeLabel")}</label><textarea readonly rows="3" onclick="this.select()">${esc(p.pixCode)}</textarea>`:""}
  <p class="tagline">${t("receiptSim")}</p></div>
  <div class="row"><button class="btn" onclick="go('pedido',${o.id})">📦 ${t("trackOrder")} →</button>
  <button class="btn ghost" onclick="go('marketplace')">${t("explore")}</button></div></section>`;
}

/* ================= 3b. COMPARTILHAR + QR DO PASSAPORTE ================= */
function shareURL(kind,id){return location.origin+location.pathname+"#"+kind+"-"+id}
function passportURL(c){return shareURL("passaporte",c.id)}
function shareCoffee(id){
  const c=coffee(id);if(!c)return;
  const url=shareURL("cafe",id);
  const data={title:"Coffee Free Brazilian — "+c.name,text:t("shareTitle")+": "+c.name+" ("+c.region+", "+BRL(c.price)+"/kg)",url};
  if(navigator.share){navigator.share(data).catch(()=>{})}
  else copyText(url,t("linkCopied"));
}
function drawPassportQR(){
  const cv=document.getElementById("passportQR");if(!cv||!window.QRCode)return;
  const c=coffee(state.coffeeId)||COFFEES[0];
  try{QRCode.draw(cv,passportURL(c),{pixels:220})}catch(e){cv.style.display="none"}
}
function openHashLink(){
  const h=(location.hash||"").replace(/^#/,"");
  if(!h||!state.session)return;
  const m=h.match(/^(cafe|passaporte)-(.+)$/);
  if(m&&coffee(m[2]))go("cafe",m[2]);
}

/* ================= 5. LEILÃO ================= */
const _bids=load(LS.bids,null);
let auction=_bids?{bid:_bids.bid,log:_bids.log,ends:Date.now()+14*60*1000+37*1000,timer:null}:{bid:320,ends:Date.now()+14*60*1000+37*1000,timer:null,log:[["14:02","Lance de R$ 300 — Torrefadora Aurora"],["14:05","Lance de R$ 320 — Café do Bairro"]]};
const BIDDERS=["Torrefadora Aurora","Café do Bairro","Importadora Andes","Barista Lúcia","Restaurante Sabor & Cia","Torra & Cia"];
function startAuction(){clearInterval(auction.timer);auction.timer=setInterval(()=>{
  const el=document.getElementById("aucTimer");if(!el){clearInterval(auction.timer);return}
  let s=Math.max(0,Math.floor((auction.ends-Date.now())/1000));
  el.textContent=String(Math.floor(s/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0");
  if(s<=60&&s>0&&!auction.warnedEnding){auction.warnedEnding=true;pushDynNotif({id:"n-auc-end-"+auction.ends,icon:"🔨",type:"auction",title:t("notifAuctionEnding"),text:"Geisha do Caparaó "+t("notifEndingSoon")+" — "+t("currentBid")+": "+BRL(auction.bid)+"/kg.",view:"leilao",time:"agora"})}
  if(s<=0){auction.ends=Date.now()+15*60*1000;auction.warnedEnding=false;toast("⏰ "+t("auction")+" — novo lote em breve (simulação)")}
  if(Math.random()<0.12){auction.bid+=5+Math.floor(Math.random()*4)*5;const b=BIDDERS[Math.floor(Math.random()*BIDDERS.length)];
    if(auction.userTop){auction.userTop=false;pushDynNotif({id:"n-outbid-"+Date.now(),icon:"🔨",type:"auction",title:t("notifOutbid"),text:t("notifOutbidTxt")+" "+t("currentBid")+": "+BRL(auction.bid)+"/kg.",view:"leilao",time:"agora"})}
    auction.log.unshift([new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}),"Lance de "+BRL(auction.bid)+" — "+b]);
    const bidEl=document.getElementById("aucBid");if(bidEl)bidEl.textContent=BRL(auction.bid);
    const logEl=document.getElementById("aucLog");if(logEl)logEl.innerHTML=auction.log.slice(0,8).map(l=>`<div><b>${l[0]}</b> — ${esc(l[1])}</div>`).join("");}
},1000)}
function placeBid(){const v=parseInt(document.getElementById("bidVal").value)||0;if(v<=auction.bid){toast("O lance precisa ser maior que "+BRL(auction.bid));return}
  auction.bid=v;auction.userTop=true;auction.log.unshift([new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}),"Lance de "+BRL(v)+" — Você (simulação)"]);
  save(LS.bids,{bid:auction.bid,log:auction.log});
  document.getElementById("aucBid").textContent=BRL(v);document.getElementById("aucLog").innerHTML=auction.log.slice(0,8).map(l=>`<div><b>${l[0]}</b> — ${esc(l[1])}</div>`).join("");toast(t("placeBid"))}
function simulateRivalBid(){ /* demonstração: lance rival imediato — dispara "lance superado" se você era o maior lance */
  auction.bid+=10;const b=BIDDERS[Math.floor(Math.random()*BIDDERS.length)];
  if(auction.userTop){auction.userTop=false;pushDynNotif({id:"n-outbid-"+Date.now(),icon:"🔨",type:"auction",title:t("notifOutbid"),text:t("notifOutbidTxt")+" "+t("currentBid")+": "+BRL(auction.bid)+"/kg.",view:"leilao",time:"agora"})}
  auction.log.unshift([new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}),"Lance de "+BRL(auction.bid)+" — "+b]);
  save(LS.bids,{bid:auction.bid,log:auction.log});
  const bidEl=document.getElementById("aucBid");if(bidEl)bidEl.textContent=BRL(auction.bid);
  const logEl=document.getElementById("aucLog");if(logEl)logEl.innerHTML=auction.log.slice(0,8).map(l=>`<div><b>${l[0]}</b> — ${esc(l[1])}</div>`).join("");
  render();
}
function vAuction(){const c=COFFEES[4];
  return `<section class="view active"><h2 class="sec">🔨 ${t("auction")} <span class="pill sponsored">● ${t("live")}</span></h2>
  <p class="lead">Leilão simulado — lances automáticos de compradores fictícios. Sem pagamento real.</p>
  <div class="box"><div class="flex">${imgTag(c.img,c.name).replace("<img","<img class=\"avatar\" style=\"border-radius:10px\"")}<div><h3 style="margin:0">${esc(c.name)}</h3><p class="tagline">${esc(c.region)} · ${esc(c.lot)} · ⭐ ${c.score} · ${c.stock.avail} kg ${t("available")}</p></div></div>
  <div class="auction-timer" id="aucTimer">14:37</div><p style="text-align:center" class="tagline">${t("timeLeft")}</p>
  <p style="text-align:center;font-size:20px">${t("currentBid")}: <b id="aucBid" style="color:var(--gold2)">${BRL(auction.bid)}</b> / kg</p>
  <div class="row" style="justify-content:center"><input id="bidVal" type="number" min="${auction.bid+5}" value="${auction.bid+10}" style="max-width:160px"><button class="btn" onclick="placeBid()">🔨 ${t("bid")}</button>
  <button class="btn ghost" onclick="go('cafe','${c.id}')">${t("view")}</button></div>
  <h4>📜 Lances</h4><div class="bid-log" id="aucLog">${auction.log.slice(0,8).map(l=>`<div><b>${l[0]}</b> — ${esc(l[1])}</div>`).join("")}</div></div>
  <div class="note">Próximos leilões: Microlote Bourbon Amarelo (Sul de Minas) — 18 dez · Lote Arara da Conquista — 23 jan.</div></section>`;
}
/* ================= 6. PRODUTORES ================= */
function vProducers(){
  return `<section class="view active"><h2 class="sec">🌱 ${t("producers")}</h2><p class="lead">Grandes e pequenos produtores, com a mesma visibilidade. ${t("approxLoc")}</p>
  <div class="grid">${PRODUCERS.map(p=>{const cs=COFFEES.filter(c=>c.producer===p.id);return `<article class="card">${imgTag(p.img,p.farm)}<div class="pad">
  <h3><a href="javascript:go('produtor','${p.id}')">${esc(p.farm)}</a></h3>
  <p class="meta">${esc(p.name)} · ${esc(p.region)} — ${esc(p.city)} (${p.state})</p>
  <p>${sealPill(p.seal)}<span class="pill">${cs.length} ${cs.length>1?"cafés":"café"}</span></p>
  <p class="tagline">${esc(p.desc)}</p>
  <button class="btn small" onclick="go('produtor','${p.id}')">${t("view")}</button></div></article>`}).join("")}</div></section>`;
}
function vProducer(){const p=prod(state.producerId)||PRODUCERS[0];const cs=COFFEES.filter(c=>c.producer===p.id);
  return `<section class="view active"><button class="btn ghost small" onclick="go('produtores')">${t("back")}</button>
  <div class="box" style="margin-top:12px"><div class="flex">${imgTag(p.img,p.farm).replace("<img","<img class=\"avatar\"")}<div><h2 class="sec" style="margin:0">${esc(p.farm)}</h2><p class="meta">${esc(p.name)} · ${esc(p.region)} — ${esc(p.city)} (${p.state})</p><p>${sealPill(p.seal)}</p></div></div>
  <p style="margin-top:10px">${esc(p.desc)}</p><p class="tagline">${t("approxLoc")}</p>
  <p class="note">${sealNote(p.seal)}</p></div>
  <h2 class="sec">${t("market")} — ${esc(p.farm)}</h2><div class="grid">${cs.map(coffeeCard).join("")}</div>
  ${reviewSection("producer",p.id)}</section>`;
}
/* ================= 12. PARCEIROS ================= */
function vPartners(){
  const types=["all","Barista","Cafeteria","Restaurante","Torrefadora","Escola"];
  const list=state.partnerType==="all"?PARTNERS:PARTNERS.filter(p=>p.type===state.partnerType);
  return `<section class="view active"><h2 class="sec">🤝 ${t("partners")}</h2><p class="lead">Baristas, cafeterias, restaurantes, torrefadoras e escolas.</p>
  <div class="filters">${types.map(ty=>`<button class="chipbtn" style="${state.partnerType===ty?"background:var(--gold2);color:#111":""}" onclick="state.partnerType='${ty}';render()">${ty==="all"?t("all"):ty}</button>`).join("")}</div>
  <div class="grid">${list.map(p=>`<article class="card">${imgTag(p.img,p.name)}<div class="pad"><h3>${esc(p.name)}</h3><p class="meta">${esc(p.type)} · ${esc(p.city)}</p><p class="tagline">${esc(p.desc)}</p></div></article>`).join("")}</div>
  <div class="note">Quer cadastrar seu negócio na rede? O cadastro passa por análise antes da publicação (demonstração).</div></section>`;
}
/* ================= 14. INSTITUCIONAL ================= */
function vAbout(){
  return `<section class="view active"><h2 class="sec">ℹ️ ${t("about")}</h2>
  <div class="hero">${imgTag(IMG.farm,"Fazenda de café")}<div class="ov"><div class="wordmark" style="font-size:clamp(32px,6vw,54px)">Coffee Free<span>Brazilian</span></div><p class="slogan">“Conectando quem produz a quem aprecia.”</p></div></div>
  <div class="box"><h3>🎯 ${t("mission")}</h3><p>Conectar produtores de cafés especiais — grandes e pequenos, de regiões famosas e pouco conhecidas — a quem aprecia café no Brasil e no mundo, com informação confiável, preço justo e rastreabilidade.</p></div>
  <div class="box"><h3>👥 ${t("who")}</h3><p>Produtores e suas famílias, torrefadoras, baristas, cafeterias, restaurantes, escolas e compradores profissionais de vários países. Uma pessoa pode ter vários papéis; uma empresa, vários usuários.</p></div>
  <div class="box"><h3>✨ ${t("offers")}</h3><ul style="margin-left:18px"><li>Marketplace de cafés especiais com mapa de origem</li><li>Vitrine B2B com cotação e comparador</li><li>Leilão de microlotes</li><li>Comunidade e educação (cursos e eventos)</li><li>Rede de parceiros</li><li>Painel do produtor e administração com aprovação</li></ul></div>
  <div class="box"><h3>🤝 ${t("commitments")}</h3><ul style="margin-left:18px"><li><b>Transparência:</b> declarado, documentado e verificado sempre distintos — nenhum selo oficial sem comprovação.</li><li><b>Inclusão:</b> nenhuma região fica invisível por ser pequena ou pouco conhecida.</li><li><b>Publicidade identificada:</b> todo conteúdo patrocinado é marcado como tal.</li><li><b>Privacidade / LGPD:</b> endereço exato do produtor não é publicado; coleta mínima de dados.</li><li><b>Confiabilidade:</b> origem, vendedor e expedição são campos independentes; estoque distingue disponível, reservado e produção futura.</li></ul></div>
  <p class="tagline">Documento de planejamento. Regras comerciais, jurídicas e fiscais a validar antes de qualquer operação real.</p></section>`;
}
/* ================= 15. GALERIA ================= */
function vGallery(){
  return `<section class="view active"><h2 class="sec">🖼️ ${t("gallery")}</h2><p class="lead">Envie suas próprias fotos de cafés, fazendas e produtores. As imagens ficam só no seu navegador (localStorage), sem servidor.</p>
  <div class="box"><label class="btn" for="galInput">📷 ${t("upload")}</label>
  <input id="galInput" type="file" accept="image/*" style="display:none" onchange="uploadPhoto(this)">
  <input id="galCaption" placeholder="Legenda da foto (opcional)" style="margin-top:10px">
  <p class="tagline">A imagem é reduzida com canvas (máx. 900 px) antes de salvar. Envie apenas fotos que você tem autorização para usar.</p></div>
  <div class="gal-grid">${state.photos.length?state.photos.map((p,i)=>`<figure><img src="${p.data}" alt="${esc(p.caption||"Foto do usuário")}" onerror="this.style.display='none'"><figcaption>${esc(p.caption||"Sem legenda")} <button class="btn danger small" onclick="delPhoto(${i})">✕</button></figcaption></figure>`).join(""):`<p class="tagline">Nenhuma foto enviada ainda.</p>`}</div></section>`;
}
function uploadPhoto(input){
  const f=input.files[0];if(!f)return;
  const rd=new FileReader();
  rd.onload=e=>{const im=new Image();im.onload=()=>{const max=900;const sc=Math.min(1,max/Math.max(im.width,im.height));
    const cv=document.createElement("canvas");cv.width=im.width*sc;cv.height=im.height*sc;
    cv.getContext("2d").drawImage(im,0,0,cv.width,cv.height);
    state.photos.unshift({data:cv.toDataURL("image/jpeg",0.82),caption:document.getElementById("galCaption").value||""});
    save(LS.photos,state.photos);render();toast("✓ Foto salva neste navegador")};im.src=e.target.result};
  rd.readAsDataURL(f);
}
function delPhoto(i){state.photos.splice(i,1);save(LS.photos,state.photos);render()}
/* ================= 16/17. TELAS ================= */
const SCREENS=[
 ["inicio","Início — hero, destaques, regiões e conteúdos."],
 ["marketplace","Marketplace — mapa dos 10 estados, filtros e busca."],
 ["cafe","Página do café — origem, vendedor, expedição, selos e passaporte do lote."],
 ["carrinho","Carrinho e pedido — frete simulado, status e favoritos."],
 ["pedido","Pedido — detalhe com status, itens e chat com o produtor."],
 ["leilao","Leilão ao vivo (simulado) — cronômetro e lances."],
 ["produtores","Produtores — lista de produtores e fazendas."],
 ["produtor","Perfil público do produtor — foto, fazenda e cafés."],
 ["painel","Painel do produtor — cadastro, fila de análise, estoque, pedidos e cotações."],
 ["b2b","B2B — perfil da empresa, busca por volume e comparador lado a lado."],
 ["admin","Administração — indicadores, aprovação e histórico."],
 ["comunidade","Comunidade — feed com conteúdo patrocinado identificado."],
 ["educacao","Educação — 6 cursos com progresso e eventos."],
 ["parceiros","Rede de parceiros — baristas, cafeterias, restaurantes, torrefadoras e escolas."],
 ["conta","Conta — escolha de perfil, pedidos, favoritos, mensagens e cotações."],
 ["institucional","Institucional — missão, participantes e compromissos."],
 ["galeria","Galeria — upload local de fotos do usuário."]
];
function vScreens(){
  return `<section class="view active"><h2 class="sec">🗂️ ${t("screensTitle")}</h2><p class="lead">${t("screensTxt")}</p>
  <p class="note">${t("langNote")}</p>
  <ol class="tabs-list">${SCREENS.map((s,i)=>`<li onclick="go('${s[0]}')"><b>${i+1}. ${tabLabel(s[0])||s[0]}</b><small>${esc(s[1])}</small></li>`).join("")}</ol></section>`;
}
/* ================= LOGIN / SESSÃO ================= */
function validEmail(e){return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)}
function nameFromEmail(email){const local=(email.split("@")[0]||"").replace(/[._-]+/g," ").trim();return local?local.split(" ").map(w=>w.charAt(0).toUpperCase()+w.slice(1)).join(" "):"Consumidor"}
function loginAs(name,email,profile){
  state.session={name,email,profile};save(LS.session,state.session);
  state.profile=profile;save(LS.profile,profile);
  state.view="conta";document.body.classList.remove("logged-out");
  closeNotifPanel();render();openHashLink();
}
function demoLogin(profile){
  const a=DEMO_ACCOUNTS.find(x=>x.profile===profile);if(!a)return;
  loginAs(a.name,a.email,a.profile);
}
function showLoginPane(which){
  ["login","signup","forgot"].forEach(w=>{const el=document.getElementById("loginPane-"+w);if(el)el.style.display=w===which?"block":"none"});
  if(which==="signup"){const sel=document.getElementById("suProfile");sel.innerHTML=PROFILES.map(p=>`<option value="${p.id}" ${p.id==="consumidor"?"selected":""}>${p[state.lang]||p.pt}</option>`).join("")}
}
function showLoginError(id,msg){const el=document.getElementById(id);if(!el)return;el.textContent=msg;el.style.display="block"}
function doLogin(){
  const email=document.getElementById("loginEmail").value.trim();
  const pass=document.getElementById("loginPass").value;
  const err=document.getElementById("loginError");if(err)err.style.display="none";
  if(!validEmail(email)){showLoginError("loginError",t("loginErrorEmail"));return}
  if(!pass||pass.length<4){showLoginError("loginError",t("loginErrorPass"));return}
  const demo=DEMO_ACCOUNTS.find(a=>a.email.toLowerCase()===email.toLowerCase());
  if(demo)loginAs(demo.name,demo.email,demo.profile);
  else loginAs(nameFromEmail(email),email,"consumidor");
}
function doSignup(){
  const name=document.getElementById("suName").value.trim();
  const email=document.getElementById("suEmail").value.trim();
  const pass=document.getElementById("suPass").value;
  const profile=document.getElementById("suProfile").value||"consumidor";
  const err=document.getElementById("signupError");if(err)err.style.display="none";
  if(!name){showLoginError("signupError",t("signupErrorName"));return}
  if(!validEmail(email)){showLoginError("signupError",t("loginErrorEmail"));return}
  if(!pass||pass.length<4){showLoginError("signupError",t("loginErrorPass"));return}
  loginAs(name,email,profile);
}
function doForgot(){
  const email=document.getElementById("fgEmail").value.trim();
  const err=document.getElementById("forgotError");if(err)err.style.display="none";
  const ok=document.getElementById("forgotOk");if(ok)ok.style.display="none";
  if(!validEmail(email)){showLoginError("forgotError",t("loginErrorEmail"));return}
  if(ok){ok.textContent="✓ "+t("forgotSent")+email;ok.style.display="block"}
}
function logout(){
  try{localStorage.removeItem(LS.session)}catch(e){}
  state.session=null;state.view="inicio";closeNotifPanel();
  document.body.classList.add("logged-out");render();toast(t("logoutDone"));
}
function renderLogin(){
  const box=document.getElementById("demoAccounts");
  if(box)box.innerHTML=DEMO_ACCOUNTS.map(a=>{const p=PROFILES.find(x=>x.id===a.profile);return `<button class="demo-acct" onclick="demoLogin('${a.profile}')" title="${t("loginAs")} ${esc(a.name)}"><span class="demo-avatar">${esc(a.initial)}</span><span class="demo-acct-txt"><b>${esc(a.name)}</b><small>${esc(a.email)}</small><small class="demo-prof">${p?(p[state.lang]||p.pt):""}</small></span></button>`}).join("");
  applyI18n();
}
/* ================= NOTIFICAÇÕES ================= */
function notifItems(){
  const items=[
   {id:"n-auction",icon:"🔨",type:"auction",title:t("auction"),text:"Leilão ao vivo: Geisha do Caparaó em "+BRL(auction.bid)+"/kg.",view:"leilao",time:"agora"},
   {id:"n-review",icon:"📄",type:"lot",title:t("queue"),text:"Lote “Geisha do Caparaó — microlote” aguardando análise.",view:"admin",time:"há 25 min"},
   {id:"n-quote",icon:"📄",type:"quote",title:t("notifQuoteReceived"),text:"Nova cotação recebida de Torrefadora Aurora Ltda.",view:"painel",time:"há 1 h"},
   {id:"n-event",icon:"📅",type:"event",title:t("events"),text:"Cupping aberto — Cerrado Mineiro, 12 dez às 19h.",view:"educacao",time:"há 2 h"},
   {id:"n-course",icon:"🎓",type:"course",title:t("education"),text:"Novo curso: Exportação de cafés especiais.",view:"educacao",time:"ontem"}
  ];
  state.orders.slice(0,2).forEach(o=>items.unshift({id:"n-order-"+o.id,icon:"📦",type:"order",title:t("orders"),text:"Pedido #"+o.id+" — "+[t("received"),t("preparing"),t("shipped"),t("delivered")][o.step]+".",view:"pedido",arg:o.id,time:o.date}));
  (state.dynNotif||[]).forEach(n=>items.unshift(n));
  return items;
}
function notifRead(){return load(LS.notif,[])}
function notifUnread(){const read=notifRead();return notifItems().filter(n=>!read.includes(n.id))}
function updateNotifBadge(){
  const b=document.getElementById("notifBadge");if(!b)return;
  const n=notifUnread().length;b.textContent=n;b.style.display=n?"inline-block":"none";
}
function toggleNotifPanel(e){
  if(e)e.stopPropagation();
  const p=document.getElementById("notifPanel");if(!p)return;
  if(p.style.display==="block"){p.style.display="none";return}
  renderNotifPanel();p.style.display="block";
}
function closeNotifPanel(){const p=document.getElementById("notifPanel");if(p)p.style.display="none"}
function renderNotifPanel(){
  const p=document.getElementById("notifPanel");if(!p)return;
  const read=notifRead();const items=notifItems();
  p.innerHTML=`<div class="notif-head"><b>🔔 ${t("notifications")}</b><button class="linklike" onclick="markAllNotifRead()">${t("markAllRead")}</button></div>`+
   (items.length?items.map(n=>`<button class="notif-item ${read.includes(n.id)?"read":""}" onclick="openNotif('${n.id}','${n.view}'${n.arg!==undefined&&n.arg!==null?",'"+n.arg+"'":""})"><span class="notif-ic">${n.icon}</span><span class="notif-txt">${n.title?`<b>${esc(n.title)}</b><br>`:""}${esc(n.text)}</span><span class="tagline">${esc(n.time)}</span></button>`).join(""):`<p class="tagline">${t("noNotifications")}</p>`)+
   `<div class="notif-head" style="border-top:1px solid #2c2c2c;border-bottom:none"><button class="linklike" onclick="closeNotifPanel();go('notificacoes')">${t("notifAll")} →</button></div>`;
}
function openNotif(id,view,arg){
  const read=notifRead();if(!read.includes(id)){read.push(id);save(LS.notif,read)}
  closeNotifPanel();updateNotifBadge();renderNotifPanel();
  if(view==="pedido")arg=parseInt(arg,10);
  go(view,arg);
}
function vNotifs(){
  const read=notifRead();const items=notifItems();
  return `<section class="view active"><button class="btn ghost small" onclick="go('conta')">${t("back")}</button>
  <h2 class="sec" style="margin-top:12px">🔔 ${t("notifications")}</h2>
  <p class="lead">${items.filter(n=>!read.includes(n.id)).length} não lida(s) · ${items.length} no total.</p>
  <div class="row"><button class="btn ghost small" onclick="markAllNotifRead();render()">${t("markAllRead")}</button></div>
  <div class="box">${items.length?items.map(n=>`<button class="notif-item ${read.includes(n.id)?"read":""}" style="border-bottom:1px solid #262626" onclick="openNotif('${n.id}','${n.view}'${n.arg!==undefined&&n.arg!==null?",'"+n.arg+"'":""})"><span class="notif-ic">${n.icon}</span><span class="notif-txt">${n.title?`<b>${esc(n.title)}</b><br>`:""}${esc(n.text)}</span><span class="tagline">${esc(n.time)}</span></button>`).join(""):`<p class="tagline">${t("noNotifications")}</p>`}</div></section>`;
}
function markAllNotifRead(){
  save(LS.notif,notifItems().map(n=>n.id));updateNotifBadge();renderNotifPanel();
}
document.addEventListener("click",e=>{const p=document.getElementById("notifPanel");const b=document.getElementById("notifBtn");if(p&&p.style.display==="block"&&!p.contains(e.target)&&e.target!==b&&!b.contains(e.target))p.style.display="none"});
/* ================= MODAL DE PERFIL / INIT ================= */
function openProfileModal(){const o=document.getElementById("profileOpts");
  o.innerHTML=PROFILES.map(p=>`<button class="profile-opt" onclick="setProfile('${p.id}');closeProfileModal()"><b>${p[state.lang]||p.pt}</b> — ${esc(p.desc)}</button>`).join("");
  document.getElementById("profileModal").classList.add("open")}
function closeProfileModal(){document.getElementById("profileModal").classList.remove("open")}
document.getElementById("langSel").value=state.lang;
render();
openHashLink();
/* ================= PWA (LOTE C, item 9) — instalar como aplicativo ================= */
let deferredInstallPrompt=null;
function isIOS(){return /iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1)}
function isStandalone(){return window.matchMedia("(display-mode: standalone)").matches||navigator.standalone===true}
function registerServiceWorker(){
  if(!("serviceWorker" in navigator))return;
  if(location.protocol!=="http:"&&location.protocol!=="https:")return;
  window.addEventListener("load",()=>{
    navigator.serviceWorker.register("sw.js").catch(()=>{/* falha silenciosa: o app segue normal, só sem offline */});
  });
}
function setupInstallPrompt(){
  const btn=document.getElementById("installBtn");if(!btn)return;
  if(isStandalone())return; /* já instalado: nada a mostrar */
  if(isIOS()){ /* iOS não tem beforeinstallprompt: mostra a dica em vez do botão */
    const tip=document.getElementById("iosInstallTip");
    if(tip){tip.style.display="flex";const txt=document.getElementById("iosInstallTipTxt");if(txt)txt.textContent=t("installIosTip")}
    return;
  }
  window.addEventListener("beforeinstallprompt",e=>{
    e.preventDefault();deferredInstallPrompt=e;
    btn.style.display="inline-block";
  });
  window.addEventListener("appinstalled",()=>{
    deferredInstallPrompt=null;btn.style.display="none";toast(t("installOk"));
  });
}
async function promptInstall(){
  const btn=document.getElementById("installBtn");
  if(!deferredInstallPrompt||typeof deferredInstallPrompt.prompt!=="function"){toast(t("installLater"));return}
  deferredInstallPrompt.prompt();
  let outcome="dismissed";
  try{const choice=await deferredInstallPrompt.userChoice;outcome=choice.outcome}catch(e){}
  deferredInstallPrompt=null;
  if(btn)btn.style.display="none";
  if(outcome==="accepted")toast(t("installOk"));
}
function dismissIosTip(){const tip=document.getElementById("iosInstallTip");if(tip)tip.style.display="none"}
registerServiceWorker();
setupInstallPrompt();
