'use client';

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  Search,
  ChevronDown,
  Globe,
  LogIn,
  Star,
  Sparkles,
  ArrowUpRight,
  Menu,
  X,
} from "lucide-react";

export default function Navbar({ lang = "en", setLang = () => {} }) {
  const [langOpen, setLangOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const langRef = useRef(null);

  const t = {
    en: {
      brand: "Yojna Saathi",
      signIn: "Sign In",
      language: "English",
      searchPlaceholder: "Search schemes…",
      search: "Search",
      home: "Home",
      schemes: "Schemes",
      chat: "Chat",
    },
    hi: {
      brand: "योजना साथी",
      signIn: "साइन इन",
      language: "हिंदी",
      searchPlaceholder: "योजनाएँ खोजें…",
      search: "खोजें",
      home: "होम",
      schemes: "योजनाएँ",
      chat: "चैट",
    },
  }[lang];

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (langRef.current && !langRef.current.contains(e.target)) {
        setLangOpen(false);
      }
    };
    const handleEsc = (e) => {
      if (e.key === "Escape") {
        setLangOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, []);

  return (
    <header className="glass sticky top-0 z-40 border-b border-white/20">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity" id="nav-logo">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#0271BC] to-[#00BFFF] flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl md:text-2xl font-bold gradient-text">
            {t.brand}
          </span>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 ml-4">
          {[
            { href: "/", label: t.home },
            { href: "/schemes", label: t.schemes },
            { href: "/chat", label: t.chat },
          ].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="px-3 py-2 text-sm font-medium text-gray-600 hover:text-[#0271BC] rounded-lg hover:bg-blue-50/50 transition-all"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop Search */}
        <div className="flex-1 hidden lg:flex">
          <form
            className="w-full max-w-md ml-4 flex items-center rounded-full bg-gray-100/80 px-3 py-2 border border-transparent focus-within:border-[#0271BC]/20 focus-within:bg-white transition-all"
            onSubmit={(e) => e.preventDefault()}
          >
            <Search className="w-5 h-5 text-gray-400" />
            <input
              placeholder={t.searchPlaceholder}
              className="bg-transparent px-3 py-0.5 outline-none w-full text-sm"
              id="nav-search"
            />
            <button
              type="submit"
              className="ml-2 rounded-full bg-gradient-to-r from-[#0271BC] to-[#1E90FF] text-white text-sm px-4 py-1.5 hover:shadow-md transition-shadow btn-press"
            >
              {t.search}
            </button>
          </form>
        </div>

        {/* Actions */}
        <div className="ml-auto flex items-center gap-2">
          {/* Sign In */}
          <button className="hidden sm:inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#0271BC] to-[#1E90FF] text-white text-sm px-4 py-2 hover:shadow-lg transition-all btn-press" id="nav-signin">
            <LogIn className="w-4 h-4" />
            {t.signIn}
            <ArrowUpRight className="w-4 h-4" />
          </button>

          {/* Language Switcher */}
          <div className="relative" ref={langRef}>
            <button
              className="inline-flex items-center gap-2 rounded-full bg-gray-100/80 hover:bg-gray-200/80 px-3 py-2 transition-colors"
              onClick={() => setLangOpen((v) => !v)}
              aria-haspopup="listbox"
              aria-expanded={langOpen}
              id="nav-lang-toggle"
            >
              <Globe className="w-4 h-4 text-[#0271BC]" />
              <span className="text-sm font-medium">{t.language}</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${langOpen ? 'rotate-180' : ''}`} />
            </button>
            {langOpen && (
              <div
                className="absolute right-0 mt-2 w-36 bg-white border rounded-xl shadow-lg overflow-hidden"
                role="listbox"
              >
                {[
                  { key: "en", label: "English" },
                  { key: "hi", label: "हिंदी" },
                ].map((opt) => (
                  <button
                    key={opt.key}
                    className={[
                      "w-full text-left px-4 py-2.5 text-sm hover:bg-blue-50 transition-colors",
                      lang === opt.key ? "text-[#0271BC] font-medium bg-blue-50/50" : "",
                    ].join(" ")}
                    onClick={() => {
                      setLang(opt.key);
                      setLangOpen(false);
                    }}
                    role="option"
                    aria-selected={lang === opt.key}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Saved */}
          <button className="hidden sm:inline-flex items-center gap-2 rounded-full bg-gray-100/80 hover:bg-gray-200/80 px-3 py-2 transition-colors" id="nav-saved">
            <Star className="w-4 h-4 text-amber-500" />
            <span className="text-sm">Saved</span>
          </button>

          {/* Mobile menu toggle */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            id="nav-mobile-toggle"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white/95 backdrop-blur-sm">
          <div className="px-4 py-3 space-y-2">
            {[
              { href: "/", label: t.home },
              { href: "/schemes", label: t.schemes },
              { href: "/chat", label: t.chat },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block px-4 py-2.5 text-sm font-medium text-gray-700 hover:text-[#0271BC] hover:bg-blue-50 rounded-lg transition-all"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </div>
          {/* Mobile Search */}
          <div className="px-4 pb-3">
            <form
              className="flex items-center rounded-full bg-gray-100 px-3 py-2"
              onSubmit={(e) => e.preventDefault()}
            >
              <Search className="w-5 h-5 text-gray-400" />
              <input
                placeholder={t.searchPlaceholder}
                className="bg-transparent px-3 py-1 outline-none w-full text-sm"
              />
              <button
                type="submit"
                className="ml-2 rounded-full bg-gradient-to-r from-[#0271BC] to-[#1E90FF] text-white text-sm px-4 py-1.5"
              >
                {t.search}
              </button>
            </form>
          </div>
        </div>
      )}
    </header>
  );
}
