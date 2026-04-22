'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import YojnaSaathi from '@/components/YojnaSaathi';
import Navbar from '@/components/Navbar';
import { ArrowLeft, Sparkles, Bot, Globe, Zap } from 'lucide-react';

export default function ChatPage() {
  const router = useRouter();
  const [lang, setLang] = useState("en");

  return (
    <div className="min-h-screen mesh-bg flex flex-col">
      <Navbar lang={lang} setLang={setLang} />

      <div className="flex-1 flex flex-col lg:flex-row">
        {/* Left info panel — visible on desktop */}
        <div className="hidden lg:flex lg:w-[340px] xl:w-[400px] shrink-0 flex-col justify-center px-10 py-12 border-r" style={{ borderColor: "rgba(0,0,0,0.06)" }}>
          <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6 text-white"
            style={{ background: "linear-gradient(135deg,#0271BC,#1E90FF)" }}>
            <Bot className="w-7 h-7" />
          </div>
          <h1 className="text-2xl font-extrabold text-gray-900 leading-tight">
            {lang === 'en' ? 'Chat with' : 'बात करें'}{' '}
            <span className="gradient-text">YojnaSaathi</span>
          </h1>
          <p className="mt-3 text-sm text-gray-500 leading-relaxed">
            {lang === 'en'
              ? 'Ask me anything about government schemes. I can help you find eligible schemes, understand benefits, and guide you through the application process.'
              : 'सरकारी योजनाओं के बारे में कुछ भी पूछें। मैं आपको पात्र योजनाएं खोजने, लाभ समझने और आवेदन प्रक्रिया में मदद कर सकता हूं।'}
          </p>
          <div className="mt-8 space-y-4">
            {[
              { icon: <Globe className="w-4 h-4" />, title: lang === 'en' ? "11 Languages" : "11 भाषाएं", desc: lang === 'en' ? "Hindi, Tamil, Bengali, and more" : "हिंदी, तमिल, बंगाली और अधिक" },
              { icon: <Zap className="w-4 h-4" />, title: lang === 'en' ? "Instant Answers" : "तुरंत उत्तर", desc: lang === 'en' ? "Powered by Google Gemini AI" : "Google Gemini AI द्वारा संचालित" },
              { icon: <Sparkles className="w-4 h-4" />, title: lang === 'en' ? "Voice Support" : "आवाज़ सहायता", desc: lang === 'en' ? "Speak or type your questions" : "बोलें या टाइप करें" },
            ].map((f, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 text-[#0271BC]" style={{ background: "#EFF6FF" }}>
                  {f.icon}
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-800">{f.title}</p>
                  <p className="text-xs text-gray-400">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chat area */}
        <div className="flex-1 relative">
          <YojnaSaathi isFullPage={true} onToggleFullPage={() => router.push('/')} />
        </div>
      </div>
    </div>
  );
}
