// ============================================================
//  CONFIGURAÇÃO DO SITE — textos, local, Pix e presentes
//  Dica: no GitHub, abra este arquivo e clique no lápis (Edit)
//  Fotos → js/fotos.js · Programação e dress code → js/programa.js
// ============================================================
const CONFIG = {
  casal: {
    noiva: "Bárbara",
    noivo: "Gabriel",
    frase: "“Acima de tudo, porém, revistam-se do amor, que é o elo perfeito.” — Colossenses 3:14",
  },

  // Data e hora (horário de Brasília = -03:00)
  dataCasamento: "2027-04-11T12:30:00-03:00",

  // ---------------- PÁGINA "NOSSA HISTÓRIA" ----------------
  // As fotos dos capítulos ficam em js/fotos.js
  historia: {
    introducao:
      "Toda grande história começa com um encontro inesperado. A nossa começou assim — e de lá pra cá, cada capítulo nos trouxe até aqui.",
    capitulos: [
      { data: "Março de 2019", titulo: "O primeiro encontro",
        texto: "Conte aqui como vocês se conheceram: onde foi, quem viu quem primeiro, o que cada um pensou." },
      { data: "Dezembro de 2019", titulo: "O primeiro beijo",
        texto: "Aquele momento que mudou tudo. Pode ser divertido, emocionante ou desastroso — os convidados adoram detalhes!" },
      { data: "2022", titulo: "Nosso primeiro lar",
        texto: "A primeira casa, a primeira planta (ou pet!), as primeiras brigas sobre a louça." },
      { data: "Julho de 2025", titulo: "O pedido",
        texto: "Como foi o pedido? Onde, quem chorou mais, quem sabia do segredo?" },
    ],
    citacao: "E agora, o próximo capítulo a gente escreve com vocês.",
  },

  // ---------------- LOCAL ----------------
  eventos: [
    {
      titulo: "Cerimônia e recepção",
      hora: "12h30",
      local: "Buffet Capricho",
      endereco: "Av. Nova Cantareira, 4238 - Tucuruvi, São Paulo/SP",
      mapa: "https://www.google.com/maps/search/?api=1&query=Buffet+Capricho+Av.+Nova+Cantareira+4238+Tucuruvi+Sao+Paulo",
    },
  ],

  // Bloco "Informações" (o traje tem seção própria em js/programa.js)
  infos: [
    { titulo: "Data", texto: "Domingo, 11 de abril de 2027, às 12h30." },
    { titulo: "Local", texto: "Buffet Capricho - Tucuruvi, São Paulo/SP." },
    { titulo: "Confirme sua presença", texto: "Pelo formulário logo abaixo." },
  ],

  // ---------------- PIX (todos os presentes caem aqui) ----------------
  // ⚠️ TROQUE ANTES DE DIVULGAR O SITE
  pix: {
    chave: "seuemail@exemplo.com",     // CPF, e-mail, telefone (+5511...) ou chave aleatória
    nomeRecebedor: "GABRIEL MONTEIRO",  // até 25 caracteres
    cidade: "SAO PAULO",                // até 15 caracteres
  },

  // ---------------- LISTA DE PRESENTES ----------------
  presentes: {
    mensagem:
      "Sua presença é o nosso maior presente! Mas, se quiser nos mimar, escolha um item abaixo. O valor chega até nós via Pix e usamos com muito carinho no que ele representa.",
    categorias: [
      { nome: "Lua de mel", icone: "✈️" },
      { nome: "Casa nova", icone: "🏡" },
      { nome: "Experiências", icone: "🥂" },
      { nome: "Divertidos", icone: "😂" },
    ],
    // Campos: nome, valor, categoria (obrigatórios) · descricao · foto · emoji · destaque
    //         cota: true · cotasTotal / cotasRecebidas (barra de progresso; atualize à mão)
    itens: [
      { nome: "Passagens aéreas", descricao: "Ajude a gente a chegar ao destino dos sonhos.", valor: 200, categoria: "Lua de mel",
        emoji: "✈️", destaque: "Mais desejado", cota: true, cotasTotal: 20, cotasRecebidas: 0 },
      { nome: "Jantar à beira-mar", descricao: "Uma noite especial a dois na lua de mel.", valor: 350, categoria: "Lua de mel", emoji: "🍷" },
      { nome: "Passeio de barco", descricao: "Um dia inteiro navegando por praias paradisíacas.", valor: 480, categoria: "Lua de mel", emoji: "⛵" },
      { nome: "Diárias no hotel", descricao: "Cada cota é uma noite de descanso merecido.", valor: 300, categoria: "Lua de mel",
        emoji: "🏨", cota: true, cotasTotal: 7, cotasRecebidas: 0 },

      { nome: "Jogo de panelas", descricao: "Para os jantares que (prometemos) vamos cozinhar.", valor: 599, categoria: "Casa nova", emoji: "🍳" },
      { nome: "Geladeira", descricao: "A grande estrela da cozinha nova.", valor: 250, categoria: "Casa nova",
        emoji: "🧊", destaque: "Ajude com cotas", cota: true, cotasTotal: 16, cotasRecebidas: 0 },
      { nome: "Cafeteira espresso", descricao: "Combustível oficial das manhãs do casal.", valor: 899, categoria: "Casa nova", emoji: "☕" },
      { nome: "Jogo de cama premium", descricao: "Lençóis macios para noites tranquilas.", valor: 420, categoria: "Casa nova", emoji: "🛏️" },

      { nome: "Dia de spa para o casal", descricao: "Para relaxar depois de tanta organização.", valor: 550, categoria: "Experiências", emoji: "💆" },
      { nome: "Show surpresa", descricao: "Ingressos para o próximo show que a gente amar.", valor: 400, categoria: "Experiências", emoji: "🎶" },

      { nome: "Kit sobrevivência da noiva", descricao: "Chocolate, chá de camomila e paciência.", valor: 100, categoria: "Divertidos", emoji: "😅" },
      { nome: "Garantir o noivo pontual no altar", descricao: "Despertador, café e um amigo de plantão.", valor: 150, categoria: "Divertidos", emoji: "⏰" },
      { nome: "Primeira briga de casados", descricao: "Seguro contra discussões sobre o controle remoto.", valor: 80, categoria: "Divertidos", emoji: "📺" },
    ],
    valorLivre: { ativo: true, titulo: "Valor livre", descricao: "Prefere escolher o valor? Fique à vontade!", emoji: "💛" },
  },

  // URL do Google Apps Script (veja README). Deixe "" para testar sem planilha.
  googleScriptUrl: "",
};
