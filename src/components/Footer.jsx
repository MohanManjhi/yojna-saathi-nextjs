'use client';

import Link from "next/link";
import { Sparkles, Heart } from "lucide-react";

export default function Footer({ lang = "en" }) {
  const t = {
    en: { brand: "Yojna Saathi", tagline: "Empowering every citizen with accessible, multilingual government scheme assistance.", privacy: "Privacy", terms: "Terms", support: "Support", home: "Home", schemes: "Schemes", chat: "Chat" },
    hi: { brand: "योजना साथी", tagline: "हर नागरिक को सुलभ, बहुभाषी सरकारी योजना सहायता से सशक्त बनाना।", privacy: "गोपनीयता", terms: "शर्तें", support: "सहायता", home: "होम", schemes: "योजनाएँ", chat: "चैट" },
  }[lang];

  return (
    <footer className="border-t" style={{ borderColor: "rgba(0,0,0,0.06)", background: "rgba(255,255,255,0.6)" }}>
      <div className="container-app py-10">
        {/* Top row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-8" style={{ borderBottom: "1px solid rgba(0,0,0,0.06)" }}>
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-2">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "linear-gradient(135deg,#0271BC,#1E90FF)" }}>
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <span className="text-lg font-extrabold gradient-text">{t.brand}</span>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed max-w-xs">{t.tagline}</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Navigation</h4>
            <div className="space-y-2">
              {[{ href: "/", label: t.home }, { href: "/schemes", label: t.schemes }, { href: "/chat", label: t.chat }].map((l) => (
                <Link key={l.href} href={l.href} className="block text-sm text-gray-600 hover:text-[#0271BC] transition-colors">{l.label}</Link>
              ))}
            </div>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Legal</h4>
            <div className="space-y-2">
              {[t.privacy, t.terms, t.support].map((label) => (
                <a key={label} href="#" className="block text-sm text-gray-600 hover:text-[#0271BC] transition-colors">{label}</a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-400">
          <span>© {new Date().getFullYear()} {t.brand}. All rights reserved.</span>
          <span className="flex items-center gap-1">
            Made with <Heart className="w-3 h-3 text-red-400 fill-red-400" /> in India 🇮🇳
          </span>
        </div>
      </div>
    </footer>
  );
}
