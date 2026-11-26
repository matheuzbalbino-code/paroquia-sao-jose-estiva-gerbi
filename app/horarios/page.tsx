import { dadosParoquia } from "@/src/data/paroquia";
import Link from "next/link";
import { Calendar, MapPin, User, Shield } from "lucide-react";

// Cor primária
const primaryColor = "var(--primary, #1E3A5F)";

export default function HorariosPage() {
  const horarios = dadosParoquia.horariosMissa;

  return (
    <main className="max-w-[1600px] mx-auto px-6 py-12">
      {/* Section: Missa Diária */}
      <section className="mb-16">
        <div className="bg-white p-6 md:p-8 rounded-xl shadow-sm border border-[color:var(--border,#E6DFD3)]">
          <h1 className="text-3xl font-serif font-bold mb-6" style={{ color: primaryColor }}>
            Horários de Missas e Atendimentos
          </h1>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* Missa Diária Seg a Sex */}
            <div className="p-4 rounded-xl bg-[color:var(--primary,#1E3A5F)] text-white">
              <div className="flex items-center gap-3 mb-2">
                <Calendar className="h-5 w-5 text-white" />
                <span className="font-medium text-white">
                  {horarios.seca.titulo} ({horarios.seca.dias})
                </span>
              </div>
              <p className="text-2xl font-serif font-bold mb-1">
                {horarios.seca.hora}
              </p>
              <p className="text-sm opacity-90">
                {horarios.seca.local}
              </p>
            </div>

            {/* Missa de Sábado */}
            <div className="p-4 rounded-xl bg-white border border-[color:var(--border,#E6DFD3)]">
              <div className="flex items-center gap-3 mb-2">
                <Calendar className="h-5 w-5 text-[color:var(--primary,#1E3A5F)]" />
                <span className="font-medium" style={{ color: primaryColor }}>
                  {horarios.sabado.titulo}
                </span>
              </div>
              <p className="text-2xl font-serif font-bold mb-1" style={{ color: primaryColor }}>
                {horarios.sabado.hora}
              </p>
              <p className="text-sm text-[color:var(--fg-light,#6B6B6E)]">
                {horarios.sabado.local}
              </p>
            </div>

            {/* Missa de Domingo */}
            <div className="p-4 rounded-xl bg-white border border-[color:var(--border,#E6DFD3)]">
              <div className="flex items-center gap-3 mb-2">
                <Calendar className="h-5 w-5 text-[color:var(--primary,#1E3A5F)]" />
                <span className="font-medium" style={{ color: primaryColor }}>
                  {horarios.domingo.titulo}
                </span>
              </div>
              <p className="text-2xl font-serif font-bold mb-1" style={{ color: primaryColor }}>
                {horarios.domingo.hora}
              </p>
              <p className="text-sm text-[color:var(--fg-light,#6B6B6E)]">
                {horarios.domingo.local}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section: Confissões e Secretaria */}
      <section className="mb-16">
        <div className="bg-white p-6 md:p-8 rounded-xl shadow-sm border border-[color:var(--border,#E6DFD3)]">
          <h2 className="text-2xl font-serif font-bold mb-6" style={{ color: primaryColor }}>
            Confissões e Secretaria Paroquial
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="p-4 rounded-xl bg-white border border-[color:var(--border,#E6DFD3)]">
              <div className="flex items-center gap-3 mb-2">
                <Shield className="h-5 w-5 text-[color:var(--primary,#1E3A5F)]" />
                <span className="font-medium" style={{ color: primaryColor }}>
                  Confissões
                </span>
              </div>
              <p className="text-lg font-serif font-bold mb-1" style={{ color: primaryColor }}>
                {horarios.confissao.dias}
              </p>
              <p className="text-sm text-[color:var(--fg-light,#6B6B6E)]">
                Horário: {horarios.confissao.hora} ({horarios.confissao.local})
              </p>
            </div>

            <div className="p-4 rounded-xl bg-white border border-[color:var(--border,#E6DFD3)]">
              <div className="flex items-center gap-3 mb-2">
                <User className="h-5 w-5 text-[color:var(--primary,#1E3A5F)]" />
                <span className="font-medium" style={{ color: primaryColor }}>
                  Secretaria Paroquial
                </span>
              </div>
              <p className="text-lg font-serif font-bold mb-1" style={{ color: primaryColor }}>
                {dadosParoquia.contato.telefone}
              </p>
              <p className="text-sm text-[color:var(--fg-light,#6B6B6E)]">
                Atendimento: Segunda a Sexta-feira das 08h às 12h
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Google Maps Section */}
      <section>
        <div className="bg-white p-6 md:p-8 rounded-xl shadow-sm border border-[color:var(--border,#E6DFD3)] text-center">
          <h2 className="text-2xl font-serif font-bold mb-4" style={{ color: primaryColor }}>
            Localização da Igreja Matriz
          </h2>
          <p className="text-lg text-[color:var(--fg,#2C2621)] mb-6">
            Estiva Gerbi - SP ({dadosParoquia.diocese})
          </p>
          <div>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Paróquia São José Estiva Gerbi SP`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[color:var(--primary,#1E3A5F)] text-[color:var(--primary,#1E3A5F)] font-medium hover:bg-[color:var(--primary,#1E3A5F)] hover:text-white transition-colors"
            >
              <MapPin className="h-4 w-4" /> Abrir no Google Maps
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}