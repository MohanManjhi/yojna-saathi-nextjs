'use client';

import Link from "next/link";
import { Sparkles, Heart } from "lucide-react";

const PRIMARY = '#0271BC';
const GRAD = 'linear-gradient(135deg, #0271BC, #1E90FF)';

export default function Footer({ lang = "en" }) {
  const t = {
    en: { brand: "Yojna Saathi", tagline: "Empowering every citizen with accessible government scheme assistance.", privacy: "Privacy", terms: "Terms", support: "Support", home: "Home", schemes: "Schemes", chat: "Chat" },
    hi: { brand: "योजना साथी", tagline: "हर नागरिक को सुलभ सरकारी योजना सहायता से सशक्त बनाना।", privacy: "गोपनीयता", terms: "शर्तें", support: "सहायता", home: "होम", schemes: "योजनाएँ", chat: "चैट" },
  }[lang];

  const linkStyle = { color: '#6b7280', textDecoration: 'none', fontSize: 13, lineHeight: '28px', transition: 'color 0.15s' };

  return (
    <footer style={{ borderTop: '1px solid rgba(0,0,0,0.06)', background: 'rgba(255,255,255,0.6)' }}>
      <div style={{ maxWidth: 1140, margin: '0 auto', padding: '40px 16px 24px' }}>
        {/* Top */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 32, paddingBottom: 24, borderBottom: '1px solid rgba(0,0,0,0.06)' }}>
          {/* Brand */}
          <div style={{ gridColumn: 'span 1' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
              <div style={{ width: 30, height: 30, borderRadius: 8, background: GRAD, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Sparkles style={{ width: 14, height: 14, color: '#fff' }} />
              </div>
              <span style={{ fontSize: 16, fontWeight: 800, background: GRAD, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{t.brand}</span>
            </div>
            <p style={{ fontSize: 13, color: '#9ca3af', lineHeight: 1.6, maxWidth: 260 }}>{t.tagline}</p>
          </div>

          {/* Navigation */}
          <div>
            <h4 style={{ fontSize: 11, fontWeight: 700, color: '#9ca3af', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 8 }}>Navigation</h4>
            <Link href="/" style={linkStyle}>{t.home}</Link><br/>
            <Link href="/schemes" style={linkStyle}>{t.schemes}</Link><br/>
            <Link href="/chat" style={linkStyle}>{t.chat}</Link>
          </div>

          {/* Legal */}
          <div>
            <h4 style={{ fontSize: 11, fontWeight: 700, color: '#9ca3af', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 8 }}>Legal</h4>
            <a href="#" style={linkStyle}>{t.privacy}</a><br/>
            <a href="#" style={linkStyle}>{t.terms}</a><br/>
            <a href="#" style={linkStyle}>{t.support}</a>
          </div>
        </div>

        {/* Bottom */}
        <div style={{ paddingTop: 16, display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 8, fontSize: 12, color: '#9ca3af' }}>
          <span>© {new Date().getFullYear()} {t.brand}</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            Made with <Heart style={{ width: 12, height: 12, color: '#ef4444', fill: '#ef4444' }} /> in India 🇮🇳
          </span>
        </div>
      </div>
    </footer>
  );
}
