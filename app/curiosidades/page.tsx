"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Search as SearchIcon, Sparkles, TrendingUp, X as XIcon } from "lucide-react";

// Cores
const primaryColor = "var(--primary, #1E3A5F)";

// 24 curiosidades
const curiosidades: any[] = [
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

const categoriasCuriosidades = [
  { value: "all", label: "Todas as curiosidades" },
  { value: "liturgia", label: "Liturgia" },
  { value: "cores-liturgicas", label: "Cores Litúrgicas" },
  { value: "santos", label: "Santos" },
  { value: "historia", label: "História da Igreja" },
  { value: "simbolos", label: "Símbolos Sacros" },
  { value: "devoções", label: "Devoções" },
  { value: "sacramentos", label: "Sacramentos" },
];

export default function CuriosidadesPage() {
  const [categoriasSelecionadas, setCategoriasSelecionadas] = useState<string[]>(["all"]);
  const [busca, setBusca] = useState("");
  const [curiosidadeSelecionada, setCuriosidadeSelecionada] = useState<any>(null);
  const [modoAleatorio, setModoAleatorio] = useState(false);

  // Efeito para o modo aleatório
  useEffect(() => {
    if (modoAleatorio) {
      const timeout = setTimeout(() => {
        const aleatoria = curiosidades[Math.floor(Math.random() * curiosidades.length)];
        setCuriosidadeSelecionada(aleatoria);
        setModoAleatorio(false);
      }, 1000);
      return () => clearTimeout(timeout);
    }
  }, [modoAleatorio]);

  // Filtrar curiosidades
  const filtradas = curiosidades.filter(c => {
    const matchCategoria = categoriasSelecionadas.includes("all")
      || categoriasSelecionadas.includes(c.categoria);
    const matchBusca = c.titulo.toLowerCase().includes(busca.toLowerCase()) ||
                       c.conteudo.toLowerCase().includes(busca.toLowerCase());
    return matchCategoria && matchBusca;
  });

  return (
    <main className="max-w-[1600px] mx-auto px-6 py-12">
      {/* Hero */}
      <section className="mb-16">
        <div className="bg-white p-8 md:p-12 rounded-xl shadow-sm border border-[color:var(--border,#E6DFD3)] max-w-3xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold tracking-tighter mb-4" style={{ color: primaryColor }}>
            Curiosidades da Fé
          </h1>
          <p className="text-lg text-[color:var(--fg,#2C2621)] leading-relaxed">
            Aprofunde-se no conhecimento das tradições, história e liturgia da nossa Igreja.
          </p>
        </div>
      </section>

      {/* Filtros */}
      <section className="mb-16">
        <div className="bg-white p-6 md:p-8 rounded-xl shadow-sm border border-[color:var(--border,#E6DFD3)]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-wider mb-4" style={{ color: primaryColor }}>Por categoria</h2>
              <div className="flex flex-wrap gap-2">
                {categoriasCuriosidades.map((cat) => (
                  <button
                    key={cat.value}
                    onClick={() => {
                      if (cat.value === "all") {
                        setCategoriasSelecionadas(["all"]);
                      } else {
                        const newCats = categoriasSelecionadas.filter(c => c !== "all");
                        if (newCats.includes(cat.value)) {
                          const filtered = newCats.filter(c => c !== cat.value);
                          setCategoriasSelecionadas(filtered.length === 0 ? ["all"] : filtered);
                        } else {
                          setCategoriasSelecionadas([...newCats, cat.value]);
                        }
                      }
                    }}
                    className={`px-4 py-2 rounded-full border text-sm transition-colors ${
                      categoriasSelecionadas.includes(cat.value)
                        ? "bg-[color:var(--primary,#1E3A5F)] text-white border-transparent"
                        : "border-[color:var(--border,#E6DFD3)] text-[color:var(--fg,#2C2621)] hover:border-[color:var(--primary,#1E3A5F)]"
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-sm font-semibold uppercase tracking-wider mb-4" style={{ color: primaryColor }}>Buscar</h2>
              <div className="relative">
                <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-[color:var(--fg-light,#6B6B6E)]" />
                <input
                  type="text"
                  value={busca}
                  onChange={(e) => setBusca(e.target.value)}
                  placeholder="Busque por título ou conteúdo..."
                  className="w-full pl-12 pr-4 py-3 rounded-full border border-[color:var(--border,#E6DFD3)] focus:border-[color:var(--primary,#1E3A5F)] outline-none transition-colors"
                />
              </div>
            </div>
          </div>

          <div className="flex justify-center">
            <button
              onClick={() => setModoAleatorio(true)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[color:var(--primary,#1E3A5F)] text-[color:var(--primary,#1E3A5F)] font-medium hover:bg-[color:var(--primary,#1E3A5F)] hover:text-white transition-all"
            >
              <Sparkles className={`h-5 w-5 ${modoAleatorio ? "animate-spin" : ""}`} />
              {modoAleatorio ? "Sorteando..." : "Curiosidade Aleatória"}
            </button>
          </div>
        </div>
      </section>

      {/* Resultados */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtradas.map((cur) => (
          <article
            key={cur.id}
            onClick={() => setCuriosidadeSelecionada(cur)}
            className="bg-white p-6 rounded-xl border border-[color:var(--border,#E6DFD3)] hover:border-[color:var(--primary,#1E3A5F)] transition-all cursor-pointer group"
          >
            <div className="text-xs uppercase font-bold tracking-widest text-[color:var(--accent,#B8860B)] mb-3">
              {cur.categoria}
            </div>
            <h3 className="text-xl font-serif font-bold mb-3 group-hover:text-[color:var(--primary,#1E3A5F)] transition-colors">
              {cur.titulo}
            </h3>
            <p className="text-[color:var(--fg,#2C2621)] text-sm line-clamp-3 leading-relaxed">
              {cur.conteudo}
            </p>
          </article>
        ))}
      </section>

      {/* Modal Detalhe */}
      {curiosidadeSelecionada && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white w-full max-w-2xl rounded-2xl p-8 md:p-12 relative shadow-2xl">
            <button
              onClick={() => setCuriosidadeSelecionada(null)}
              className="absolute top-6 right-6 p-2 text-[color:var(--fg-light,#6B6B6E)] hover:text-[color:var(--fg,#2C2621)] transition-colors"
            >
              <XIcon className="h-6 w-6" />
            </button>
            <div className="text-xs uppercase font-bold tracking-widest text-[color:var(--accent,#B8860B)] mb-4">
              {curiosidadeSelecionada.categoria}
            </div>
            <h2 className="text-3xl font-serif font-bold mb-6" style={{ color: primaryColor }}>
              {curiosidadeSelecionada.titulo}
            </h2>
            <p className="text-lg text-[color:var(--fg,#2C2621)] leading-relaxed">
              {curiosidadeSelecionada.conteudo}
            </p>
            <div className="mt-8 pt-8 border-t border-[color:var(--border,#E6DFD3)] flex justify-between items-center">
              <span className="text-sm text-[color:var(--fg-light,#6B6B6E)]">Paróquia São José - Estiva Gerbi</span>
              <TrendingUp className="h-5 w-5 text-[color:var(--primary,#1E3A5F)]" />
            </div>
          </div>
        </div>
      )}
    </main>
  );
}