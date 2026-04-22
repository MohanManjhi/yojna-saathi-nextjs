'use client';

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Globe, ChevronDown, Menu, X, Sparkles } from "lucide-react";

const PRIMARY = '#0271BC';
const GRAD = 'linear-gradient(135deg, #0271BC, #1E90FF)';

export default function Navbar({ lang = "en", setLang = () => {} }) {
  const [langOpen, setLangOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const langRef = useRef(null);
  const pathname = usePathname();

  const t = {
    en: { brand: "Yojna Saathi", home: "Home", schemes: "Schemes", chat: "Chat", cta: "Find Schemes" },
    hi: { brand: "योजना साथी", home: "होम", schemes: "योजनाएँ", chat: "चैट", cta: "योजना खोजें" },
  }[lang];

  const links = [
    { href: "/", label: t.home },
    { href: "/schemes", label: t.schemes },
    { href: "/chat", label: t.chat },
  ];

  useEffect(() => {
    const h = (e) => {
      if (langRef.current && !langRef.current.contains(e.target)) setLangOpen(false);
      if (e.key === "Escape") { setLangOpen(false); setMobileOpen(false); }
    };
    document.addEventListener("mousedown", h);
    document.addEventListener("keydown", h);
    return () => { document.removeEventListener("mousedown", h); document.removeEventListener("keydown", h); };
  }, []);

  useEffect(() => { setMobileOpen(false); }, [pathname]);

  return (
    <header style={{
      position: 'sticky', top: 0, zIndex: 50,
      background: 'rgba(255,255,255,0.8)', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)',
      borderBottom: '1px solid rgba(0,0,0,0.06)',
    }}>
      <div style={{ maxWidth: 1140, margin: '0 auto', padding: '0 16px', height: 60, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        {/* Logo */}
        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
          <div style={{ width: 36, height: 36, borderRadius: 10, background: GRAD, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Sparkles style={{ width: 18, height: 18, color: '#fff' }} />
          </div>
          <span style={{ fontSize: 18, fontWeight: 800, background: GRAD, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            {t.brand}
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: 4 }} className="hidden md:flex">
          {links.map(l => (
            <Link key={l.href} href={l.href} style={{
              padding: '8px 16px', borderRadius: 8, fontSize: 14, fontWeight: 500, textDecoration: 'none', transition: 'all 0.15s',
              color: pathname === l.href ? PRIMARY : '#4b5563',
              background: pathname === l.href ? '#EFF6FF' : 'transparent',
            }}>
              {l.label}
            </Link>
          ))}
        </nav>

        {/* Right Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          {/* Language */}
          <div ref={langRef} style={{ position: 'relative' }}>
            <button onClick={() => setLangOpen(!langOpen)} style={{
              display: 'flex', alignItems: 'center', gap: 6, padding: '8px 12px', borderRadius: 8,
              background: 'transparent', border: 'none', fontSize: 13, fontWeight: 500, color: '#4b5563', cursor: 'pointer',
            }}>
              <Globe style={{ width: 16, height: 16, color: PRIMARY }} />
              <span>{lang === 'en' ? 'EN' : 'HI'}</span>
              <ChevronDown style={{ width: 14, height: 14, transition: 'transform 0.2s', transform: langOpen ? 'rotate(180deg)' : 'none' }} />
            </button>
            {langOpen && (
              <div style={{ position: 'absolute', right: 0, top: '100%', marginTop: 6, width: 130, background: '#fff', borderRadius: 12, boxShadow: '0 10px 30px rgba(0,0,0,0.12)', border: '1px solid rgba(0,0,0,0.06)', overflow: 'hidden', zIndex: 60 }}>
                {[{ k: 'en', l: '🇬🇧 English' }, { k: 'hi', l: '🇮🇳 हिंदी' }].map(o => (
                  <button key={o.k} onClick={() => { setLang(o.k); setLangOpen(false); }} style={{
                    width: '100%', textAlign: 'left', padding: '10px 14px', border: 'none', fontSize: 13, cursor: 'pointer', transition: 'background 0.15s',
                    background: lang === o.k ? '#EFF6FF' : '#fff', color: lang === o.k ? PRIMARY : '#374151', fontWeight: lang === o.k ? 600 : 400,
                  }}>
                    {o.l}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Desktop CTA */}
          <Link href="/schemes" className="hidden sm:flex" style={{
            display: 'inline-flex', alignItems: 'center', gap: 6, padding: '8px 20px', borderRadius: 999,
            background: GRAD, color: '#fff', fontSize: 13, fontWeight: 600, textDecoration: 'none',
          }}>
            {t.cta}
          </Link>

          {/* Mobile Toggle */}
          <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden" style={{
            padding: 8, borderRadius: 8, background: 'transparent', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center',
          }}>
            {mobileOpen ? <X style={{ width: 22, height: 22 }} /> : <Menu style={{ width: 22, height: 22 }} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div style={{ borderTop: '1px solid rgba(0,0,0,0.06)', background: '#fff', padding: '12px 16px' }} className="md:hidden">
          {links.map(l => (
            <Link key={l.href} href={l.href} style={{
              display: 'block', padding: '12px 16px', borderRadius: 10, fontSize: 14, fontWeight: 500, textDecoration: 'none', marginBottom: 2,
              color: pathname === l.href ? PRIMARY : '#374151',
              background: pathname === l.href ? '#EFF6FF' : 'transparent',
            }}>
              {l.label}
            </Link>
          ))}
          <Link href="/schemes" style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, marginTop: 8,
            padding: '12px 20px', borderRadius: 999, background: GRAD, color: '#fff', fontSize: 14, fontWeight: 600, textDecoration: 'none',
          }}>
            {t.cta}
          </Link>
        </div>
      )}
    </header>
  );
}
