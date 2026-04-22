'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { MessageCircle, X, Mic, MicOff, Volume2, VolumeX, Send, Bot, Loader2, Globe } from 'lucide-react';
import { sampleSchemes, languagePatterns, languageNames, greetings, followUpQuestions, formatSchemeResponse } from '@/data/schemesData';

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
      <button onClick={open} 
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 w-14 h-14 rounded-full bg-gradient-to-br from-[#0271BC] to-[#1E90FF] text-white flex items-center justify-center shadow-lg hover:shadow-xl hover:scale-105 transition-all"
        id="chatbot-toggle">
        <MessageCircle className="w-6 h-6" />
        <span className="absolute top-0 right-0 w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-white animate-pulse-dot" />
      </button>
    );
  }

  return (
    <div className={isFullPage
      ? "fixed inset-0 z-50 bg-[#faf7f2] flex flex-col"
      : "fixed z-50 bottom-0 right-0 sm:bottom-6 sm:right-6 w-full h-[100dvh] sm:w-[380px] sm:h-[600px] sm:max-h-[calc(100vh-80px)] bg-white sm:rounded-2xl shadow-2xl sm:border border-black/5 flex flex-col overflow-hidden"
    }>
      {/* Header */}
      <div className="shrink-0 flex items-center justify-between px-4 py-3 sm:py-3.5 bg-gradient-to-r from-[#0271BC] to-[#1E90FF] text-white shadow-sm z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center backdrop-blur-sm">
            <Bot className="w-6 h-6" />
          </div>
          <div>
            <div className="font-bold text-base tracking-tight">YojnaSaathi</div>
            <div className="text-xs text-white/80 flex items-center gap-1.5 font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
              {languageNames[activeLang]}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button onClick={() => setShowLangPicker(!showLangPicker)} className="p-2 rounded-xl hover:bg-white/20 transition-colors">
            <Globe className="w-5 h-5" />
          </button>
          <button onClick={() => { setIsMuted(!isMuted); if (!isMuted) synthRef.current?.cancel(); }} className="p-2 rounded-xl hover:bg-white/20 transition-colors">
            {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
          </button>
          {!isFullPage && (
            <button onClick={close} className="p-2 rounded-xl hover:bg-white/20 transition-colors">
              <X className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>

      {/* Language Picker */}
      {showLangPicker && (
        <div className="shrink-0 p-3 bg-white border-b border-black/5 shadow-sm z-10">
          <div className="grid grid-cols-3 xs:grid-cols-4 gap-2">
            {Object.entries(languageNames).map(([code, name]) => (
              <button key={code} onClick={() => { setSelectedLang(code); setShowLangPicker(false); }} 
                className={`px-2 py-2 rounded-lg text-xs font-bold transition-all truncate
                  ${activeLang === code ? 'bg-[#0271BC] text-white shadow-sm' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
                {name}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3 sm:gap-4 bg-gray-50/50">
        {messages.map(m => (
          <div key={m.id} className={`flex ${m.type === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] sm:max-w-[80%] px-4 py-2.5 rounded-2xl text-[14px] sm:text-[15px] leading-relaxed whitespace-pre-wrap break-words shadow-sm
              ${m.type === 'user'
                ? 'bg-gradient-to-br from-[#0271BC] to-[#1E90FF] text-white rounded-br-sm'
                : 'bg-white text-gray-800 border border-black/5 rounded-bl-sm'}`}>
              {m.text}
              <div className={`text-[10px] sm:text-xs mt-1.5 font-medium ${m.type === 'user' ? 'text-white/60 text-right' : 'text-gray-400 text-left'}`}>
                {m.ts.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </div>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white border border-black/5 px-4 py-3 rounded-2xl rounded-bl-sm flex items-center gap-2.5 text-[14px] sm:text-[15px] text-gray-500 font-medium shadow-sm">
              <Loader2 className="w-5 h-5 text-[#0271BC] animate-spin" />
              {activeLang === 'hi' ? 'सोच रहा हूं…' : 'Thinking…'}
            </div>
          </div>
        )}
        <div ref={endRef} />
      </div>

      {/* Input */}
      <div className="shrink-0 p-3 sm:p-4 bg-white border-t border-black/5 flex items-end gap-2 sm:gap-3 z-10">
        <button onClick={() => { if (!recRef.current) return; if (isListening) { recRef.current.stop(); setIsListening(false); } else { recRef.current.start(); setIsListening(true); } }}
          className={`shrink-0 w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center transition-all
            ${isListening ? 'bg-red-500 text-white shadow-md animate-pulse' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}>
          {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
        </button>
        <textarea value={inputText} onChange={e => setInputText(e.target.value)} onKeyDown={onKey} rows={1}
          placeholder={activeLang === 'hi' ? 'संदेश लिखें…' : 'Type a message…'}
          className="flex-1 resize-none bg-gray-100 rounded-[1.25rem] px-4 py-2.5 sm:py-3 text-[14px] sm:text-[15px] font-medium border-none outline-none focus:ring-2 focus:ring-[#0271BC]/30 min-h-[44px] sm:min-h-[48px] max-h-[120px] placeholder:text-gray-400" />
        <button onClick={send} disabled={!inputText.trim() || isLoading}
          className="shrink-0 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-gradient-to-br from-[#0271BC] to-[#1E90FF] text-white flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-md hover:shadow-lg" 
          id="chatbot-send">
          {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5 translate-x-[-1px] translate-y-[1px]" />}
        </button>
      </div>
    </div>
  );
};

export default YojnaSaathi;
