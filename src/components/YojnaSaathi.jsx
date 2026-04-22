'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Mic, MicOff, Volume2, VolumeX, Send, Bot, User, Loader2, Globe } from 'lucide-react';
import { sampleSchemes, languagePatterns, languageNames, greetings, followUpQuestions, formatSchemeResponse } from '@/data/schemesData';

const YojnaSaathi = ({ isFullPage = false, onToggleFullPage }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [detectedLanguage, setDetectedLanguage] = useState('en');
  const [selectedLanguage, setSelectedLanguage] = useState('en');
  const [isListening, setIsListening] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);
  const [showLangPicker, setShowLangPicker] = useState(false);

  const messagesEndRef = useRef(null);
  const recognitionRef = useRef(null);
  const synthRef = useRef(null);

  useEffect(() => { messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  const detectLang = useCallback((text) => {
    if (!text) return 'en';
    for (const [lang, pattern] of Object.entries(languagePatterns)) { if (pattern.test(text)) return lang; }
    return 'en';
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      recognitionRef.current = new SR();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.lang = 'hi-IN';
      recognitionRef.current.onresult = (e) => { const t = e.results[0][0].transcript; setInputText(t); setDetectedLanguage(detectLang(t)); setIsListening(false); };
      recognitionRef.current.onerror = () => setIsListening(false);
      recognitionRef.current.onend = () => setIsListening(false);
    }
    if ('speechSynthesis' in window) synthRef.current = window.speechSynthesis;
    return () => { if (recognitionRef.current) recognitionRef.current.stop(); };
  }, [detectLang]);

  const speak = useCallback((text, lang = detectedLanguage) => {
    if (isMuted || !synthRef.current) return;
    synthRef.current.cancel();
    const u = new SpeechSynthesisUtterance(text.replace(/https?:\/\/[^\s]+/g, '').replace(/[.,!?;:]/g, ' ').replace(/\s+/g, ' ').trim());
    const m = { hi:'hi-IN', ta:'ta-IN', te:'te-IN', bn:'bn-IN', gu:'gu-IN', pa:'pa-IN', kn:'kn-IN', ml:'ml-IN', or:'or-IN', mr:'mr-IN', en:'en-IN' };
    u.lang = m[lang] || 'en-IN'; u.rate = 0.9; u.pitch = 1.1;
    synthRef.current.speak(u);
  }, [isMuted, detectedLanguage]);

  const initChat = useCallback(() => {
    if (isInitialized) return;
    const l = selectedLanguage || detectedLanguage;
    const g = greetings[l] || greetings.en;
    setMessages([{ id: Date.now(), type: 'bot', text: g, ts: new Date() }]);
    setIsInitialized(true);
    setTimeout(() => speak(g, l), 200);
  }, [selectedLanguage, detectedLanguage, isInitialized, speak]);

  const open = () => { setIsOpen(true); if (!isInitialized) initChat(); };
  const close = () => { setIsOpen(false); setIsInitialized(false); setMessages([]); recognitionRef.current?.stop(); synthRef.current?.cancel(); };

  const handleSchemeQuery = (msg, lang) => {
    const m = msg.toLowerCase();
    for (const s of sampleSchemes) {
      if (m.includes(s.title.toLowerCase()) || m.includes(s.titleHindi.toLowerCase()) || m.includes(s.category.toLowerCase()))
        return JSON.stringify(formatSchemeResponse(s, lang), null, 2);
    }
    return null;
  };

  const send = async () => {
    if (!inputText.trim() || isLoading) return;
    const userMsg = { id: Date.now(), type: 'user', text: inputText, ts: new Date() };
    setMessages(p => [...p, userMsg]); setInputText(''); setIsLoading(true);
    const lang = detectLang(inputText); setDetectedLanguage(lang);
    try {
      const scheme = handleSchemeQuery(inputText, lang);
      let response;
      if (scheme) { response = scheme; }
      else { const r = await fetch('/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ message: inputText, language: lang }) }); const d = await r.json(); response = d.response; }
      setMessages(p => [...p, { id: Date.now() + 1, type: 'bot', text: response, ts: new Date() }]);
      const fu = followUpQuestions[lang] || followUpQuestions.en;
      setTimeout(() => { setMessages(p => [...p, { id: Date.now() + 2, type: 'bot', text: fu, ts: new Date() }]); speak(response, lang); }, 300);
    } catch { setMessages(p => [...p, { id: Date.now() + 1, type: 'bot', text: lang === 'hi' ? 'क्षमा करें, कुछ त्रुटि हुई है।' : 'Sorry, something went wrong.', ts: new Date() }]); }
    finally { setIsLoading(false); }
  };

  const onKey = (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); } };

  // ── FAB ──
  if (!isOpen && !isFullPage) {
    return (
      <motion.button initial={{ scale: 0 }} animate={{ scale: 1 }} whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.92 }}
        onClick={open}
        className="fixed bottom-5 right-5 z-50 w-14 h-14 rounded-full flex items-center justify-center text-white shadow-lg"
        style={{ background: "linear-gradient(135deg,#0271BC,#1E90FF)", boxShadow: "0 6px 20px rgba(2,113,188,0.4)" }}
        aria-label="Open chat" id="chatbot-toggle">
        <MessageCircle className="w-6 h-6" />
        <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 border-2 border-white pulse-dot" />
      </motion.button>
    );
  }

  const activeLang = selectedLanguage || detectedLanguage;

  return (
    <AnimatePresence>
      <motion.div initial={{ opacity: 0, y: 20, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20, scale: 0.95 }}
        className={`flex flex-col ${isFullPage
          ? 'fixed inset-0 z-50 bg-[hsl(var(--bg))]'
          : 'fixed z-50 bottom-5 right-5 w-[min(380px,calc(100vw-40px))] h-[min(560px,calc(100vh-100px))] bg-white rounded-2xl shadow-2xl border overflow-hidden'
        }`} style={!isFullPage ? { borderColor: "rgba(0,0,0,0.08)" } : {}}>

        {/* ── Header ── */}
        <div className="shrink-0 flex items-center justify-between px-4 py-3 text-white"
          style={{ background: "linear-gradient(135deg,#0271BC,#1E90FF)" }}>
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
              <Bot className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h3 className="font-bold text-base leading-tight">YojnaSaathi</h3>
              <div className="flex items-center gap-1.5 text-xs opacity-80">
                <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full pulse-dot" />
                <span>{languageNames[activeLang]}</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-0.5 shrink-0">
            <button onClick={() => setShowLangPicker(!showLangPicker)} className="p-2 rounded-lg hover:bg-white/15 transition-colors"><Globe className="w-4 h-4" /></button>
            <button onClick={() => { setIsMuted(!isMuted); if (!isMuted && synthRef.current) synthRef.current.cancel(); }} className="p-2 rounded-lg hover:bg-white/15 transition-colors">
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
            <button onClick={close} className="p-2 rounded-lg hover:bg-white/15 transition-colors"><X className="w-4 h-4" /></button>
          </div>
        </div>

        {/* ── Language Picker ── */}
        {showLangPicker && (
          <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} className="shrink-0 border-b bg-white px-3 py-2.5 overflow-hidden" style={{ borderColor: "rgba(0,0,0,0.06)" }}>
            <div className="grid grid-cols-4 gap-1.5">
              {Object.entries(languageNames).map(([code, name]) => (
                <button key={code} onClick={() => { setSelectedLanguage(code); setShowLangPicker(false); }}
                  className={`py-1.5 px-1 text-[11px] rounded-lg font-medium transition-colors truncate
                    ${activeLang === code ? 'bg-[#0271BC] text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
                  {name}
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {/* ── Messages ── */}
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
          {messages.map(m => (
            <motion.div key={m.id} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
              className={`flex ${m.type === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[82%] px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed
                ${m.type === 'user' ? 'bg-[#0271BC] text-white rounded-br-md' : 'bg-gray-100 text-gray-800 rounded-bl-md'}`}>
                <div className="whitespace-pre-wrap break-words">{m.text}</div>
                <div className={`text-[10px] mt-1 ${m.type === 'user' ? 'text-white/50 text-right' : 'text-gray-400'}`}>
                  {m.ts.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
            </motion.div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-gray-100 px-4 py-3 rounded-2xl rounded-bl-md flex items-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin text-[#0271BC]" />
                <span className="text-sm text-gray-500">{activeLang === 'hi' ? 'सोच रहा हूं…' : 'Thinking…'}</span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* ── Input ── */}
        <div className="shrink-0 px-3 py-3 border-t bg-white" style={{ borderColor: "rgba(0,0,0,0.06)" }}>
          <div className="flex items-end gap-2">
            <button onClick={() => { if (!recognitionRef.current) return; if (isListening) { recognitionRef.current.stop(); setIsListening(false); } else { recognitionRef.current.start(); setIsListening(true); } }}
              className={`shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-all ${isListening ? 'bg-red-500 text-white' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}>
              {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
            </button>
            <textarea value={inputText} onChange={e => setInputText(e.target.value)} onKeyDown={onKey} rows={1}
              placeholder={activeLang === 'hi' ? 'अपना संदेश लिखें…' : 'Type a message…'}
              className="flex-1 resize-none bg-gray-100 rounded-2xl px-4 py-2.5 text-sm outline-none placeholder:text-gray-400 focus:ring-2 focus:ring-[#0271BC]/20 transition-all"
              style={{ minHeight: '40px', maxHeight: '100px' }} />
            <button onClick={send} disabled={!inputText.trim() || isLoading}
              className="shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-white disabled:opacity-40 transition-all"
              style={{ background: "linear-gradient(135deg,#0271BC,#1E90FF)" }} id="chatbot-send">
              {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default YojnaSaathi;
