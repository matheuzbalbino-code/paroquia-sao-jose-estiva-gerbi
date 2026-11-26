"use client";
import { dadosParoquia } from "@/src/data/paroquia";
import Link from "next/link";
import { Gift, Copy } from "lucide-react";

const primaryColor = "var(--primary, #1E3A5F)";

export default function DizimoPage() {
  const chavePix = "44.832.368/0009-49";

  return (
    <main className="max-w-[1600px] mx-auto px-6 py-12">
      {/* Hero Section */}
      <section className="mb-16">
        <div className="bg-white p-8 md:p-12 rounded-xl shadow-sm border border-[color:var(--border,#E6DFD3)] max-w-3xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold tracking-tighter mb-4" style={{ color: primaryColor }}>
            Dízimo & Partilha
          </h1>
          <p className="text-xl text-[color:var(--fg,#2C2621)] italic leading-relaxed mb-6">
            &ldquo;Cada qual dê conforme determinou em seu coração; não com tristeza ou por obrigação, pois Deus ama quem dá com alegria.&rdquo; (2 Coríntios 9:7)
          </p>
          <p className="text-base text-[color:var(--fg-light,#6B6B6E)]">
            O dízimo é ato de fé, gratidão e compromisso com a manutenção da nossa Paróquia São José e suas obras de evangelização e caridade.
          </p>
        </div>
      </section>

      {/* Card PIX */}
      <section className="mb-16">
        <div className="bg-white p-8 md:p-10 rounded-xl shadow-sm border border-[color:var(--border,#E6DFD3)] max-w-xl mx-auto text-center">
          <h2 className="text-2xl font-serif font-bold mb-2" style={{ color: primaryColor }}>
            Contribua via PIX
          </h2>
          <p className="text-sm text-[color:var(--fg-light,#6B6B6E)] mb-8">
            Utilize a chave abaixo no aplicativo do seu banco
          </p>

          <div className="bg-[color:var(--bg,#FAF8F5)] border border-[color:var(--border,#E6DFD3)] p-6 rounded-xl mb-6">
            <span className="text-xs uppercase tracking-wider text-[color:var(--fg-light,#6B6B6E)] block mb-1">Chave PIX (CNPJ / E-mail)</span>
            <span className="font-mono text-xl font-bold" style={{ color: primaryColor }}>
              {chavePix}
            </span>
          </div>

          <button
            id="copiarPixBtn"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(chavePix);
                const btn = document.getElementById("copiarPixBtn");
                if (btn) {
                  const originalText = btn.innerHTML;
                  btn.innerHTML = "Copiado com sucesso!";
                  setTimeout(() => {
                    btn.innerHTML = originalText;
                  }, 2000);
                }
              } catch (err) {
                console.error("Erro ao copiar PIX", err);
              }
            }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[color:var(--primary,#1E3A5F)] text-white font-medium hover:opacity-90 transition-opacity"
          >
            <Copy className="h-4 w-4" /> Copiar Chave PIX
          </button>
        </div>
      </section>
    </main>
  );
}
