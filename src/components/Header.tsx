"use client";

import Link from "next/link";
import React, { useState, useEffect } from "react";
import { ArrowLeft, Search, Moon, Sun, Menu, ChevronDown, X } from "lucide-react";

import { dadosParoquia } from "@/src/data/paroquia";

const primaryColor = "var(--primary, #1E3A5F)";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activePath, setActivePath] = useState("/");

  useEffect(() => {
    if (typeof window !== "undefined") {
      setActivePath(window.location.pathname);
    }
  }, []);

  return (
    <header className="bg-[color:var(--nav-bg,#FAF8F5)] border-b border-[color:var(--nav-border,#E6DFD3)] sticky top-0 z-50">
      <div className="max-w-[1400px] mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo/Title */}
        <div className="flex items-center gap-3">
          <Link href="/" className="text-xl font-serif font-bold tracking-tighter" style={{ color: primaryColor }}>
            Paróquia São José
          </Link>
          <span className="text-sm text-[color:var(--accent,#B8860B)] hidden sm:inline">Estiva Gerbi - SP</span>
        </div>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center gap-8">
          <Link
            href="/"
            className="text-[color:var(--fg,#2C2621)] transition-colors hover:text-[color:var(--primary,#1E3A5F)] font-medium"
          >
            Início
          </Link>
          <Link
            href="/horarios"
            className="text-[color:var(--fg,#2C2621)] transition-colors hover:text-[color:var(--primary,#1E3A5F)] font-medium"
          >
            Horários
          </Link>
          <Link
            href="/curiosidades"
            className="text-[color:var(--fg,#2C2621)] transition-colors hover:text-[color:var(--primary,#1E3A5F)] font-medium"
          >
            Curiosidades
          </Link>
          <Link
            href="/sacramentos"
            className="text-[color:var(--fg,#2C2621)] transition-colors hover:text-[color:var(--primary,#1E3A5F)] font-medium"
          >
            Sacramentos
          </Link>
          <Link
            href="/dizimo"
            className="text-[color:var(--fg,#2C2621)] transition-colors hover:text-[color:var(--primary,#1E3A5F)] font-medium"
          >
            Dízimo
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button
          aria-label="Abrir menu"
          className="md:hidden p-2 text-[color:var(--fg,#2C2621)]"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <Menu className="h-6 w-6" />
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-[color:var(--bg,#FAF8F5)] border-t border-[color:var(--nav-border,#E6DFD3)] flex flex-col items-center justify-center gap-6 pt-20">
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className="text-[color:var(--primary,#1E3A5F)] text-2xl font-serif font-bold mb-2"
          >
            Paróquia São José
          </Link>
          <Link
            href="/horarios"
            onClick={() => setMobileMenuOpen(false)}
            className="text-[color:var(--fg,#2C2621)] text-xl font-medium"
          >
            Horários
          </Link>
          <Link
            href="/curiosidades"
            onClick={() => setMobileMenuOpen(false)}
            className="text-[color:var(--fg,#2C2621)] text-xl font-medium"
          >
            Curiosidades
          </Link>
          <Link
            href="/sacramentos"
            onClick={() => setMobileMenuOpen(false)}
            className="text-[color:var(--fg,#2C2621)] text-xl font-medium"
          >
            Sacramentos
          </Link>
          <Link
            href="/dizimo"
            onClick={() => setMobileMenuOpen(false)}
            className="text-[color:var(--fg,#2C2621)] text-xl font-medium"
          >
            Dízimo
          </Link>
          <button
            aria-label="Fechar menu"
            className="absolute top-6 right-6 text-[color:var(--fg,#2C2621)] p-2"
            onClick={() => setMobileMenuOpen(false)}
          >
            <X className="h-6 w-6" />
          </button>
        </div>
      )}
    </header>
  );
}