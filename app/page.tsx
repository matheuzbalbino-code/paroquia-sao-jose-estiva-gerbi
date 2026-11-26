"use client";

import { dadosParoquia } from "@/src/data/paroquia";
import { curiosidades } from "@/src/data/curiosidades";
import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Calendar,
  Mail,
  Search as SearchIcon,
  Sparkles,
  TrendingUp,
  Gift,
  ArrowLeft,
  Globe
} from "lucide-react";

// Cor primária e de acento
const primaryColor = "var(--primary, #1E3A5F)";

export default function HomePage() {
  // Seleciona uma curiosidade aleatória
  const [curiosidadeAleatoria, setCuriosidadeAleatoria] = useState<any>(null);

  // Carregar curiosidade aleatória ao montar
  useEffect(() => {
    if (curiosidades.length > 0) {
      const aleatoria = curiosidades[Math.floor(Math.random() * curiosidades.length)];
      setCuriosidadeAleatoria(aleatoria);
    }
  }, []);

  return (
    <main className="max-w-[1600px] mx-auto px-6 py-12">
      {/* Hero Section */}
      <section className="mb-16">
        <div className="bg-white p-8 md:p-12 rounded-xl shadow-sm border border-[color:var(--border,#E6DFD3)] max-w-2xl mx-auto">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-serif font-bold tracking-tighter mb-4" style={{ color: primaryColor }}>
              Paróquia São José
            </h1>
          <div className="mt-6 mb-2 rounded-2xl overflow-hidden shadow-md border border-[#E6DFD3]"><img src="/paroquia-fachada.jpg" alt="Paróquia São José - Estiva Gerbi" className="w-full max-h-[380px] object-cover" /></div>
            <p className="text-xl text-[color:var(--fg,#2C2621)] leading-relaxed mb-6">
              Estiva Gerbi - SP
            </p>
            <p className="text-lg text-[color:var(--fg-light,#6B6B6E)]">
              {dadosParoquia.diocese}
            </p>
          </div>
        </div>

        {/* Atalhos Rápidos */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
          <Link
            href="/horarios"
            className="group flex flex-col items-center py-4 px-6 rounded-xl transition-all border border-[color:var(--border,#E6DFD3)] hover:bg-[color:var(--primary,#1E3A5F)] hover:text-white"
          >
            <Calendar className="h-6 w-6 mb-2 text-[color:var(--primary,#1E3A5F)] group-hover:text-white" />
            <span className="text-sm font-medium">Horários</span>
          </Link>
          <Link
            href="/curiosidades"
            className="group flex flex-col items-center py-4 px-6 rounded-xl transition-all border border-[color:var(--border,#E6DFD3)] hover:bg-[color:var(--primary,#1E3A5F)] hover:text-white"
          >
            <Sparkles className="h-6 w-6 mb-2 text-[color:var(--primary,#1E3A5F)] group-hover:text-white" />
            <span className="text-sm font-medium">Curiosidades</span>
          </Link>
          <Link
            href="/sacramentos"
            className="group flex flex-col items-center py-4 px-6 rounded-xl transition-all border border-[color:var(--border,#E6DFD3)] hover:bg-[color:var(--primary,#1E3A5F)] hover:text-white"
          >
            <Mail className="h-6 w-6 mb-2 text-[color:var(--primary,#1E3A5F)] group-hover:text-white" />
            <span className="text-sm font-medium">Sacramentos</span>
          </Link>
          <Link
            href="/dizimo"
            className="group flex flex-col items-center py-4 px-6 rounded-xl transition-all border border-[color:var(--border,#E6DFD3)] hover:bg-[color:var(--primary,#1E3A5F)] hover:text-white"
          >
            <Gift className="h-6 w-6 mb-2 text-[color:var(--primary,#1E3A5F)] group-hover:text-white" />
            <span className="text-sm font-medium">Dízimo</span>
          </Link>
        </div>
      </section>

      {/* Padre Section */}
      <section className="mb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4" style={{ color: primaryColor }}>
              Conheça nosso Pároco
            </h2>
            <p className="text-lg text-[color:var(--fg,#2C2621)] leading-relaxed mb-6">
              {dadosParoquia.padre.nome}, pároco da Paróquia São José
            </p>
            <div className="flex gap-3">
              <Link
                href={dadosParoquia.padre.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-full border border-[color:var(--border,#E6DFD3)] hover:border-[color:var(--primary,#1E3A5F)] transition-colors"
              >
                YouTube
              </Link>
              <Link
                href={`https://instagram.com/${dadosParoquia.instagram.replace('@', '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-full border border-[color:var(--border,#E6DFD3)] hover:border-[color:var(--primary,#1E3A5F)] transition-colors"
              >
                <Globe className="h-4 w-4" /> Instagram
              </Link>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-square rounded-xl overflow-hidden bg-[color:var(--bg,#FAF8F5)] border border-[color:var(--border,#E6DFD3)] flex items-center justify-center">
              <img src="/padre-anderson.jpg" alt="Padre Anderson Ricardo" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Você Sabia? Card */}
      <section className="mb-16">
        <div className="bg-white p-6 md:p-8 rounded-xl shadow-sm border border-[color:var(--border,#E6DFD3)] max-w-2xl mx-auto">
          <h3 className="text-xl font-serif font-bold mb-4" style={{ color: primaryColor }}>
            Você Sabia?
          </h3>
          {curiosidadeAleatoria ? (
            <div>
              <p className="text-base text-[color:var(--fg,#2C2621)] leading-relaxed mb-4">
                {curiosidadeAleatoria.conteudo}
              </p>
              <Link
                href="/curiosidades"
                className="inline-flex items-center gap-2 text-[color:var(--primary,#1E3A5F)] font-medium hover:underline"
              >
                <TrendingUp className="h-4 w-4" /> Ver todas as curiosidades
              </Link>
            </div>
          ) : (
            <p className="text-base text-[color:var(--fg-light,#6B6B6E)] italic">
              Carregando curiosidade...
            </p>
          )}
        </div>
      </section>
    </main>
  );
}