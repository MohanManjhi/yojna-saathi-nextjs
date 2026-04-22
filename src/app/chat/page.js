'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import YojnaSaathi from '@/components/YojnaSaathi';
import Navbar from '@/components/Navbar';
import { Bot, Globe, Zap, Sparkles } from 'lucide-react';

const PRIMARY = '#0271BC';
const GRAD = 'linear-gradient(135deg, #0271BC, #1E90FF)';

export default function ChatPage() {
  const router = useRouter();
  const [lang, setLang] = useState("en");

  const features = [
    { icon: <Globe style={{ width: 16, height: 16 }} />, t: lang === 'en' ? "11 Languages" : "11 भाषाएं", d: lang === 'en' ? "Hindi, Tamil, Bengali, and more" : "हिंदी, तमिल, बंगाली और अधिक" },
    { icon: <Zap style={{ width: 16, height: 16 }} />, t: lang === 'en' ? "Instant Answers" : "तुरंत उत्तर", d: lang === 'en' ? "Powered by Google Gemini AI" : "Google Gemini AI द्वारा" },
    { icon: <Sparkles style={{ width: 16, height: 16 }} />, t: lang === 'en' ? "Voice Support" : "आवाज़ सहायता", d: lang === 'en' ? "Speak or type your questions" : "बोलें या टाइप करें" },
  ];

  return (
    <div style={{ minHeight: '100vh', background: '#faf7f2', display: 'flex', flexDirection: 'column' }}>
      <Navbar lang={lang} setLang={setLang} />

      <div style={{ flex: 1, display: 'flex' }}>
        {/* Left info panel — desktop only */}
        <div className="hidden lg:flex" style={{ width: 360, flexShrink: 0, flexDirection: 'column', justifyContent: 'center', padding: '48px 40px', borderRight: '1px solid rgba(0,0,0,0.06)' }}>
          <div style={{ width: 52, height: 52, borderRadius: 14, background: GRAD, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 20 }}>
            <Bot style={{ width: 24, height: 24, color: '#fff' }} />
          </div>
          <h1 style={{ fontSize: 24, fontWeight: 800, color: '#111', lineHeight: 1.3 }}>
            {lang === 'en' ? 'Chat with ' : 'बात करें '}<span style={{ background: GRAD, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>YojnaSaathi</span>
          </h1>
          <p style={{ marginTop: 12, fontSize: 14, color: '#6b7280', lineHeight: 1.7 }}>
            {lang === 'en' ? 'Ask about government schemes. Find eligible schemes, understand benefits, and get step-by-step application guidance.' : 'सरकारी योजनाओं के बारे में पूछें।'}
          </p>
          <div style={{ marginTop: 28, display: 'flex', flexDirection: 'column', gap: 16 }}>
            {features.map((f, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                <div style={{ width: 32, height: 32, borderRadius: 8, background: '#EFF6FF', color: PRIMARY, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{f.icon}</div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: '#111' }}>{f.t}</div>
                  <div style={{ fontSize: 12, color: '#9ca3af' }}>{f.d}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chat area */}
        <div style={{ flex: 1, position: 'relative' }}>
          <YojnaSaathi isFullPage={true} onToggleFullPage={() => router.push('/')} />
        </div>
      </div>
    </div>
  );
}
