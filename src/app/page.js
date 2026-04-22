'use client';

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import YojnaSaathi from "@/components/YojnaSaathi";
import PWAInstallPrompt from "@/components/PWAInstallPrompt";
import { useState, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Search, HelpCircle, ChevronDown, ArrowRight,
  Sparkles, CheckCircle2, Shield, Landmark, Users, FileText
} from "lucide-react";

const PRIMARY = '#0271BC';
const GRAD = 'linear-gradient(135deg, #0271BC, #1E90FF)';
const MAX_W = { maxWidth: 1140, margin: '0 auto', padding: '0 16px' };

export default function Home() {
  const [lang, setLang] = useState("en");
  const [openFaq, setOpenFaq] = useState(null);
  const router = useRouter();

  const t = useMemo(() => ({
    en: {
      badge: "AI-Powered • 11 Languages • 3500+ Schemes",
      h1a: "Empowering Citizens with", h1b: "Government Schemes",
      desc: "Discover, understand, and apply for 3500+ Central & State government schemes — in your own language.",
      cta1: "Explore Schemes", cta2: "Chat with Saathi",
      stat1: "Total Schemes", stat2: "Central Schemes", stat3: "State Schemes",
      catTitle: "Explore by Category", catSub: "Find schemes across Agriculture, Education, Health, and more.",
      howTitle: "How It Works", howSub: "Three simple steps to find the right scheme.",
      s1: "Share Your Details", s1d: "Tell us your age, state, occupation, and category.",
      s2: "Get Recommendations", s2d: "AI scans 3500+ schemes and shows your best matches.",
      s3: "Apply with Guidance", s3d: "Step-by-step instructions to apply on official portals.",
      faqTitle: "Frequently Asked Questions",
      ctaT: "Need help finding the right scheme?",
      ctaD: "Talk to our AI assistant in Hindi, Tamil, Bengali, or 8 other languages.",
      ctaBtn: "Start Chatting →",
    },
    hi: {
      badge: "AI-संचालित • 11 भाषाएँ • 3500+ योजनाएँ",
      h1a: "नागरिकों को सशक्त बनाना", h1b: "सरकारी योजनाओं से",
      desc: "अपनी भाषा में 3500+ केंद्र और राज्य सरकारी योजनाओं को खोजें, समझें और आवेदन करें।",
      cta1: "योजनाएँ देखें", cta2: "साथी से चैट करें",
      stat1: "कुल योजनाएँ", stat2: "केंद्रीय योजनाएँ", stat3: "राज्य योजनाएँ",
      catTitle: "श्रेणी के अनुसार खोजें", catSub: "कृषि, शिक्षा, स्वास्थ्य और अन्य में योजनाएँ।",
      howTitle: "कैसे काम करता है", howSub: "सही योजना खोजने के तीन आसान कदम।",
      s1: "विवरण दें", s1d: "उम्र, राज्य, व्यवसाय और श्रेणी बताएं।",
      s2: "सिफ़ारिशें पाएं", s2d: "AI 3500+ योजनाओं में से सर्वश्रेष्ठ दिखाता है।",
      s3: "मार्गदर्शन से आवेदन", s3d: "आधिकारिक पोर्टल पर आवेदन के चरण-दर-चरण निर्देश।",
      faqTitle: "अक्सर पूछे जाने वाले प्रश्न",
      ctaT: "सही योजना खोजने में सहायता चाहिए?",
      ctaD: "AI सहायक से हिंदी, तमिल, बंगाली या 8 अन्य भाषाओं में बात करें।",
      ctaBtn: "चैट शुरू करें →",
    }
  })[lang], [lang]);

  const stats = [
    { v: "3500+", l: t.stat1, icon: <Shield style={{ width: 20, height: 20 }} />, c: PRIMARY, bg: '#EFF6FF' },
    { v: "1200+", l: t.stat2, icon: <Landmark style={{ width: 20, height: 20 }} />, c: '#059669', bg: '#ECFDF5' },
    { v: "2300+", l: t.stat3, icon: <Users style={{ width: 20, height: 20 }} />, c: '#D97706', bg: '#FFFBEB' },
  ];

  const cats = [
    { n: lang === 'en' ? "Agriculture" : "कृषि", c: 611, i: "🌾", s: lang === 'en' ? "Farming, Subsidies" : "खेती, सब्सिडी" },
    { n: lang === 'en' ? "Education" : "शिक्षा", c: 937, i: "📚", s: lang === 'en' ? "Scholarships, Skills" : "छात्रवृत्ति" },
    { n: lang === 'en' ? "Health" : "स्वास्थ्य", c: 219, i: "🏥", s: lang === 'en' ? "Insurance, Treatment" : "बीमा, उपचार" },
    { n: lang === 'en' ? "Business" : "व्यापार", c: 585, i: "💼", s: lang === 'en' ? "Loans, MSME" : "ऋण, एमएसएमई" },
    { n: lang === 'en' ? "Housing" : "आवास", c: 100, i: "🏠", s: lang === 'en' ? "Low-cost Homes" : "कम लागत" },
    { n: lang === 'en' ? "Employment" : "रोजगार", c: 313, i: "🔧", s: lang === 'en' ? "Jobs, Training" : "नौकरी" },
    { n: lang === 'en' ? "Banking" : "बैंकिंग", c: 273, i: "🏦", s: lang === 'en' ? "Insurance, Savings" : "बीमा, बचत" },
    { n: lang === 'en' ? "Science & IT" : "विज्ञान", c: 71, i: "💻", s: lang === 'en' ? "Research" : "अनुसंधान" },
  ];

  const faqs = [
    { q: lang === 'en' ? "What is Yojna Saathi?" : "योजना साथी क्या है?", a: lang === 'en' ? "A free AI platform to help every Indian find eligible government schemes in their own language." : "एक मुफ्त AI मंच जो हर भारतीय को पात्र सरकारी योजनाएं खोजने में मदद करता है।" },
    { q: lang === 'en' ? "Can I apply directly?" : "क्या मैं सीधे आवेदन कर सकता हूँ?", a: lang === 'en' ? "We guide you step-by-step to official government portals where you can apply." : "हम आपको आधिकारिक पोर्टल पर मार्गदर्शन करते हैं।" },
    { q: lang === 'en' ? "Which languages are supported?" : "कौन सी भाषाएं हैं?", a: lang === 'en' ? "Hindi, English, Tamil, Telugu, Bengali, Gujarati, Punjabi, Kannada, Malayalam, Odia, and Marathi." : "हिंदी, अंग्रेजी, तमिल, तेलुगु, बंगाली, गुजराती, पंजाबी, कन्नड़, मलयालम, ओड़िया, मराठी।" },
    { q: lang === 'en' ? "Is my data safe?" : "क्या डेटा सुरक्षित है?", a: lang === 'en' ? "We don't store personal data. Conversations are processed securely." : "हम व्यक्तिगत डेटा नहीं रखते।" },
  ];

  const steps = [
    { title: t.s1, desc: t.s1d, icon: <FileText style={{ width: 22, height: 22 }} /> },
    { title: t.s2, desc: t.s2d, icon: <Search style={{ width: 22, height: 22 }} /> },
    { title: t.s3, desc: t.s3d, icon: <CheckCircle2 style={{ width: 22, height: 22 }} /> },
  ];

  const btnPrimary = { display: 'inline-flex', alignItems: 'center', gap: 8, background: GRAD, color: '#fff', fontWeight: 600, border: 'none', cursor: 'pointer', padding: '13px 28px', borderRadius: 999, fontSize: 15, textDecoration: 'none' };
  const btnSecondary = { display: 'inline-flex', alignItems: 'center', gap: 8, background: '#fff', color: PRIMARY, fontWeight: 600, border: '1.5px solid #e5e7eb', cursor: 'pointer', padding: '13px 28px', borderRadius: 999, fontSize: 15, textDecoration: 'none' };

  return (
    <div style={{ minHeight: '100vh', background: '#faf7f2' }}>
      <Navbar lang={lang} setLang={setLang} />

      {/* ── HERO ── */}
      <section style={{ ...MAX_W, paddingTop: 48, paddingBottom: 56 }}>
        <div style={{ textAlign: 'center', maxWidth: 680, margin: '0 auto' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '6px 16px', borderRadius: 999, background: '#EFF6FF', border: '1px solid #DBEAFE', fontSize: 13, color: PRIMARY, fontWeight: 500, marginBottom: 20 }}>
            <Sparkles style={{ width: 14, height: 14 }} />{t.badge}
          </span>
          <h1 style={{ fontSize: 'clamp(28px, 6vw, 48px)', fontWeight: 800, lineHeight: 1.15, letterSpacing: '-0.02em', color: '#111827' }}>
            {t.h1a}{' '}
            <span style={{ background: GRAD, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{t.h1b}</span>
          </h1>
          <p style={{ marginTop: 16, fontSize: 'clamp(14px, 2.5vw, 17px)', color: '#6b7280', maxWidth: 520, marginLeft: 'auto', marginRight: 'auto', lineHeight: 1.7 }}>
            {t.desc}
          </p>
          <div style={{ marginTop: 28, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 12 }}>
              <Link href="/schemes" style={btnPrimary} id="hero-browse-btn">
                {t.cta1}<ArrowRight style={{ width: 16, height: 16 }} />
              </Link>
              <button onClick={() => router.push('/chat')} style={btnSecondary} id="hero-chat-btn">
                <HelpCircle style={{ width: 16, height: 16 }} />{t.cta2}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section style={{ ...MAX_W, paddingBottom: 48 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 12 }}>
          {stats.map((s, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: 18, borderRadius: 16, background: 'rgba(255,255,255,0.7)', border: '1px solid rgba(0,0,0,0.06)' }}>
              <div style={{ width: 48, height: 48, borderRadius: 12, background: s.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', color: s.c, flexShrink: 0 }}>
                {s.icon}
              </div>
              <div>
                <div style={{ fontSize: 24, fontWeight: 800, color: s.c, letterSpacing: '-0.02em' }}>{s.v}</div>
                <div style={{ fontSize: 13, color: '#6b7280', fontWeight: 500 }}>{s.l}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── CATEGORIES ── */}
      <section style={{ ...MAX_W, paddingBottom: 56 }}>
        <div style={{ textAlign: 'center', marginBottom: 28 }}>
          <h2 style={{ fontSize: 'clamp(22px, 4vw, 32px)', fontWeight: 800, color: '#111827' }}>{t.catTitle}</h2>
          <p style={{ color: '#6b7280', marginTop: 6, fontSize: 14 }}>{t.catSub}</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: 10 }}>
          {cats.map((c, i) => (
            <div key={i} style={{ padding: 16, borderRadius: 14, background: 'rgba(255,255,255,0.8)', border: '1px solid rgba(0,0,0,0.06)', cursor: 'pointer', transition: 'transform 0.2s, box-shadow 0.2s' }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 20px rgba(0,0,0,0.06)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; }}>
              <span style={{ fontSize: 28, display: 'block', marginBottom: 6 }}>{c.i}</span>
              <div style={{ fontSize: 14, fontWeight: 600, color: '#111827' }}>{c.n}</div>
              <div style={{ fontSize: 12, color: '#9ca3af', marginTop: 2 }}>{c.s}</div>
              <div style={{ fontSize: 12, fontWeight: 600, color: PRIMARY, marginTop: 8 }}>{c.c} {lang === 'en' ? 'Schemes' : 'योजनाएँ'}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section style={{ ...MAX_W, paddingBottom: 56 }}>
        <div style={{ borderRadius: 24, padding: 'clamp(24px, 4vw, 48px)', background: 'rgba(255,255,255,0.6)', border: '1px solid rgba(0,0,0,0.06)' }}>
          <div style={{ textAlign: 'center', marginBottom: 36 }}>
            <h2 style={{ fontSize: 'clamp(22px, 4vw, 32px)', fontWeight: 800, color: '#111827' }}>{t.howTitle}</h2>
            <p style={{ color: '#6b7280', marginTop: 6, fontSize: 14 }}>{t.howSub}</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 32 }}>
            {steps.map((s, i) => (
              <div key={i} style={{ textAlign: 'center' }}>
                <div style={{ width: 40, height: 40, borderRadius: '50%', background: GRAD, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px', fontSize: 14, fontWeight: 700 }}>{i + 1}</div>
                <div style={{ width: 48, height: 48, borderRadius: 14, background: '#EFF6FF', color: PRIMARY, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 10px' }}>{s.icon}</div>
                <div style={{ fontSize: 15, fontWeight: 700, color: '#111827' }}>{s.title}</div>
                <div style={{ fontSize: 13, color: '#6b7280', marginTop: 4, lineHeight: 1.6 }}>{s.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section style={{ ...MAX_W, paddingBottom: 56 }}>
        <div style={{ textAlign: 'center', marginBottom: 28 }}>
          <h2 style={{ fontSize: 'clamp(22px, 4vw, 32px)', fontWeight: 800, color: '#111827' }}>{t.faqTitle}</h2>
        </div>
        <div style={{ maxWidth: 640, margin: '0 auto' }}>
          {faqs.map((f, i) => (
            <div key={i} style={{ marginBottom: 8, borderRadius: 14, background: 'rgba(255,255,255,0.8)', border: '1px solid rgba(0,0,0,0.06)', overflow: 'hidden' }}>
              <button onClick={() => setOpenFaq(openFaq === i ? null : i)} style={{
                width: '100%', textAlign: 'left', padding: '14px 18px', border: 'none', background: 'transparent',
                display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, cursor: 'pointer',
                fontSize: 14, fontWeight: 600, color: '#111827',
              }}>
                <span>{f.q}</span>
                <ChevronDown style={{ width: 16, height: 16, color: '#9ca3af', flexShrink: 0, transition: 'transform 0.2s', transform: openFaq === i ? 'rotate(180deg)' : 'none' }} />
              </button>
              {openFaq === i && (
                <div style={{ padding: '0 18px 14px', fontSize: 13, color: '#6b7280', lineHeight: 1.7, borderTop: '1px solid rgba(0,0,0,0.04)' }}>
                  {f.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ ...MAX_W, paddingBottom: 40 }}>
        <div style={{ borderRadius: 24, padding: 'clamp(32px, 5vw, 56px) clamp(20px, 4vw, 48px)', textAlign: 'center', color: '#fff', background: GRAD, position: 'relative', overflow: 'hidden' }}>
          <h3 style={{ fontSize: 'clamp(20px, 4vw, 28px)', fontWeight: 800 }}>{t.ctaT}</h3>
          <p style={{ marginTop: 10, opacity: 0.85, fontSize: 'clamp(13px, 2vw, 16px)' }}>{t.ctaD}</p>
          <button onClick={() => router.push('/chat')} style={{
            marginTop: 20, display: 'inline-flex', alignItems: 'center', gap: 8,
            background: '#fff', color: PRIMARY, fontWeight: 700, border: 'none', borderRadius: 999,
            padding: '12px 28px', fontSize: 14, cursor: 'pointer', boxShadow: '0 4px 14px rgba(0,0,0,0.15)',
          }} id="cta-chat-btn">
            <HelpCircle style={{ width: 16, height: 16 }} />{t.ctaBtn}
          </button>
        </div>
      </section>

      <Footer lang={lang} />
      <YojnaSaathi />
      <PWAInstallPrompt />
    </div>
  );
}
