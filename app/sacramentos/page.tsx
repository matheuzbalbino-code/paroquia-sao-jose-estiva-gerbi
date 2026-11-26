import { dadosParoquia } from "@/src/data/paroquia";
import Link from "next/link";
import { Heart, CalendarDays } from "lucide-react";

const primaryColor = "var(--primary, #1E3A5F)";

const sacramentos = [
  {
    titulo: "Batismo",
    descricao: "Primeiro sacramento da iniciação cristã. Requer preparação prévia dos pais e padrinhos.",
    prazo: "Inscrições na secretaria com antecedência",
    documentos: ["Certidão de Nascimento da criança", "RG e CPF dos pais e padrinhos", "Comprovante de residência"],
  },
  {
    titulo: "Primeira Eucaristia",
    descricao: "Momento em que o fiel recebe pela primeira vez o Corpo e o Sangue de Cristo.",
    prazo: "Catequese com duração aproximada de 2 anos",
    documentos: ["Certidão de Batismo", "Ficha de inscrição preenchida"],
  },
  {
    titulo: "Crisma",
    descricao: "Confirmação do Batismo e efusão do Espírito Santo para fortalecer a vida cristã.",
    prazo: "Encontros semanais de preparação",
    documentos: ["Certidão de Batismo", "Comprovante da Primeira Eucaristia"],
  },
  {
    titulo: "Matrimônio",
    descricao: "Aliança sagrada que une o homem e a mulher diante de Deus.",
    prazo: "Agendamento com pelo menos 6 meses de antecedência",
    documentos: ["Certidão de Batismo atualizada", "Documentos pessoais dos noivos", "Processo matrimonial na secretaria"],
  },
];

export default function SacramentosPage() {
  return (
    <main className="max-w-[1600px] mx-auto px-6 py-12">
      {/* Hero Section */}
      <section className="mb-16">
        <div className="bg-white p-8 md:p-12 rounded-xl shadow-sm border border-[color:var(--border,#E6DFD3)] max-w-3xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold tracking-tighter mb-4" style={{ color: primaryColor }}>
            Sacramentos & Secretaria
          </h1>
          <p className="text-lg text-[color:var(--fg,#2C2621)] leading-relaxed mb-6">
            Os sacramentos são sinais visíveis da graça invisível instituídos por Cristo. Veja abaixo as orientações para cada um deles.
          </p>
          <a
            href={`https://wa.me/551938689502?text=${encodeURIComponent("Olá! Gostaria de mais informações sobre os sacramentos.")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[color:var(--primary,#1E3A5F)] text-white font-medium hover:opacity-90 transition-opacity"
          >
            Falar com a Secretaria (WhatsApp)
          </a>
        </div>
      </section>

      {/* Grid de Sacramentos */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {sacramentos.map((s, idx) => (
          <div key={idx} className="bg-white p-6 md:p-8 rounded-xl shadow-sm border border-[color:var(--border,#E6DFD3)] flex flex-col justify-between">
            <div>
              <div className="h-12 w-12 rounded-xl bg-[color:var(--bg,#FAF8F5)] border border-[color:var(--border,#E6DFD3)] flex items-center justify-center mb-4">
                <Heart className="h-6 w-6 text-[color:var(--primary,#1E3A5F)]" />
              </div>
              <h2 className="text-2xl font-serif font-bold mb-3" style={{ color: primaryColor }}>
                {s.titulo}
              </h2>
              <p className="text-base text-[color:var(--fg,#2C2621)] mb-6 leading-relaxed">
                {s.descricao}
              </p>

              <div className="flex items-center gap-2 text-sm text-[color:var(--fg-light,#6B6B6E)] mb-3">
                <CalendarDays className="h-4 w-4" />
                <span>{s.prazo}</span>
              </div>

              <div className="mb-6">
                <span className="text-xs uppercase font-semibold tracking-wider text-[color:var(--fg-light,#6B6B6E)] block mb-2">Documentos Necessários:</span>
                <ul className="space-y-1 text-sm text-[color:var(--fg,#2C2621)]">
                  {s.documentos.map((doc, dIdx) => (
                    <li key={dIdx} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--primary,#1E3A5F)]"></span>
                      {doc}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <a
              href={`https://wa.me/551938689502?text=${encodeURIComponent(`Olá! Gostaria de agendar ou tirar dúvidas sobre o sacramento de ${s.titulo}.`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-xl border border-[color:var(--primary,#1E3A5F)] text-[color:var(--primary,#1E3A5F)] font-medium hover:bg-[color:var(--primary,#1E3A5F)] hover:text-white transition-colors text-sm"
            >
              Agendar {s.titulo}
            </a>
          </div>
        ))}
      </section>
    </main>
  );
}