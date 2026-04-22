'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { MessageCircle, X, Mic, MicOff, Volume2, VolumeX, Send, Bot, Loader2, Globe } from 'lucide-react';
import { sampleSchemes, languagePatterns, languageNames, greetings, followUpQuestions, formatSchemeResponse } from '@/data/schemesData';

const PRIMARY = '#0271BC';
const GRAD = 'linear-gradient(135deg, #0271BC, #1E90FF)';

const YojnaSaathi = ({ isFullPage = false, onToggleFullPage }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [detectedLang, setDetectedLang] = useState('en');
  const [selectedLang, setSelectedLang] = useState('en');
  const [isListening, setIsListening] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isInit, setIsInit] = useState(false);
  const [showLangPicker, setShowLangPicker] = useState(false);

  const endRef = useRef(null);
  const recRef = useRef(null);
  const synthRef = useRef(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  const detect = useCallback((text) => {
    if (!text) return 'en';
    for (const [l, p] of Object.entries(languagePatterns)) { if (p.test(text)) return l; }
    return 'en';
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      recRef.current = new SR(); recRef.current.continuous = false; recRef.current.interimResults = false; recRef.current.lang = 'hi-IN';
      recRef.current.onresult = (e) => { setInputText(e.results[0][0].transcript); setIsListening(false); };
      recRef.current.onerror = () => setIsListening(false);
      recRef.current.onend = () => setIsListening(false);
    }
    if ('speechSynthesis' in window) synthRef.current = window.speechSynthesis;
    return () => { recRef.current?.stop(); };
  }, []);

  const speak = useCallback((text, lang) => {
    if (isMuted || !synthRef.current) return;
    synthRef.current.cancel();
    const u = new SpeechSynthesisUtterance(text.replace(/https?:\/\/[^\s]+/g, '').replace(/\s+/g, ' ').trim());
    u.lang = ({ hi: 'hi-IN', ta: 'ta-IN', te: 'te-IN', bn: 'bn-IN', en: 'en-IN' })[lang] || 'en-IN';
    u.rate = 0.9; synthRef.current.speak(u);
  }, [isMuted]);

  const init = useCallback(() => {
    if (isInit) return;
    const l = selectedLang || detectedLang;
    const g = greetings[l] || greetings.en;
    setMessages([{ id: Date.now(), type: 'bot', text: g, ts: new Date() }]);
    setIsInit(true);
    setTimeout(() => speak(g, l), 200);
  }, [selectedLang, detectedLang, isInit, speak]);

  const open = () => { setIsOpen(true); if (!isInit) init(); };
  const close = () => { setIsOpen(false); setIsInit(false); setMessages([]); recRef.current?.stop(); synthRef.current?.cancel(); };

  const send = async () => {
    if (!inputText.trim() || isLoading) return;
    setMessages(p => [...p, { id: Date.now(), type: 'user', text: inputText, ts: new Date() }]);
    const msg = inputText; setInputText(''); setIsLoading(true);
    const lang = detect(msg); setDetectedLang(lang);
    try {
      let resp;
      const m = msg.toLowerCase();
      const scheme = sampleSchemes.find(s => m.includes(s.title.toLowerCase()) || m.includes(s.titleHindi.toLowerCase()) || m.includes(s.category.toLowerCase()));
      if (scheme) { resp = JSON.stringify(formatSchemeResponse(scheme, lang), null, 2); }
      else { const r = await fetch('/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ message: msg, language: lang }) }); resp = (await r.json()).response; }
      setMessages(p => [...p, { id: Date.now() + 1, type: 'bot', text: resp, ts: new Date() }]);
      setTimeout(() => { setMessages(p => [...p, { id: Date.now() + 2, type: 'bot', text: (followUpQuestions[lang] || followUpQuestions.en), ts: new Date() }]); speak(resp, lang); }, 300);
    } catch { setMessages(p => [...p, { id: Date.now() + 1, type: 'bot', text: lang === 'hi' ? 'क्षमा करें, त्रुटि हुई।' : 'Sorry, something went wrong.', ts: new Date() }]); }
    finally { setIsLoading(false); }
  };

  const onKey = (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); } };
  const activeLang = selectedLang || detectedLang;

  // ── FAB ──
  if (!isOpen && !isFullPage) {
    return (
      <button onClick={open} style={{
        position: 'fixed', bottom: 20, right: 20, zIndex: 50, width: 56, height: 56, borderRadius: '50%',
        background: GRAD, color: '#fff', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
        boxShadow: '0 6px 20px rgba(2,113,188,0.4)',
      }} id="chatbot-toggle">
        <MessageCircle style={{ width: 24, height: 24 }} />
        <span style={{ position: 'absolute', top: -2, right: -2, width: 14, height: 14, borderRadius: '50%', background: '#10b981', border: '2px solid #fff', animation: 'pulse-dot 2s ease-in-out infinite' }} />
      </button>
    );
  }

  const popupStyle = isFullPage
    ? { position: 'fixed', inset: 0, zIndex: 50, background: '#faf7f2', display: 'flex', flexDirection: 'column' }
    : { position: 'fixed', zIndex: 50, bottom: 20, right: 20, width: 'min(380px, calc(100vw - 32px))', height: 'min(540px, calc(100vh - 80px))', background: '#fff', borderRadius: 18, boxShadow: '0 20px 60px rgba(0,0,0,0.15)', border: '1px solid rgba(0,0,0,0.08)', display: 'flex', flexDirection: 'column', overflow: 'hidden' };

  return (
    <div style={popupStyle}>
      {/* Header */}
      <div style={{ flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 14px', background: GRAD, color: '#fff' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 34, height: 34, borderRadius: 10, background: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Bot style={{ width: 18, height: 18 }} />
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 15 }}>YojnaSaathi</div>
            <div style={{ fontSize: 11, opacity: 0.8, display: 'flex', alignItems: 'center', gap: 4 }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#34d399', display: 'inline-block' }} />{languageNames[activeLang]}
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <button onClick={() => setShowLangPicker(!showLangPicker)} style={{ ...iconBtn }}><Globe style={{ width: 16, height: 16 }} /></button>
          <button onClick={() => { setIsMuted(!isMuted); if (!isMuted) synthRef.current?.cancel(); }} style={{ ...iconBtn }}>
            {isMuted ? <VolumeX style={{ width: 16, height: 16 }} /> : <Volume2 style={{ width: 16, height: 16 }} />}
          </button>
          <button onClick={close} style={{ ...iconBtn }}><X style={{ width: 16, height: 16 }} /></button>
        </div>
      </div>

      {/* Language Picker */}
      {showLangPicker && (
        <div style={{ flexShrink: 0, padding: '8px 12px', background: '#fff', borderBottom: '1px solid rgba(0,0,0,0.06)' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 4 }}>
            {Object.entries(languageNames).map(([code, name]) => (
              <button key={code} onClick={() => { setSelectedLang(code); setShowLangPicker(false); }} style={{
                padding: '6px 4px', borderRadius: 8, border: 'none', fontSize: 11, fontWeight: 500, cursor: 'pointer', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                background: activeLang === code ? PRIMARY : '#f3f4f6', color: activeLang === code ? '#fff' : '#4b5563',
              }}>{name}</button>
            ))}
          </div>
        </div>
      )}

      {/* Messages */}
      <div style={{ flex: 1, overflowY: 'auto', padding: 14, display: 'flex', flexDirection: 'column', gap: 10 }}>
        {messages.map(m => (
          <div key={m.id} style={{ display: 'flex', justifyContent: m.type === 'user' ? 'flex-end' : 'flex-start' }}>
            <div style={{
              maxWidth: '82%', padding: '10px 14px', borderRadius: 16, fontSize: 13, lineHeight: 1.6, whiteSpace: 'pre-wrap', wordBreak: 'break-word',
              ...(m.type === 'user'
                ? { background: PRIMARY, color: '#fff', borderBottomRightRadius: 4 }
                : { background: '#f3f4f6', color: '#1f2937', borderBottomLeftRadius: 4 })
            }}>
              {m.text}
              <div style={{ fontSize: 10, marginTop: 4, opacity: 0.5, textAlign: m.type === 'user' ? 'right' : 'left' }}>
                {m.ts.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </div>
            </div>
          </div>
        ))}
        {isLoading && (
          <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
            <div style={{ background: '#f3f4f6', padding: '10px 14px', borderRadius: 16, display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: '#6b7280' }}>
              <Loader2 style={{ width: 16, height: 16, color: PRIMARY, animation: 'spin 1s linear infinite' }} />
              {activeLang === 'hi' ? 'सोच रहा हूं…' : 'Thinking…'}
            </div>
          </div>
        )}
        <div ref={endRef} />
      </div>

      {/* Input */}
      <div style={{ flexShrink: 0, padding: '10px 12px', borderTop: '1px solid rgba(0,0,0,0.06)', background: '#fff', display: 'flex', alignItems: 'flex-end', gap: 8 }}>
        <button onClick={() => { if (!recRef.current) return; if (isListening) { recRef.current.stop(); setIsListening(false); } else { recRef.current.start(); setIsListening(true); } }}
          style={{ flexShrink: 0, width: 40, height: 40, borderRadius: '50%', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', background: isListening ? '#ef4444' : '#f3f4f6', color: isListening ? '#fff' : '#6b7280' }}>
          {isListening ? <MicOff style={{ width: 16, height: 16 }} /> : <Mic style={{ width: 16, height: 16 }} />}
        </button>
        <textarea value={inputText} onChange={e => setInputText(e.target.value)} onKeyDown={onKey} rows={1}
          placeholder={activeLang === 'hi' ? 'संदेश लिखें…' : 'Type a message…'}
          style={{ flex: 1, resize: 'none', background: '#f3f4f6', borderRadius: 20, padding: '10px 16px', fontSize: 13, border: 'none', outline: 'none', minHeight: 40, maxHeight: 90, fontFamily: 'inherit' }} />
        <button onClick={send} disabled={!inputText.trim() || isLoading}
          style={{ flexShrink: 0, width: 40, height: 40, borderRadius: '50%', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', background: GRAD, color: '#fff', opacity: (!inputText.trim() || isLoading) ? 0.4 : 1 }} id="chatbot-send">
          {isLoading ? <Loader2 style={{ width: 16, height: 16, animation: 'spin 1s linear infinite' }} /> : <Send style={{ width: 16, height: 16 }} />}
        </button>
      </div>
    </div>
  );
};

const iconBtn = { padding: 8, borderRadius: 8, background: 'transparent', border: 'none', color: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center' };

export default YojnaSaathi;
