'use client';

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import YojnaSaathi from "@/components/YojnaSaathi";
import PWAInstallPrompt from "@/components/PWAInstallPrompt";
import { useState, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  Search, BookOpen, HelpCircle, ChevronRight, ArrowRight,
  Sparkles, CheckCircle2, Shield, Zap, Heart, Users, FileText, Landmark
} from "lucide-react";

export default function Home() {
  const [lang, setLang] = useState("en");
  const router = useRouter();

  const t = useMemo(() => ({
    en: {
      badge: "AI-Powered • 11 Languages • 3500+ Schemes",
      heroTitle1: "Empowering Citizens with",
      heroTitle2: "Government Schemes",
      heroDesc: "Discover, understand, and apply for 3500+ Central & State government schemes — in your own language. AI-powered multilingual assistant for every Indian citizen.",
      browseCta: "Explore Schemes",
      chatCta: "Chat with Saathi",
      totalSchemes: "Total Schemes", centralSchemes: "Central Schemes", stateSchemes: "State Schemes",
      exploreTitle: "Explore by Category",
      exploreDesc: "Find schemes across Agriculture, Education, Health, and more.",
      howTitle: "How It Works",
      howDesc: "Three simple steps to find and apply for the right scheme.",
      step1: "Share Your Details", step1d: "Tell us about yourself — age, state, occupation, and category.",
      step2: "Get Recommendations", step2d: "Our AI scans 3500+ schemes and shows you the best matches.",
      step3: "Apply with Guidance", step3d: "Follow step-by-step instructions to apply on official portals.",
      faqTitle: "Frequently Asked Questions",
      ctaTitle: "Need help finding the right scheme?",
      ctaDesc: "Talk to our AI assistant in Hindi, Tamil, Bengali, or 8 other languages.",
      ctaCta: "Start Chatting →",
    },
    hi: {
      badge: "AI-संचालित • 11 भाषाएँ • 3500+ योजनाएँ",
      heroTitle1: "नागरिकों को सशक्त बनाना",
      heroTitle2: "सरकारी योजनाओं से",
      heroDesc: "अपनी भाषा में 3500+ केंद्र और राज्य सरकारी योजनाओं को खोजें, समझें और आवेदन करें। हर भारतीय नागरिक के लिए AI-संचालित बहुभाषी सहायक।",
      browseCta: "योजनाएँ देखें",
      chatCta: "साथी से चैट करें",
      totalSchemes: "कुल योजनाएँ", centralSchemes: "केंद्रीय योजनाएँ", stateSchemes: "राज्य योजनाएँ",
      exploreTitle: "श्रेणी के अनुसार खोजें",
      exploreDesc: "कृषि, शिक्षा, स्वास्थ्य और अन्य क्षेत्रों में योजनाएँ खोजें।",
      howTitle: "कैसे काम करता है",
      howDesc: "सही योजना खोजने और आवेदन करने के तीन आसान कदम।",
      step1: "अपना विवरण दें", step1d: "अपनी उम्र, राज्य, व्यवसाय और श्रेणी बताएं।",
      step2: "सिफ़ारिशें पाएं", step2d: "AI 3500+ योजनाओं में से सर्वश्रेष्ठ दिखाता है।",
      step3: "मार्गदर्शन से आवेदन करें", step3d: "आधिकारिक पोर्टल पर आवेदन करने के चरण-दर-चरण निर्देश।",
      faqTitle: "अक्सर पूछे जाने वाले प्रश्न",
      ctaTitle: "सही योजना खोजने में सहायता चाहिए?",
      ctaDesc: "हमारे AI सहायक से हिंदी, तमिल, बंगाली या 8 अन्य भाषाओं में बात करें।",
      ctaCta: "चैट शुरू करें →",
    }
  })[lang], [lang]);

  const stats = [
    { value: "3500+", label: t.totalSchemes, icon: <Shield className="w-5 h-5" />, color: "#0271BC", bg: "#EFF6FF" },
    { value: "1200+", label: t.centralSchemes, icon: <Landmark className="w-5 h-5" />, color: "#059669", bg: "#ECFDF5" },
    { value: "2300+", label: t.stateSchemes, icon: <Users className="w-5 h-5" />, color: "#D97706", bg: "#FFFBEB" },
  ];

  const categories = [
    { name: lang === 'en' ? "Agriculture" : "कृषि", count: 611, icon: "🌾", sub: lang === 'en' ? "Farming, Subsidies" : "खेती, सब्सिडी" },
    { name: lang === 'en' ? "Education" : "शिक्षा", count: 937, icon: "📚", sub: lang === 'en' ? "Scholarships, Skills" : "छात्रवृत्ति, कौशल" },
    { name: lang === 'en' ? "Health" : "स्वास्थ्य", count: 219, icon: "🏥", sub: lang === 'en' ? "Insurance, Treatment" : "बीमा, उपचार" },
    { name: lang === 'en' ? "Business" : "व्यापार", count: 585, icon: "💼", sub: lang === 'en' ? "Loans, MSME" : "ऋण, एमएसएमई" },
    { name: lang === 'en' ? "Housing" : "आवास", count: 100, icon: "🏠", sub: lang === 'en' ? "Low-cost, Subsidies" : "कम लागत, सब्सिडी" },
    { name: lang === 'en' ? "Employment" : "रोजगार", count: 313, icon: "🔧", sub: lang === 'en' ? "Jobs, Training" : "नौकरी, प्रशिक्षण" },
    { name: lang === 'en' ? "Banking" : "बैंकिंग", count: 273, icon: "🏦", sub: lang === 'en' ? "Insurance, Savings" : "बीमा, बचत" },
    { name: lang === 'en' ? "Science & IT" : "विज्ञान और IT", count: 71, icon: "💻", sub: lang === 'en' ? "Research, Innovation" : "अनुसंधान, नवाचार" },
  ];

  const faqs = [
    { q: lang === 'en' ? "What is Yojna Saathi?" : "योजना साथी क्या है?", a: lang === 'en' ? "A free AI-powered platform to help every Indian find and apply for eligible government schemes in their own language." : "एक मुफ्त AI-संचालित मंच जो हर भारतीय को उनकी भाषा में पात्र सरकारी योजनाएं खोजने में मदद करता है।" },
    { q: lang === 'en' ? "Can I apply directly through Yojna Saathi?" : "क्या मैं सीधे योजना साथी से आवेदन कर सकता हूँ?", a: lang === 'en' ? "We guide you step-by-step to the official government portals where you can apply." : "हम आपको आधिकारिक सरकारी पोर्टल पर कदम-दर-कदम मार्गदर्शन करते हैं।" },
    { q: lang === 'en' ? "Which languages are supported?" : "कौन सी भाषाएं समर्थित हैं?", a: lang === 'en' ? "Hindi, English, Tamil, Telugu, Bengali, Gujarati, Punjabi, Kannada, Malayalam, Odia, and Marathi." : "हिंदी, अंग्रेजी, तमिल, तेलुगु, बंगाली, गुजराती, पंजाबी, कन्नड़, मलयालम, ओड़िया, और मराठी।" },
    { q: lang === 'en' ? "Is my data safe?" : "क्या मेरा डेटा सुरक्षित है?", a: lang === 'en' ? "We don't store personal data. Your conversations are processed securely and not saved." : "हम व्यक्तिगत डेटा संग्रहित नहीं करते। आपकी बातचीत सुरक्षित रूप से संसाधित होती है।" },
  ];

  const [openFaq, setOpenFaq] = useState(null);

  const steps = [
    { title: t.step1, desc: t.step1d, icon: <FileText className="w-6 h-6" /> },
    { title: t.step2, desc: t.step2d, icon: <Search className="w-6 h-6" /> },
    { title: t.step3, desc: t.step3d, icon: <CheckCircle2 className="w-6 h-6" /> },
  ];

  return (
    <div className="min-h-screen mesh-bg">
      <Navbar lang={lang} setLang={setLang} />

      {/* ══ HERO ══ */}
      <section className="container-app pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto">
          <span className="pill mb-5 inline-flex"><Sparkles className="w-3.5 h-3.5" />{t.badge}</span>
          <h1 className="section-heading text-4xl sm:text-5xl lg:text-[3.5rem]">
            {t.heroTitle1}{' '}
            <span className="gradient-text">{t.heroTitle2}</span>
          </h1>
          <p className="mt-5 text-base sm:text-lg text-gray-500 max-w-xl mx-auto leading-relaxed">
            {t.heroDesc}
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link href="/schemes" className="btn-primary w-full sm:w-auto justify-center" id="hero-browse-btn">
              {t.browseCta}<ArrowRight className="w-4 h-4" />
            </Link>
            <button onClick={() => router.push('/chat')} className="btn-secondary w-full sm:w-auto justify-center" id="hero-chat-btn">
              <HelpCircle className="w-4 h-4" />{t.chatCta}
            </button>
          </div>
        </motion.div>
      </section>

      {/* ══ STATS ══ */}
      <section className="container-app pb-16">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {stats.map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
              className="flex items-center gap-4 p-5 rounded-2xl border bg-white/70" style={{ borderColor: "rgba(0,0,0,0.06)" }}>
              <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0" style={{ background: s.bg, color: s.color }}>
                {s.icon}
              </div>
              <div>
                <p className="text-2xl font-extrabold tracking-tight" style={{ color: s.color }}>{s.value}</p>
                <p className="text-sm text-gray-500 font-medium">{s.label}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ══ CATEGORIES ══ */}
      <section className="container-app pb-20">
        <div className="text-center mb-8">
          <h2 className="section-heading">{t.exploreTitle}</h2>
          <p className="text-gray-500 mt-2">{t.exploreDesc}</p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
          {categories.map((c, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}
              className="p-4 sm:p-5 rounded-2xl bg-white/80 border cursor-pointer card-hover group"
              style={{ borderColor: "rgba(0,0,0,0.06)" }}>
              <span className="text-2xl sm:text-3xl block mb-2 group-hover:scale-110 transition-transform origin-left">{c.icon}</span>
              <h3 className="font-semibold text-sm sm:text-base text-gray-900 group-hover:text-[#0271BC] transition-colors">{c.name}</h3>
              <p className="text-xs text-gray-400 mt-0.5">{c.sub}</p>
              <p className="text-xs font-semibold text-[#0271BC] mt-2">{c.count} {lang === 'en' ? 'Schemes' : 'योजनाएँ'}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ══ HOW IT WORKS ══ */}
      <section className="container-app pb-20">
        <div className="rounded-3xl p-6 sm:p-10 lg:p-14 bg-white/60 border" style={{ borderColor: "rgba(0,0,0,0.06)" }}>
          <div className="text-center mb-10">
            <h2 className="section-heading">{t.howTitle}</h2>
            <p className="text-gray-500 mt-2">{t.howDesc}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6">
            {steps.map((step, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.12 }}
                className="text-center relative">
                {/* Step number badge */}
                <div className="w-10 h-10 rounded-full mx-auto mb-4 flex items-center justify-center text-sm font-bold text-white"
                  style={{ background: "linear-gradient(135deg,#0271BC,#1E90FF)" }}>
                  {i + 1}
                </div>
                {/* Connector line on desktop */}
                {i < steps.length - 1 && (
                  <div className="hidden md:block absolute top-5 left-[calc(50%+28px)] w-[calc(100%-56px)] h-px bg-gray-200" />
                )}
                <div className="w-14 h-14 rounded-2xl mx-auto mb-3 flex items-center justify-center text-[#0271BC]"
                  style={{ background: "#EFF6FF" }}>
                  {step.icon}
                </div>
                <h3 className="font-bold text-base">{step.title}</h3>
                <p className="text-sm text-gray-500 mt-1.5 max-w-[260px] mx-auto">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ FAQ ══ */}
      <section className="container-app pb-20">
        <div className="text-center mb-8">
          <h2 className="section-heading">{t.faqTitle}</h2>
        </div>
        <div className="max-w-2xl mx-auto space-y-2.5">
          {faqs.map((faq, i) => (
            <div key={i} className="rounded-2xl bg-white/80 border overflow-hidden" style={{ borderColor: "rgba(0,0,0,0.06)" }}>
              <button className="w-full text-left px-5 py-4 flex items-center justify-between gap-4 hover:bg-gray-50/50 transition-colors"
                onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                <span className="font-medium text-sm sm:text-base">{faq.q}</span>
                <ChevronRight className={`w-4 h-4 text-gray-400 shrink-0 transition-transform ${openFaq === i ? "rotate-90" : ""}`} />
              </button>
              {openFaq === i && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} transition={{ duration: 0.2 }}
                  className="px-5 pb-4 text-sm text-gray-500 leading-relaxed" style={{ borderTop: "1px solid rgba(0,0,0,0.04)" }}>
                  {faq.a}
                </motion.div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ══ CTA ══ */}
      <section className="container-app pb-12">
        <div className="rounded-3xl px-6 py-10 sm:px-10 sm:py-14 text-center text-white relative overflow-hidden"
          style={{ background: "linear-gradient(135deg, #0271BC 0%, #1E90FF 50%, #00BFFF 100%)" }}>
          <div className="absolute inset-0 opacity-[0.07]" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }} />
          <div className="relative z-10 max-w-lg mx-auto">
            <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold">{t.ctaTitle}</h3>
            <p className="mt-3 text-white/80 text-sm sm:text-base">{t.ctaDesc}</p>
            <button onClick={() => router.push('/chat')}
              className="mt-6 inline-flex items-center gap-2 bg-white text-[#0271BC] font-bold px-7 py-3 rounded-full text-sm hover:shadow-lg transition-all"
              style={{ boxShadow: "0 4px 14px rgba(0,0,0,0.15)" }} id="cta-chat-btn">
              <HelpCircle className="w-4 h-4" />{t.ctaCta}
            </button>
          </div>
        </div>
      </section>

      <Footer lang={lang} />
      <YojnaSaathi />
      <PWAInstallPrompt />
    </div>
  );
}
