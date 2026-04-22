'use client';

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Globe, ChevronDown, Menu, X, Sparkles } from "lucide-react";

export default function Navbar({ lang = "en", setLang = () => {} }) {
  const [langOpen, setLangOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const langRef = useRef(null);
  const pathname = usePathname();

  const t = {
    en: { brand: "Yojna Saathi", home: "Home", schemes: "Schemes", chat: "Chat", language: "EN" },
    hi: { brand: "योजना साथी", home: "होम", schemes: "योजनाएँ", chat: "चैट", language: "HI" },
  }[lang];

  const navLinks = [
    { href: "/", label: t.home },
    { href: "/schemes", label: t.schemes },
    { href: "/chat", label: t.chat },
  ];

  useEffect(() => {
    const close = (e) => {
      if (langRef.current && !langRef.current.contains(e.target)) setLangOpen(false);
      if (e.key === "Escape") { setLangOpen(false); setMobileOpen(false); }
    };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", close);
    return () => { document.removeEventListener("mousedown", close); document.removeEventListener("keydown", close); };
  }, []);

  // Close mobile menu on route change
  useEffect(() => { setMobileOpen(false); }, [pathname]);

  const isActive = (href) => pathname === href;

  return (
    <header className="glass sticky top-0 z-50 border-b" style={{ borderColor: "rgba(0,0,0,0.06)" }}>
      <div className="container-app flex items-center justify-between" style={{ height: "var(--nav-h)" }}>

        {/* ── Logo ── */}
        <Link href="/" className="flex items-center gap-2.5 shrink-0" id="nav-logo">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center"
            style={{ background: "linear-gradient(135deg, #0271BC, #1E90FF)" }}>
            <Sparkles className="w-[18px] h-[18px] text-white" />
          </div>
          <span className="text-lg font-extrabold gradient-text tracking-tight hidden xs:inline sm:inline">
            {t.brand}
          </span>
        </Link>

        {/* ── Desktop Nav ── */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors
                ${isActive(l.href) ? "text-[#0271BC] bg-blue-50" : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"}`}>
              {l.label}
            </Link>
          ))}
        </nav>

        {/* ── Actions ── */}
        <div className="flex items-center gap-2">
          {/* Language Switcher */}
          <div className="relative" ref={langRef}>
            <button onClick={() => setLangOpen(!langOpen)}
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors"
              id="nav-lang-toggle" aria-haspopup="listbox" aria-expanded={langOpen}>
              <Globe className="w-4 h-4 text-[#0271BC]" />
              <span>{t.language}</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${langOpen ? "rotate-180" : ""}`} />
            </button>
            {langOpen && (
              <div className="absolute right-0 mt-1.5 w-32 bg-white rounded-xl shadow-lg border overflow-hidden z-50" role="listbox">
                {[{ key: "en", label: "English", flag: "🇬🇧" }, { key: "hi", label: "हिंदी", flag: "🇮🇳" }].map((o) => (
                  <button key={o.key} role="option" aria-selected={lang === o.key}
                    className={`w-full text-left px-4 py-2.5 text-sm flex items-center gap-2 transition-colors
                      ${lang === o.key ? "bg-blue-50 text-[#0271BC] font-medium" : "hover:bg-gray-50"}`}
                    onClick={() => { setLang(o.key); setLangOpen(false); }}>
                    <span>{o.flag}</span>{o.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* CTA – Desktop */}
          <Link href="/schemes" className="btn-primary hidden sm:inline-flex !py-2 !px-5 !text-sm" id="nav-cta">
            {lang === 'en' ? 'Find Schemes' : 'योजना खोजें'}
          </Link>

          {/* Mobile Toggle */}
          <button className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors" onClick={() => setMobileOpen(!mobileOpen)} id="nav-mobile-toggle">
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* ── Mobile Menu ── */}
      {mobileOpen && (
        <div className="md:hidden border-t bg-white" style={{ borderColor: "rgba(0,0,0,0.06)" }}>
          <nav className="container-app py-3 space-y-1">
            {navLinks.map((l) => (
              <Link key={l.href} href={l.href}
                className={`block px-4 py-3 rounded-xl text-sm font-medium transition-colors
                  ${isActive(l.href) ? "text-[#0271BC] bg-blue-50" : "text-gray-700 hover:bg-gray-50"}`}>
                {l.label}
              </Link>
            ))}
            <Link href="/schemes" className="btn-primary w-full justify-center mt-2 !text-sm">
              {lang === 'en' ? 'Find Schemes' : 'योजना खोजें'}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
