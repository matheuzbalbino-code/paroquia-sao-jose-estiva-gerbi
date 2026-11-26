import Link from "next/link";
import { Globe, Video } from "lucide-react";

import { dadosParoquia } from "@/src/data/paroquia";

export default function Footer() {
  return (
    <footer className="bg-[color:var(--footer-bg,#1E3A5F)] text-white py-12">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Logo/Info */}
          <div className="col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-xl font-serif font-bold" style={{ color: "#FAF8F5" }}>
                Paróquia São José
              </span>
            </div>
            <p className="text-sm">
              {dadosParoquia.nome}, {dadosParoquia.cidadeUf}
            </p>
            <p className="text-sm opacity-80">
              {dadosParoquia.diocese}
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-serif font-medium mb-4">Menu</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/"
                  className="hover:underline hover:text-[color:var(--accent,#B8860B)]"
                >
                  Início
                </Link>
              </li>
              <li>
                <Link
                  href="/horarios"
                  className="hover:underline hover:text-[color:var(--accent,#B8860B)]"
                >
                  Horários
                </Link>
              </li>
              <li>
                <Link
                  href="/curiosidades"
                  className="hover:underline hover:text-[color:var(--accent,#B8860B)]"
                >
                  Curiosidades
                </Link>
              </li>
              <li>
                <Link
                  href="/sacramentos"
                  className="hover:underline hover:text-[color:var(--accent,#B8860B)]"
                >
                  Sacramentos
                </Link>
              </li>
              <li>
                <Link
                  href="/dizimo"
                  className="hover:underline hover:text-[color:var(--accent,#B8860B)]"
                >
                  Dízimo
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif font-medium mb-4">Contato</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="tel:1938689502"
                  className="hover:underline hover:text-[color:var(--accent,#B8860B)]"
                >
                  {dadosParoquia.contato.telefone}
                </a>
              </li>
              <li>
                <a
                  href={`https://${dadosParoquia.contato.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline hover:text-[color:var(--accent,#B8860B)]"
                >
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${dadosParoquia.contato.email}`}
                  className="hover:underline hover:text-[color:var(--accent,#B8860B)]"
                >
                  {dadosParoquia.contato.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Redes Sociais */}
          <div>
            <h4 className="font-serif font-medium mb-4">Redes Sociais</h4>
            <div className="flex gap-3">
              <Link
                href={`https://instagram.com/${dadosParoquia.instagram.replace('@', '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-sm hover:underline"
              >
                <Globe className="h-4 w-4" /> Instagram
              </Link>
              <Link
                href={dadosParoquia.padre.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-sm hover:underline"
              >
                <Video className="h-4 w-4" /> YouTube
              </Link>
            </div>
            <p className="text-xs mt-3 opacity-80">
              {dadosParoquia.instagram}
            </p>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-white/10 mt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm opacity-70">
            © 2026 Paróquia São José. Todos os direitos reservados.
          </p>
          <p className="text-sm opacity-70">
            {dadosParoquia.diocese}
          </p>
        </div>
      </div>
    </footer>
  );
}
