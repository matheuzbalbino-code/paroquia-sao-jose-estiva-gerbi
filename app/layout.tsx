import "./globals.css";
import { Metadata } from "next";

import Header from "@/src/components/Header";
import Footer from "@/src/components/Footer";
import { WhatsAppButton } from "@/src/components/WhatsAppButton";

export const metadata: Metadata = {
  title: "Paróquia São José - Estiva Gerbi - SP",
  description: "Site institucional da Paróquia São José, localizada em Estiva Gerbi - SP, pertencente à Diocese de São João da Boa Vista.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className="bg-[color:var(--bg)] text-[color:var(--fg)]">
        <Header />
        <main className="py-12">
          {children}
        </main>
        <WhatsAppButton />
        <Footer />
      </body>
    </html>
  );
}