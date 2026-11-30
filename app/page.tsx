"use client";

import { dadosParoquia } from "@/src/data/paroquia";
import { curiosidades } from "@/src/data/curiosidades";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Calendar,
  Shield,
  MessageCircle,
  MapPin,
  Sparkles,
  TrendingUp,
  Gift,
  Globe,
  Users,
  Heart,
  Star,
  Church,
} from "lucide-react";

const colors = {
  background: "#FAF8F5",
  foreground: "#2C2621",
  foregroundLight: "#6B6B6E",
  primary: "#1E3A5F",
  accent: "#B8860B",
  border: "#E6DFD3",
  adventPurple: "#2B1B4A",
  adventGold: "#C9A845",
  adventCandleLit: "#FFD700",
  adventCandleUnlit: "#5A3D6E",
};

// O site considera hoje como 30 de novembro de 2026.
// O Advento de 2026 começa no domingo, 29 de novembro.
const adventStartDate = new Date("2026-11-29").getTime();

const adventCandles = [
  { week: 1, label: "1ª Semana", color: colors.adventPurple, lit: false, theme: "Vigilância e Esperança" },
  { week: 2, label: "2ª Semana", color: colors.adventPurple, lit: false, theme: "Preparação e Arrependimento" },
  { week: 3, label: "3ª Semana", color: colors.adventGold, lit: false, theme: "Alegria (Gaudete)" },
  { week: 4, label: "4ª Semana", color: colors.adventPurple, lit: false, theme: "Amor e Anunciação" },
];

function getAdventState() {
  const now = typeof window !== 'undefined' ? new Date().getTime() : adventStartDate;
  const diffDays = Math.floor((now - adventStartDate) / (1000 * 60 * 60 * 24));

  let state = {
    adventWeek: 1,
    mode: "comum",
    candles: [...adventCandles],
    currentTheme: adventCandles[0].theme,
  };

  if (diffDays >= 26) { // 25 de Dezembro em diante
    state.mode = "natal";
    state.candles = adventCandles.map(c => ({ ...c, lit: true }));
  } else if (diffDays >= 0) {
    const week = Math.min(Math.floor(diffDays / 7) + 1, 4);
    state.adventWeek = week;
    state.currentTheme = adventCandles[week - 1].theme;
    state.candles = adventCandles.map((c, i) => ({
      ...c,
      lit: i < week,
    }));
  }
  return state;
}

export default function HomePage() {
  const [curiosidadeAleatoria, setCuriosidadeAleatoria] = useState<any>(null);
  const [adventState, setAdventState] = useState({
    adventWeek: 1,
    mode: "comum",
    candles: adventCandles,
    currentTheme: adventCandles[0].theme,
  });
  const [contadorGallo, setContadorGallo] = useState("Carregando...");

  useEffect(() => {
    if (curiosidades.length > 0) {
      const aleatoria = curiosidades[Math.floor(Math.random() * curiosidades.length)];
      setCuriosidadeAleatoria(aleatoria);
    }
    setAdventState(getAdventState());

    function updateContador() {
      const now = new Date().getTime();
      const natal = new Date(new Date().getFullYear(), 11, 24, 18, 0, 0).getTime();
      const diff = natal - now;
      if (diff > 0) {
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const mins = Math.floor((diff / (1000 * 60)) % 60);
        setContadorGallo(`${days}d ${hours}h ${mins}m`);
      } else {
        setContadorGallo("Missa do Galo!");
      }
    }

    updateContador();
    const timer = setInterval(updateContador, 60000);
    return () => clearInterval(timer);
  }, []);

  const pastorais = [
    {
      titulo: "Catequese",
      descricao: "Acompanhamento da formação cristã de crianças e adolescentes, encontros semanais e preparação para sacramentos.",
      whatsappMsg: "Olá! Gostaria de informações sobre a Catequese da Paróquia São José.",
      Icon: Users,
    },
    {
      titulo: "Liturgia & Canto",
      descricao: "Preparação das celebrações litúrgicas, escolha de hinos, coordenação de cantores e equipe de leitores.",
      whatsappMsg: "Olá! Gostaria de informações sobre Liturgia e Canto da Paróquia São José.",
      Icon: Sparkles,
    },
    {
      titulo: "Pastoral Familiar",
      descricao: "Apoio e encontros para famílias, momentos de reflexão conjugal e acolhimento em momentos de crise.",
      whatsappMsg: "Olá! Gostaria de informações sobre a Pastoral Familiar da Paróquia São José.",
      Icon: Heart,
    },
    {
      titulo: "Grupo de Jovens",
      descricao: "Encontros de juventude, retiros, atividades sociais e formação espiritual para jovens e jovens-adultos.",
      whatsappMsg: "Olá! Gostaria de informações sobre o Grupo de Jovens da Paróquia São José.",
      Icon: Star,
    },
    {
      titulo: "Dízimo & Ação Social",
      descricao: "Orientação sobre a prática do dízimo e doações, além do trabalho dos Vicentinos com os mais necessitados.",
      whatsappMsg: "Olá! Gostaria de informações sobre Dízimo e Ação Social da Paróquia São José.",
      Icon: Gift,
    },
    {
      titulo: "Sociedade São Vicente",
      descricao: "Acolhida e assistência às famílias em situação de vulnerabilidade, arrecadação de alimentos e cestas básicas.",
      whatsappMsg: "Olá! Gostaria de informações sobre a Sociedade de São Vicente de Paulo da Paróquia São José.",
      Icon: Church,
    },
  ];

  return (
    <main
      style={{
        backgroundColor: colors.background,
        color: colors.foreground,
      }}
      className="min-h-screen"
    >
      {/* ============ HERO: FACHADA E COROA DO ADVENTO ============ */}
      <section className="relative pt-12 pb-20 px-6 max-w-[1400px] mx-auto overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* Lado esquerdo: Títulos e Imagem da Fachada */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[color:var(--accent,#B8860B)]/10 text-[color:var(--accent,#B8860B)] text-xs font-bold uppercase tracking-[0.2em] mb-2 w-fit">
                <span>Diocese de São João da Boa Vista</span>
              </div>

              <h1 className="text-5xl md:text-7xl font-serif font-bold tracking-tight text-[color:var(--primary,#1E3A5F)] leading-[1.05]">
                Paróquia <br />
                <span className="text-[color:var(--accent,#B8860B)]">São José</span>
              </h1>

              <p className="text-xl md:text-2xl font-serif text-[color:var(--foreground-light,#6B6B6E)] max-w-xl italic">
                "Estiva Gerbi — Um povo de fé sob a proteção de São José."
              </p>
            </div>

            {/* Imagem da Fachada com Moldura Elegante */}
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-[color:var(--accent,#B8860B)]/20 to-transparent rounded-[2.5rem] blur opacity-25 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
              <div className="relative h-[300px] md:h-[450px] w-full rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white">
                <Image
                  src="/paroquia-fachada.jpg"
                  alt="Fachada da Paróquia São José"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
                <div className="absolute bottom-6 left-8 flex items-center gap-3 text-white">
                  <MapPin className="h-5 w-5 text-[color:var(--accent,#B8860B)]" />
                  <span className="font-medium drop-shadow-md">Praça da Matriz, Estiva Gerbi - SP</span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-5 pt-4">
              <Link
                href="/horarios"
                className="inline-flex items-center gap-3 bg-[color:var(--primary,#1E3A5F)] text-white px-8 py-4 rounded-2xl font-bold shadow-xl hover:shadow-[color:var(--primary,#1E3A5F)]/20 hover:-translate-y-0.5 transition-all min-h-[56px]"
              >
                <Calendar className="h-5 w-5" /> Horários de Missas
              </Link>
              <a
                href="https://wa.me/551938689502?text=Olá!%20Gostaria%20de%20falar%20com%20a%20secretaria%20da%20Paróquia%20São%20José."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-white text-[color:var(--primary,#1E3A5F)] border-2 border-[color:var(--border,#E6DFD3)] px-8 py-4 rounded-2xl font-bold shadow-sm hover:border-[color:var(--primary,#1E3A5F)] hover:-translate-y-0.5 transition-all min-h-[56px]"
              >
                <MessageCircle className="h-5 w-5 text-green-600" /> WhatsApp Secretaria
              </a>
            </div>
          </div>

          {/* Lado direito: Coroa do Advento e Contador */}
          <div className="lg:col-span-5">
            <div className="bg-white p-8 md:p-10 rounded-[3rem] shadow-2xl border border-[color:var(--border,#E6DFD3)] text-center relative overflow-hidden">
              {/* Badge de Natal */}
              <div className="absolute top-6 right-6 bg-amber-50 text-amber-700 text-[10px] px-3 py-1.5 rounded-full font-bold uppercase tracking-wider flex items-center gap-1.5 border border-amber-100 shadow-sm">
                <Star className="h-3 w-3 fill-amber-500 text-amber-500" />
                <span>Natal: {contadorGallo}</span>
              </div>

              <div className="mb-8 mt-4">
                <h2 className="text-2xl md:text-3xl font-serif font-bold text-[color:var(--primary,#1E3A5F)] mb-2">
                  Coroa do Advento
                </h2>
                <p className="text-sm text-[color:var(--foreground-light,#6B6B6E)] font-medium">
                  Tempo de espera, vigilância e esperança.
                </p>
              </div>

              {/* Coroa do Advento SVG Detalhada */}
              <div className="relative h-[240px] flex items-center justify-center mb-8">
                {/* Ramos Verdes (Base da Coroa) */}
                <svg viewBox="0 0 200 200" className="absolute w-full h-full opacity-10 drop-shadow-lg">
                   <circle cx="100" cy="100" r="80" fill="none" stroke="#064e3b" strokeWidth="20" strokeDasharray="10 5" />
                </svg>

                <div className="flex justify-center items-end gap-6 relative z-10 h-48">
                  {adventState.candles.map((candle, idx) => (
                    <div key={idx} className="flex flex-col items-center group">
                      {/* Chama e Pavio */}
                      <div className="h-10 flex flex-col items-center justify-end mb-1">
                        {candle.lit ? (
                          <div className="relative">
                            <div className="w-4 h-8 bg-gradient-to-t from-amber-600 via-amber-400 to-yellow-200 rounded-full animate-pulse blur-[1px] shadow-[0_0_15px_rgba(245,158,11,0.8)]" />
                            <div className="absolute top-1 left-1/2 -translate-x-1/2 w-1.5 h-3 bg-white/40 rounded-full blur-[2px]" />
                          </div>
                        ) : (
                          <div className="w-0.5 h-3 bg-gray-400 rounded-full" /> // Pavio
                        )}
                      </div>
                      {/* Corpo da Vela */}
                      <div
                        className="w-10 rounded-t-xl transition-all duration-700 flex flex-col items-center justify-start pt-3 shadow-lg border-x border-t border-black/5"
                        style={{
                          height: `${100 + (idx === 2 ? 15 : idx * 5)}px`,
                          background: candle.lit
                            ? `linear-gradient(180deg, ${candle.color} 0%, ${candle.color}dd 100%)`
                            : `linear-gradient(180deg, #e2e8f0 0%, #cbd5e1 100%)`,
                          transform: candle.lit ? 'scale(1.05)' : 'scale(1)',
                        }}
                      >
                         <span className={`text-[10px] font-black uppercase tracking-tighter ${candle.lit ? 'text-white/80' : 'text-gray-400'}`}>
                           {idx + 1}ª
                         </span>
                         {candle.lit && (
                           <div className="w-full h-1 mt-2 bg-white/10 blur-[2px]" />
                         )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Laço Dourado Estilizado */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-[color:var(--accent,#B8860B)] flex items-center gap-1 opacity-80">
                   <div className="w-8 h-4 border-2 border-current rounded-full" />
                   <div className="w-3 h-3 bg-current rounded-full" />
                   <div className="w-8 h-4 border-2 border-current rounded-full" />
                </div>
              </div>

              <div className="space-y-2 p-4 rounded-2xl bg-slate-50 border border-slate-100">
                <p className="text-sm font-bold text-[color:var(--primary,#1E3A5F)] uppercase tracking-wide">
                  {adventState.mode === "natal"
                    ? "Feliz Natal! Luz do Mundo."
                    : `${adventState.adventWeek}ª Semana do Advento`}
                </p>
                <p className="text-xs font-medium text-[color:var(--accent,#B8860B)] italic">
                  {adventState.mode === "natal"
                    ? "O Verbo se fez carne e habitou entre nós."
                    : adventState.currentTheme}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ PAINEL RÁPIDO / ACESSO AOS SACRAMENTOS ============ */}
      <section className="px-6 max-w-[1400px] mx-auto mb-24">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {[
            { label: "Horários", href: "/horarios", icon: Calendar, desc: "Missas e Confissões" },
            { label: "Curiosidades", href: "/curiosidades", icon: Sparkles, desc: "Formação Católica" },
            { label: "Sacramentos", href: "/sacramentos", icon: Shield, desc: "Batismo, Crisma..." },
            { label: "Dízimo", href: "/dizimo", icon: Heart, desc: "Oferta e Gratidão" },
          ].map((item, i) => (
            <Link
              key={i}
              href={item.href}
              className="group bg-white p-6 rounded-[2rem] shadow-sm border border-[color:var(--border,#E6DFD3)] hover:border-[color:var(--primary,#1E3A5F)] hover:shadow-xl transition-all flex flex-col items-center text-center"
            >
              <div className="w-14 h-14 rounded-2xl bg-[color:var(--primary,#1E3A5F)]/5 text-[color:var(--primary,#1E3A5F)] flex items-center justify-center mb-4 group-hover:bg-[color:var(--primary,#1E3A5F)] group-hover:text-white transition-colors duration-500">
                <item.icon className="h-7 w-7" />
              </div>
              <h3 className="font-serif font-bold text-lg text-[color:var(--primary,#1E3A5F)] mb-1">
                {item.label}
              </h3>
              <p className="text-[10px] uppercase tracking-wider font-bold text-[color:var(--foreground-light,#6B6B6E)] group-hover:text-[color:var(--accent,#B8860B)] transition-colors">
                {item.desc}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* ============ SEÇÃO VIDA PAROQUIAL & PASTORAIS ============ */}
      <section className="px-6 max-w-[1400px] mx-auto mb-28">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
             <div className="flex items-center gap-3 text-[color:var(--accent,#B8860B)] font-bold uppercase tracking-widest text-xs mb-3">
               <div className="w-8 h-[2px] bg-current" />
               <span>Comunidade em Ação</span>
             </div>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-[color:var(--primary,#1E3A5F)]">
              Vida Paroquial & Pastorais
            </h2>
          </div>
          <p className="text-[color:var(--foreground-light,#6B6B6E)] max-w-sm text-sm font-medium italic">
            "Onde dois ou mais estiverem reunidos em meu nome, eu estarei no meio deles."
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {pastorais.map((pastoral, idx) => {
            const { Icon } = pastoral;
            return (
              <div
                key={idx}
                className="group bg-white p-8 rounded-[2.5rem] shadow-sm border border-[color:var(--border,#E6DFD3)] flex flex-col justify-between hover:shadow-2xl transition-all duration-500 hover:-translate-y-1"
              >
                <div>
                  <div className="w-14 h-14 rounded-2xl bg-[color:var(--accent,#B8860B)]/10 text-[color:var(--accent,#B8860B)] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Icon className="h-7 w-7" />
                  </div>
                  <h3 className="font-serif font-bold text-xl text-[color:var(--primary,#1E3A5F)] mb-3">
                    {pastoral.titulo}
                  </h3>
                  <p className="text-sm text-[color:var(--foreground-light,#6B6B6E)] leading-relaxed mb-8">
                    {pastoral.descricao}
                  </p>
                </div>
                <a
                  href={`https://wa.me/551938689502?text=${encodeURIComponent(pastoral.whatsappMsg)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full text-center py-4 px-6 rounded-2xl bg-[color:var(--primary,#1E3A5F)] text-white text-sm font-bold shadow-lg hover:opacity-95 transition-all flex items-center justify-center gap-2"
                >
                  <MessageCircle className="h-4 w-4" /> Saber mais
                </a>
              </div>
            );
          })}
        </div>
      </section>

      {/* ============ CURIOSIDADE & PÁROCO ============ */}
      <section className="px-6 max-w-[1400px] mx-auto mb-28">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Lado do Pároco com Foto Real */}
          <div className="flex flex-col md:flex-row gap-8 items-center md:items-start bg-white p-8 rounded-[3rem] border border-[color:var(--border,#E6DFD3)] shadow-sm">
            <div className="relative w-48 h-64 md:w-56 md:h-72 shrink-0 rounded-[2rem] overflow-hidden border-4 border-white shadow-xl">
               <Image
                src="/padre-anderson.jpg"
                alt="Padre Anderson Ricardo"
                fill
                className="object-cover"
               />
            </div>
            <div className="space-y-4 text-center md:text-left">
              <div className="space-y-1">
                <h2 className="text-2xl md:text-3xl font-serif font-bold text-[color:var(--primary,#1E3A5F)]">
                  Nosso Pároco
                </h2>
                <p className="text-[color:var(--accent,#B8860B)] font-bold text-lg">
                  {dadosParoquia.padre.nome}
                </p>
              </div>
              <p className="text-sm text-[color:var(--foreground,#2C2621)] leading-relaxed italic">
                "Conduzindo a Paróquia São José com zelo pastoral e dedicação, unindo a comunidade no amor de Cristo."
              </p>
              <div className="flex flex-wrap gap-3 justify-center md:justify-start pt-2">
                <a
                  href={dadosParoquia.padre.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-red-600 text-white text-xs font-bold hover:bg-red-700 transition-colors"
                >
                  <Globe className="h-3.5 w-3.5" /> YouTube
                </a>
                <a
                  href={`https://instagram.com/${dadosParoquia.instagram.replace('@', '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-tr from-purple-600 to-pink-500 text-white text-xs font-bold hover:opacity-90 transition-opacity"
                >
                  <Globe className="h-3.5 w-3.5" /> Instagram
                </a>
              </div>
            </div>
          </div>

          {/* Lado das Curiosidades */}
          <div className="bg-[color:var(--primary,#1E3A5F)] p-10 md:p-12 rounded-[3rem] shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16 blur-2xl" />

            <div className="relative z-10 space-y-6">
              <div className="flex items-center gap-3 text-[color:var(--accent,#B8860B)]">
                 <Sparkles className="h-6 w-6" />
                 <h3 className="text-xl font-serif font-bold text-white uppercase tracking-widest">
                  Você Sabia?
                </h3>
              </div>

              {curiosidadeAleatoria ? (
                <div className="space-y-8">
                  <p className="text-lg md:text-xl text-white/90 leading-relaxed font-serif italic">
                    "{curiosidadeAleatoria.conteudo}"
                  </p>
                  <Link
                    href="/curiosidades"
                    className="inline-flex items-center gap-3 text-[color:var(--accent,#B8860B)] font-bold hover:text-white transition-colors group"
                  >
                    <TrendingUp className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                    <span>Explorar mais curiosidades</span>
                  </Link>
                </div>
              ) : (
                <p className="text-white/60 italic">Carregando formação...</p>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
