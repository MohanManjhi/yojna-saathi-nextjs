'use client';

import Link from "next/link";
import { Sparkles, Github, Heart } from "lucide-react";

export default function Footer({ lang = "en" }) {
  const t = {
    en: {
      brand: "Yojna Saathi",
      tagline: "Made for citizens — multilingual and accessible.",
      privacy: "Privacy",
      terms: "Terms",
      support: "Support",
      madeWith: "Made with",
      inIndia: "in India",
    },
    hi: {
      brand: "योजना साथी",
      tagline: "नागरिकों के लिए बनाया गया — बहुभाषी और सुलभ।",
      privacy: "गोपनीयता",
      terms: "शर्तें",
      support: "सहायता",
      madeWith: "बनाया गया",
      inIndia: "भारत में",
    },
  }[lang];

  return (
    <footer className="border-t bg-white/80 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Brand */}
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#0271BC] to-[#00BFFF] flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold gradient-text">{t.brand}</span>
          </div>

          {/* Tagline */}
          <p className="text-sm text-gray-500 flex items-center gap-1">
            {t.madeWith} <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" /> {t.inIndia} 🇮🇳
          </p>

          {/* Links */}
          <div className="flex items-center gap-4 text-sm text-gray-500">
            <a className="hover:text-[#0271BC] transition-colors" href="#">{t.privacy}</a>
            <a className="hover:text-[#0271BC] transition-colors" href="#">{t.terms}</a>
            <a className="hover:text-[#0271BC] transition-colors" href="#">{t.support}</a>
          </div>
        </div>
        <div className="mt-4 text-center text-xs text-gray-400">
          © {new Date().getFullYear()} {t.brand}. {t.tagline}
        </div>
      </div>
    </footer>
  );
}
