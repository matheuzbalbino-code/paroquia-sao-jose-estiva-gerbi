export type Curiosidade = {
  id: string;
  titulo: string;
  conteudo: string;
  categoria:
    | "liturgia"
    | "cores-liturgicas"
    | "santos"
    | "historia"
    | "simbolos"
    | "devoções"
    | "sacramentos";
};

export const curiosidades: Curiosidade[] = [
  {
    id: "1",
    titulo: "A Origem do Dízimo",
    conteudo: "O conceito de dar 10% dos rendimentos data dos tempos do Antigo Testamento, quando Abraão oferecia um décimo de tudo ao rei Melquisedeque (Gn 14:20). Na Nova Aliança, a prática se torna um ato de fé e gratidão.",
    categoria: "historia",
  },
  {
    id: "2",
    titulo: "O Significado das Cores Litúrgicas",
    conteudo: "As cores das vestes sacerdotais e do altar não são apenas decorativas. Elas comunicam o tempo litúrgico: branco para festas e alegria, vermelho para o Espírito Santo e martírios, verde para o tempo comum, roxo para penitência e preparação.",
    categoria: "cores-liturgicas",
  },
  {
    id: "3",
    titulo: "São José no Evangelho",
    conteudo: "São José é mencionado nos Evangelhos de Mateus e Lucas como um homem justo, carpinteiro e esposo da Virgem Maria. Embora não tenha palavras registradas na Bíblia, sua obediência e proteção a Jesus são exemplos de fé silenciosa.",
    categoria: "santos",
  },
  {
    id: "4",
    titulo: "A Liturgia das Horas",
    conteudo: "Também conhecida como Ofício Divino, é a oração oficial da Igreja, composta por salmos, hinos e leituras. Os padres a rezam em comunidade, marcando os momentos do dia com Deus, desde o amanhecer até o repouso noturno.",
    categoria: "liturgia",
  },
  {
    id: "5",
    titulo: "O Coração de Jesus",
    conteudo: "A devoção ao Sagrado Coração de Jesus surgiu no século XVII, promovida por Santa Maria Madalena da Cruz. Representa o amor infinito de Deus pela humanidade, simbolizado pelo coração ensanguentado e coroado de espinhos.",
    categoria: "devoções",
  },
  {
    id: "6",
    titulo: "Pão e Vinho na Eucaristia",
    conteudo: "Na Última Ceia, Jesus instituiu a Eucaristia usando pão e vinho, dizendo: 'Isso é o meu corpo' e 'Isso é o meu sangue'. Desde então, a Igreja celebra o Memorial da Morte do Senhor toda domingos e dias festivos.",
    categoria: "liturgia",
  },
  {
    id: "7",
    titulo: "A Imaculada Conceição",
    conteudo: "Definida dogmaticamente em 1854 pelo Papa Pio IX, a doutrina ensina que Maria foi concebida sem mancha original, desde o primeiro instante da sua existência, preparada para ser a Mãe de Deus.",
    categoria: "cores-liturgicas",
  },
  {
    id: "8",
    titulo: "Os Santos Anjos",
    conteudo: "A Igreja ensina que cada fiel tem um anjo da guarda designado por Deus para protegê-lo e conduzi-lo à salvação. São Miguel Arcanjo é o protetor supremo contra as forças do mal.",
    categoria: "devoções",
  },
  {
    id: "9",
    titulo: "A Cruz e sua Simbologia",
    conteudo: "A cruz é o símbolo central da fé cristã, representando o sacrifício de Cristo pela humanidade. A cruz latina é a mais comum em igrejas, lembrando o madeiro do Calvário.",
    categoria: "simbolos",
  },
  {
    id: "10",
    titulo: "Quaresma e Páscoa",
    conteudo: "A Quaresma de 40 dias simboliza o tempo que Jesus passou no deserto, jejuando e sendo tentado pelo diabo. O Domingo de Páscoa celebra a Ressurreição, o maior mistério da fé cristã.",
    categoria: "liturgia",
  },
  {
    id: "11",
    titulo: "Batismo na Igreja",
    conteudo: "O Batismo é o primeiro dos sete sacramentos, lavando o pecado original e incorporando o novo crente ao corpo de Cristo.",
    categoria: "sacramentos",
  },
  {
    id: "12",
    titulo: "Os Mistérios do Rosário",
    conteudo: "O Rosário contempla 20 mistérios divididos em quatro grupos: Alegres, Dolorosos, Gloriosos e Luzes.",
    categoria: "devoções",
  },
  {
    id: "13",
    titulo: "A Fogueira de Páscoa",
    conteudo: "Na Vigília Pascal, a Fogueira de Páscoa é acesa ao entardecer do Sábado Santo, simbolizando Cristo, Luz do Mundo.",
    categoria: "liturgia",
  },
  {
    id: "14",
    titulo: "São João Batista",
    conteudo: "Precursor de Jesus, São Batista batizava no rio Jordão, anunciando a vinda do Messias.",
    categoria: "santos",
  },
  {
    id: "15",
    titulo: "A Medalha Milagrosa",
    conteudo: "Revelada a Santa Catarina Labouré em 1830, a medalha traz a imagem de Maria com a legenda de proteção.",
    categoria: "devoções",
  },
  {
    id: "16",
    titulo: "A Ascensão de Jesus",
    conteudo: "Quarenta dias após a Ressurreição, Jesus ascendeu ao céu diante dos discípulos.",
    categoria: "liturgia",
  },
  {
    id: "17",
    titulo: "O Terço dos Homens",
    conteudo: "Uma versão simplificada do Rosário, com 5 mistérios, criado para homens que querem viver uma vida de oração.",
    categoria: "devoções",
  },
  {
    id: "18",
    titulo: "A Corpus Christi",
    conteudo: "Corpo de Cristo é a solenidade que celebra a presença real de Jesus na Eucaristia.",
    categoria: "liturgia",
  },
  {
    id: "19",
    titulo: "São Pedro e São Paulo",
    conteudo: "Os dois pilares da Igreja foram martirizados em Roma em 29 d.C.",
    categoria: "santos",
  },
  {
    id: "20",
    titulo: "A Via Sacra",
    conteudo: "A Via Sacra são 14 estações que meditam o caminho de Jesus da condenação à sepultura.",
    categoria: "devoções",
  },
  {
    id: "21",
    titulo: "A Anunciação",
    conteudo: "Recorda-se quando o Arcanjo Gabriel disse a Maria que ela seria a Mãe do Salvador.",
    categoria: "liturgia",
  },
  {
    id: "22",
    titulo: "Os Óleos Santos",
    conteudo: "Os óleos do crisma, catecúmeno e dos enfermos são consagrados pelo bispo na Quinta-Feira Santa.",
    categoria: "sacramentos",
  },
  {
    id: "23",
    titulo: "A Festa de Todos os Santos",
    conteudo: "Em 1º de novembro, a Igreja celebra todos os santos conhecidos e desconhecidos.",
    categoria: "liturgia",
  },
  {
    id: "24",
    titulo: "A Benção dos Enfermos",
    conteudo: "O sacramento da Unção dos Enfermos utiliza óleo sagrado para trazer conforto e paz.",
    categoria: "sacramentos",
  },
];