"use client";

import { dadosParoquia } from "@/src/data/paroquia";
import { curiosidades } from "@/src/data/curiosidades";
import { useState, useEffect } from "react";
import Link from "next/link";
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

const adventStartDate = new Date("2024-12-01").getTime();

const adventCandles = [
  { week: 1, label: "1ª Semana", color: colors.adventPurple, lit: false },
  { week: 2, label: "2ª Semana", color: colors.adventPurple, lit: false },
  { week: 3, label: "3ª Semana", color: colors.adventGold, lit: false },
  { week: 4, label: "4ª Semana", color: colors.adventPurple, lit: false },
];

function getAdventState() {
  const now = typeof window !== 'undefined' ? new Date().getTime() : adventStartDate;
  const diffDays = Math.floor((now - adventStartDate) / (1000 * 60 * 60 * 24));

  let state = {
    adventWeek: 1,
    mode: "comum",
    candles: [...adventCandles],
  };

  if (diffDays >= 24) {
    state.mode = "natal";
    state.candles = adventCandles.map(c => ({ ...c, lit: true }));
  } else if (diffDays >= 0) {
    const week = Math.min(Math.floor(diffDays / 7) + 1, 4);
    state.adventWeek = week;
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
      {/* ============ HERO: COROA DO ADVENTO E INTRODUÇÃO ============ */}
      <section className="relative pt-8 pb-16 px-6 max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">

          {/* Lado esquerdo: Títulos e Informações Principais */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[color:var(--accent,#B8860B)]/10 text-[color:var(--accent,#B8860B)] text-xs font-semibold uppercase tracking-wider mb-4 w-fit">
              <span>Diocese de São João da Boa Vista</span>
            </div>

            <h1 className="text-4xl md:text-6xl font-serif font-bold tracking-tight mb-4 text-[color:var(--primary,#1E3A5F)] leading-[1.1]">
              Paróquia São José
            </h1>

            <p className="text-xl md:text-2xl font-serif text-[color:var(--accent,#B8860B)] mb-6">
              Estiva Gerbi — SP
            </p>

            <p className="text-base md:text-lg text-[color:var(--foreground-light,#6B6B6E)] leading-relaxed mb-8 max-w-xl">
              Uma comunidade acolhedora dedicada à fé, à fraternidade e ao serviço ao próximo. Venha participar de nossas celebrações e pastorais.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/horarios"
                className="inline-flex items-center gap-2 bg-[color:var(--primary,#1E3A5F)] text-white px-6 py-3.5 rounded-xl font-medium shadow-lg hover:opacity-95 transition-all min-h-[48px]"
              >
                <Calendar className="h-5 w-5" /> Horários de Missas
              </Link>
              <a
                href="https://wa.me/551938689502?text=Olá!%20Gostaria%20de%20falar%20com%20a%20secretaria%20da%20Paróquia%20São%20José."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white text-[color:var(--primary,#1E3A5F)] border border-[color:var(--border,#E6DFD3)] px-6 py-3.5 rounded-xl font-medium shadow-sm hover:border-[color:var(--primary,#1E3A5F)] transition-all min-h-[48px]"
              >
                <MessageCircle className="h-5 w-5 text-green-600" /> WhatsApp Secretaria
              </a>
            </div>
          </div>

          {/* Lado direito: Coroa do Advento e Contador */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="w-full max-w-sm bg-white p-6 rounded-2xl shadow-xl border border-[color:var(--border,#E6DFD3)] text-center relative overflow-hidden">
              <div className="absolute top-4 right-4 bg-amber-100 text-amber-800 text-xs px-2.5 py-1 rounded-full font-medium flex items-center gap-1">
                <Star className="h-3 w-3 fill-amber-500 text-amber-500" />
                <span>Missa do Galo: {contadorGallo}</span>
              </div>

              <h2 className="text-xl font-serif font-bold text-[color:var(--primary,#1E3A5F)] mb-2 mt-4">
                Coroa do Advento
              </h2>
              <p className="text-xs text-[color:var(--foreground-light,#6B6B6E)] mb-6">
                Tempo de espera, vigilância e esperança.
              </p>

              {/* Velas SVG */}
              <div className="flex justify-center items-end gap-3 h-36 mb-4">
                {adventState.candles.map((candle, idx) => (
                  <div key={idx} className="flex flex-col items-center">
                    {/* Chama se acesa */}
                    <div className="h-6 flex items-center justify-center">
                      {candle.lit && (
                        <div className="w-2.5 h-5 bg-amber-400 rounded-full animate-pulse shadow-[0_0_10px_#f59e0b]" />
                      )}
                    </div>
                    {/* Corpo da Vela */}
                    <div
                      className="w-8 rounded-t-md transition-all duration-500 flex items-center justify-center text-[10px] font-bold text-white shadow-md"
                      style={{
                        height: `${70 + idx * 5}px`,
                        backgroundColor: candle.lit ? (idx === 2 ? "#e91e63" : "#4a154b") : "#cbd5e1",
                      }}
                    >
                      {idx + 1}ª
                    </div>
                  </div>
                ))}
              </div>

              <p className="text-xs font-medium text-[color:var(--primary,#1E3A5F)]">
                {adventState.mode === "natal"
                  ? "Feliz Natal! Luz do Mundo."
                  : `${adventState.adventWeek}ª Semana do Advento em andamento`}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============ PAINEL RÁPIDO MOBILE / PRIMEIRA DOBRA ============ */}
      <section className="px-6 max-w-[1400px] mx-auto mb-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card Missas */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-[color:var(--border,#E6DFD3)] flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-[color:var(--primary,#1E3A5F)] text-white flex items-center justify-center mb-4">
                <Calendar className="h-6 w-6" />
              </div>
              <h3 className="font-serif font-bold text-xl text-[color:var(--primary,#1E3A5F)] mb-2">
                Horários de Missas
              </h3>
              <p className="text-sm text-[color:var(--foreground-light,#6B6B6E)] mb-4">
                Seg a Sex: 06h00 | Sábado: 19h00 | Domingo: 08h00 e 19h00.
              </p>
            </div>
            <Link
              href="/horarios"
              className="text-sm font-semibold text-[color:var(--accent,#B8860B)] hover:underline flex items-center gap-1"
            >
              Ver todos os horários →
            </Link>
          </div>

          {/* Card Confissões */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-[color:var(--border,#E6DFD3)] flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-[color:var(--primary,#1E3A5F)] text-white flex items-center justify-center mb-4">
                <Shield className="h-6 w-6" />
              </div>
              <h3 className="font-serif font-bold text-xl text-[color:var(--primary,#1E3A5F)] mb-2">
                Confissões
              </h3>
              <p className="text-sm text-[color:var(--foreground-light,#6B6B6E)] mb-4">
                Atendimento aos sábados das 15h00 às 17h00 na Secretaria / Matriz.
              </p>
            </div>
            <Link
              href="/horarios"
              className="text-sm font-semibold text-[color:var(--accent,#B8860B)] hover:underline flex items-center gap-1"
            >
              Saiba mais →
            </Link>
          </div>

          {/* Card Como Chegar */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-[color:var(--border,#E6DFD3)] flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-[color:var(--primary,#1E3A5F)] text-white flex items-center justify-center mb-4">
                <MapPin className="h-6 w-6" />
              </div>
              <h3 className="font-serif font-bold text-xl text-[color:var(--primary,#1E3A5F)] mb-2">
                Localização
              </h3>
              <p className="text-sm text-[color:var(--foreground-light,#6B6B6E)] mb-4">
                Praça da Matriz, s/n - Centro, Estiva Gerbi - SP.
              </p>
            </div>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Paróquia+São+José+Estiva+Gerbi+SP"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold text-[color:var(--accent,#B8860B)] hover:underline flex items-center gap-1"
            >
              Abrir no Google Maps →
            </a>
          </div>
        </div>
      </section>

      {/* ============ SEÇÃO VIDA PAROQUIAL & PASTORAIS ============ */}
      <section className="px-6 max-w-[1400px] mx-auto mb-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-serif font-bold text-[color:var(--primary,#1E3A5F)] mb-3">
            Vida Paroquial & Pastorais
          </h2>
          <p className="text-[color:var(--foreground-light,#6B6B6E)] max-w-xl mx-auto text-sm md:text-base">
            Participe ativamente da nossa comunidade. Escolha uma pastoral ou grupo para saber mais ou entrar em contato.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pastorais.map((pastoral, idx) => {
            const { Icon } = pastoral;
            return (
              <div
                key={idx}
                className="bg-white p-6 rounded-2xl shadow-sm border border-[color:var(--border,#E6DFD3)] flex flex-col justify-between hover:shadow-md transition-shadow"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[color:var(--accent,#B8860B)]/10 text-[color:var(--accent,#B8860B)] flex items-center justify-center mb-4">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-serif font-bold text-xl text-[color:var(--primary,#1E3A5F)] mb-2">
                    {pastoral.titulo}
                  </h3>
                  <p className="text-sm text-[color:var(--foreground-light,#6B6B6E)] leading-relaxed mb-6">
                    {pastoral.descricao}
                  </p>
                </div>
                <a
                  href={`https://wa.me/551938689502?text=${encodeURIComponent(pastoral.whatsappMsg)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full text-center py-2.5 px-4 rounded-xl bg-[color:var(--primary,#1E3A5F)] text-white text-sm font-medium hover:opacity-95 transition-opacity"
                >
                  Participar / Saber mais
                </a>
              </div>
            );
          })}
        </div>
      </section>

      {/* ============ CURIOSIDADE & PÁROCO ============ */}
      <section className="px-6 max-w-[1400px] mx-auto mb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-serif font-bold mb-4 text-[color:var(--primary,#1E3A5F)]">
              Conheça nosso Pároco
            </h2>
            <p className="text-lg text-[color:var(--foreground,#2C2621)] leading-relaxed mb-6">
              {dadosParoquia.padre.nome}, pároco da Paróquia São José, conduz nossa paróquia com dedicação e zelo pastoral.
            </p>
            <div className="flex gap-4">
              <a
                href={dadosParoquia.padre.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[color:var(--border,#E6DFD3)] hover:border-[color:var(--primary,#1E3A5F)] font-medium transition-colors"
              >
                YouTube do Padre
              </a>
              <a
                href={`https://instagram.com/${dadosParoquia.instagram.replace('@', '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[color:var(--border,#E6DFD3)] hover:border-[color:var(--primary,#1E3A5F)] font-medium transition-colors"
              >
                <Globe className="h-4 w-4" /> Instagram
              </a>
            </div>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-sm border border-[color:var(--border,#E6DFD3)]">
            <h3 className="text-xl font-serif font-bold mb-4 text-[color:var(--primary,#1E3A5F)]">
              Você Sabia?
            </h3>
            {curiosidadeAleatoria ? (
              <div>
                <p className="text-base text-[color:var(--foreground,#2C2621)] leading-relaxed mb-6">
                  {curiosidadeAleatoria.conteudo}
                </p>
                <Link
                  href="/curiosidades"
                  className="inline-flex items-center gap-2 text-[color:var(--accent,#B8860B)] font-semibold hover:underline"
                >
                  <TrendingUp className="h-4 w-4" /> Ver mais curiosidades católicas
                </Link>
              </div>
            ) : (
              <p className="text-base text-[color:var(--foreground-light,#6B6B6E)] italic">
                Carregando curiosidade...
              </p>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
