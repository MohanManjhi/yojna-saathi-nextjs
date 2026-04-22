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
  Globe, Search, BookOpen, Users, HelpCircle, ChevronRight,
  ArrowUpRight, Sparkles, Check, Tag, Shield, Zap, Heart
} from "lucide-react";

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut" }
};

export default function Home() {
  const [lang, setLang] = useState("en");
  const router = useRouter();

  const t = useMemo(() => {
    const copy = {
      en: {
        brand: "Yojna Saathi",
        heroTitle: "Empowering Citizens with",
        heroTitleHighlight: "Government Schemes",
        heroDesc: "Discover, understand, and apply for 3500+ government schemes in your own language. AI-powered multilingual assistant for every Indian citizen.",
        browseSchemes: "Browse Schemes",
        chatbot: "Chat with Saathi",
        totalSchemes: "Total Schemes",
        centralSchemes: "Central Schemes",
        stateSchemes: "State Schemes",
        exploreCategory: "Explore by Category",
        howItWorks: "How Yojna Saathi Works",
        fillDetails: "Fill Details",
        fillDetailsDesc: "Start with your basic details like age, state, and category.",
        discoverSchemes: "Discover Schemes",
        discoverSchemesDesc: "AI instantly finds matching schemes from 3500+ options.",
        applyEasily: "Apply Easily",
        applyEasilyDesc: "Get step-by-step guidance to apply on official portals.",
        faq: "Frequently Asked Questions",
        ctaTitle: "Need help finding the right scheme?",
        ctaDesc: "Our multilingual AI assistant can guide you in your preferred language.",
        viewMore: "View more questions",
      },
      hi: {
        brand: "योजना साथी",
        heroTitle: "नागरिकों को सशक्त बनाना",
        heroTitleHighlight: "सरकारी योजनाओं से",
        heroDesc: "अपनी भाषा में 3500+ सरकारी योजनाओं को खोजें, समझें और आवेदन करें। हर भारतीय नागरिक के लिए AI-संचालित बहुभाषी सहायक।",
        browseSchemes: "योजनाएँ देखें",
        chatbot: "साथी से चैट करें",
        totalSchemes: "कुल योजनाएँ",
        centralSchemes: "केंद्रीय योजनाएँ",
        stateSchemes: "राज्य योजनाएँ",
        exploreCategory: "श्रेणी के अनुसार खोजें",
        howItWorks: "योजना साथी कैसे काम करता है",
        fillDetails: "विवरण भरें",
        fillDetailsDesc: "अपनी उम्र, राज्य और श्रेणी जैसे बुनियादी विवरणों के साथ शुरू करें।",
        discoverSchemes: "योजनाएँ खोजें",
        discoverSchemesDesc: "AI तुरंत 3500+ विकल्पों में से मिलान योजनाएँ ढूंढता है।",
        applyEasily: "आसानी से आवेदन करें",
        applyEasilyDesc: "आधिकारिक पोर्टल पर आवेदन करने के लिए चरण-दर-चरण मार्गदर्शन प्राप्त करें।",
        faq: "अक्सर पूछे जाने वाले प्रश्न",
        ctaTitle: "सही योजना खोजने में सहायता चाहिए?",
        ctaDesc: "हमारा बहुभाषी AI सहायक आपकी पसंदीदा भाषा में आपका मार्गदर्शन कर सकता है।",
        viewMore: "और प्रश्न देखें",
      },
    };
    return copy[lang];
  }, [lang]);

  const categories = [
    { name: "Agriculture", count: 611, icon: "🌾" },
    { name: "Banking & Insurance", count: 273, icon: "🏦" },
    { name: "Business", count: 585, icon: "💼" },
    { name: "Education", count: 937, icon: "📚" },
    { name: "Health", count: 219, icon: "🏥" },
    { name: "Housing", count: 100, icon: "🏠" },
    { name: "Science & IT", count: 71, icon: "💻" },
    { name: "Skills & Employment", count: 313, icon: "🔧" },
  ];

  const faqs = [
    lang === 'en' ? "What is Yojna Saathi?" : "योजना साथी क्या है?",
    lang === 'en' ? "How can Yojna Saathi help me?" : "योजना साथी मेरी कैसे मदद कर सकता है?",
    lang === 'en' ? "Can I apply directly through Yojna Saathi?" : "क्या मैं सीधे योजना साथी के माध्यम से आवेदन कर सकता हूँ?",
    lang === 'en' ? "How does it suggest schemes?" : "यह योजनाओं का सुझाव कैसे देता है?",
    lang === 'en' ? "What details do I need to provide?" : "मुझे कौन से विवरण प्रदान करने की आवश्यकता है?",
  ];

  return (
    <div className="min-h-screen mesh-bg text-gray-900">
      <Navbar lang={lang} setLang={setLang} />

      {/* HERO SECTION */}
      <section className="max-w-7xl mx-auto px-4 py-16 md:py-24">
        <motion.div {...fadeInUp} className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 text-sm text-[#0271BC] font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            {lang === 'en' ? 'AI-Powered • 11 Languages • 3500+ Schemes' : 'AI-संचालित • 11 भाषाएँ • 3500+ योजनाएँ'}
          </div>
          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            {t.heroTitle}{' '}
            <span className="gradient-text">{t.heroTitleHighlight}</span>
          </h1>
          <p className="mt-6 text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            {t.heroDesc}
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link href="/schemes"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#0271BC] to-[#1E90FF] text-white px-8 py-3.5 font-medium hover:shadow-xl hover:shadow-blue-500/20 transition-all btn-press text-lg"
              id="hero-browse-btn"
            >
              {t.browseSchemes}
              <ArrowUpRight className="w-5 h-5" />
            </Link>
            <button 
              onClick={() => router.push('/chat')}
              className="inline-flex items-center gap-2 rounded-full glass border-2 border-[#0271BC]/20 text-[#0271BC] px-8 py-3.5 font-medium hover:bg-blue-50 transition-all btn-press text-lg"
              id="hero-chat-btn"
            >
              <HelpCircle className="w-5 h-5" />
              {t.chatbot}
            </button>
          </div>
        </motion.div>
      </section>

      {/* STATS SECTION */}
      <section className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { value: "3500+", label: t.totalSchemes, gradient: "from-blue-500 to-cyan-400", bg: "bg-blue-50", icon: <Shield className="w-6 h-6" /> },
            { value: "1200+", label: t.centralSchemes, gradient: "from-emerald-500 to-green-400", bg: "bg-emerald-50", icon: <Zap className="w-6 h-6" /> },
            { value: "2300+", label: t.stateSchemes, gradient: "from-amber-500 to-orange-400", bg: "bg-amber-50", icon: <Heart className="w-6 h-6" /> },
          ].map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className={`${stat.bg} rounded-2xl p-6 text-center card-hover border border-white/50`}
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${stat.gradient} flex items-center justify-center text-white mx-auto mb-3`}>
                {stat.icon}
              </div>
              <h3 className="text-3xl font-bold text-gray-900">{stat.value}</h3>
              <p className="text-gray-600 mt-1 font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CATEGORIES SECTION */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold">
            <span className="gradient-text">{t.exploreCategory}</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {categories.map((cat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.05 }}
              className="bg-white/80 rounded-xl border border-gray-100 p-5 card-hover cursor-pointer group"
            >
              <div className="flex items-center gap-3">
                <span className="text-3xl group-hover:scale-110 transition-transform">{cat.icon}</span>
                <div>
                  <h3 className="font-semibold text-gray-900 group-hover:text-[#0271BC] transition-colors">{cat.name}</h3>
                  <p className="text-sm text-gray-500">{cat.count} {lang === 'en' ? 'Schemes' : 'योजनाएँ'}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="glass rounded-3xl p-8 md:p-12 border border-white/30">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold">
              <span className="gradient-text">{t.howItWorks}</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: t.fillDetails, desc: t.fillDetailsDesc, icon: <BookOpen className="w-8 h-8" />, step: "01" },
              { title: t.discoverSchemes, desc: t.discoverSchemesDesc, icon: <Search className="w-8 h-8" />, step: "02" },
              { title: t.applyEasily, desc: t.applyEasilyDesc, icon: <Check className="w-8 h-8" />, step: "03" },
            ].map((step, idx) => (
              <motion.div key={idx} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.15 }}
                className="text-center relative">
                <div className="text-6xl font-black text-[#0271BC]/5 absolute top-0 left-1/2 -translate-x-1/2">{step.step}</div>
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-[#0271BC] to-[#00BFFF] flex items-center justify-center text-white mx-auto mb-4 relative z-10">
                  {step.icon}
                </div>
                <h3 className="font-bold text-lg">{step.title}</h3>
                <p className="text-sm text-gray-600 mt-2">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold">
            <span className="gradient-text">{t.faq}</span>
          </h2>
        </div>
        <div className="max-w-3xl mx-auto space-y-3">
          {faqs.map((q, idx) => (
            <motion.div key={idx} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: idx * 0.08 }}
              className="bg-white/80 border border-gray-100 rounded-xl p-4 flex items-center justify-between card-hover cursor-pointer group">
              <p className="font-medium group-hover:text-[#0271BC] transition-colors">{q}</p>
              <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-[#0271BC] group-hover:translate-x-1 transition-all" />
            </motion.div>
          ))}
          <button className="mt-6 mx-auto block text-[#0271BC] font-medium hover:underline">
            {t.viewMore} →
          </button>
        </div>
      </section>

      {/* CHATBOT CTA */}
      <section className="max-w-7xl mx-auto px-4 py-8 mb-8">
        <div className="rounded-3xl p-8 md:p-12 bg-gradient-to-r from-[#0271BC] via-[#1E90FF] to-[#00BFFF] text-white relative overflow-hidden">
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 30% 50%, white, transparent 50%), radial-gradient(circle at 70% 50%, white, transparent 50%)' }} />
          <div className="max-w-2xl mx-auto text-center relative z-10">
            <h3 className="text-2xl md:text-3xl font-bold">{t.ctaTitle}</h3>
            <p className="mt-3 opacity-90 text-lg">{t.ctaDesc}</p>
            <button 
              onClick={() => router.push('/chat')}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-white text-[#0271BC] px-8 py-3 font-bold hover:bg-gray-50 hover:shadow-xl transition-all btn-press"
              id="cta-chat-btn"
            >
              <HelpCircle className="w-5 h-5" />
              {t.chatbot}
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
