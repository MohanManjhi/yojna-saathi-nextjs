'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  MessageCircle, X, Mic, MicOff, Volume2, VolumeX, Send, 
  Maximize2, Minimize2, Bot, User, Loader2, Globe
} from 'lucide-react';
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
  const [showLanguageSelector, setShowLanguageSelector] = useState(false);
  const [recentQuestions, setRecentQuestions] = useState([]);

  const messagesEndRef = useRef(null);
  const recognitionRef = useRef(null);
  const synthRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => { scrollToBottom(); }, [messages]);

  const detectLanguage = useCallback((text) => {
    if (!text) return 'en';
    for (const [lang, pattern] of Object.entries(languagePatterns)) {
      if (pattern.test(text)) return lang;
    }
    return 'en';
  }, []);

  useEffect(() => {
    const cached = localStorage.getItem('yojnaSaathi_recentQuestions');
    if (cached) {
      try { setRecentQuestions(JSON.parse(cached)); } catch (e) {}
    }
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.lang = 'hi-IN';

      recognitionRef.current.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setInputText(transcript);
        setDetectedLanguage(detectLanguage(transcript));
        setIsListening(false);
      };
      recognitionRef.current.onerror = () => setIsListening(false);
      recognitionRef.current.onend = () => setIsListening(false);
    }
    if ('speechSynthesis' in window) {
      synthRef.current = window.speechSynthesis;
    }
    return () => { if (recognitionRef.current) recognitionRef.current.stop(); };
  }, [detectLanguage]);

  const speakText = useCallback((text, lang = detectedLanguage) => {
    if (isMuted || !synthRef.current) return;
    synthRef.current.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    const langMap = {
      'hi': 'hi-IN', 'ta': 'ta-IN', 'te': 'te-IN', 'bn': 'bn-IN',
      'gu': 'gu-IN', 'pa': 'pa-IN', 'kn': 'kn-IN', 'ml': 'ml-IN',
      'or': 'or-IN', 'mr': 'mr-IN', 'en': 'en-IN'
    };
    utterance.lang = langMap[lang] || 'en-IN';
    utterance.rate = 0.9;
    utterance.pitch = 1.1;
    utterance.volume = 0.9;
    utterance.text = text
      .replace(/https?:\/\/[^\s]+/g, '')
      .replace(/[.,!?;:]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    synthRef.current.speak(utterance);
  }, [isMuted, detectedLanguage]);

  const initializeChatbot = useCallback(() => {
    if (isInitialized) return;
    const currentLang = selectedLanguage || detectedLanguage;
    const greeting = greetings[currentLang] || greetings.en;
    setMessages([{ id: Date.now(), type: 'bot', text: greeting, timestamp: new Date() }]);
    setIsInitialized(true);
    setTimeout(() => speakText(greeting, currentLang), 200);
  }, [selectedLanguage, detectedLanguage, isInitialized, speakText]);

  const openChatbot = () => {
    setIsOpen(true);
    if (!isInitialized) initializeChatbot();
  };

  const closeChatbot = () => {
    setIsOpen(false);
    setIsInitialized(false);
    setMessages([]);
    if (recognitionRef.current) recognitionRef.current.stop();
    if (synthRef.current) synthRef.current.cancel();
  };

  const toggleListening = () => {
    if (!recognitionRef.current) return;
    if (isListening) { recognitionRef.current.stop(); setIsListening(false); }
    else { recognitionRef.current.start(); setIsListening(true); }
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
    if (!isMuted && synthRef.current) synthRef.current.cancel();
  };

  const handleSchemeQuery = (userMessage, lang) => {
    const message = userMessage.toLowerCase();
    for (const scheme of sampleSchemes) {
      if (message.includes(scheme.title.toLowerCase()) || 
          message.includes(scheme.titleHindi.toLowerCase()) || 
          message.includes(scheme.category.toLowerCase())) {
        return JSON.stringify(formatSchemeResponse(scheme, lang), null, 2);
      }
    }
    return null;
  };

  const handleSendMessage = async () => {
    if (!inputText.trim() || isLoading) return;

    const userMessage = { id: Date.now(), type: 'user', text: inputText, timestamp: new Date() };
    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsLoading(true);

    setRecentQuestions(prev => {
      const newQ = [inputText, ...prev.filter(q => q !== inputText)].slice(0, 5);
      localStorage.setItem('yojnaSaathi_recentQuestions', JSON.stringify(newQ));
      return newQ;
    });

    const detectedLang = detectLanguage(inputText);
    setDetectedLanguage(detectedLang);

    try {
      const schemeResponse = handleSchemeQuery(inputText, detectedLang);
      let response;

      if (schemeResponse) {
        response = schemeResponse;
      } else {
        // Call our secure server-side API route
        const res = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message: inputText, language: detectedLang }),
        });
        const data = await res.json();
        response = data.response;
      }

      setMessages(prev => [...prev, { id: Date.now() + 1, type: 'bot', text: response, timestamp: new Date() }]);

      const followUp = followUpQuestions[detectedLang] || followUpQuestions.en;
      setTimeout(() => {
        setMessages(prev => [...prev, { id: Date.now() + 2, type: 'bot', text: followUp, timestamp: new Date() }]);
        speakText(response, detectedLang);
      }, 300);
    } catch (error) {
      setMessages(prev => [...prev, {
        id: Date.now() + 1, type: 'bot',
        text: detectedLang === 'hi' ? 'क्षमा करें, कुछ त्रुटि हुई है। कृपया पुनः प्रयास करें।' : 'Sorry, there was an error. Please try again.',
        timestamp: new Date()
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  // Floating button (popup mode)
  if (!isOpen && !isFullPage) {
    return (
      <motion.div initial={{ scale: 0, rotate: -180 }} animate={{ scale: 1, rotate: 0 }} className="fixed bottom-6 right-6 z-50">
        <motion.button
          whileHover={{ scale: 1.1, rotate: 5 }}
          whileTap={{ scale: 0.9 }}
          onClick={openChatbot}
          className="relative bg-gradient-to-r from-[#0271BC] to-[#00BFFF] text-white p-4 rounded-full shadow-2xl hover:shadow-3xl transition-all duration-300 group"
          aria-label="Open YojnaSaathi Chatbot"
          id="chatbot-toggle"
        >
          <MessageCircle className="w-6 h-6" />
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute inset-0 bg-gradient-to-r from-[#0271BC] to-[#00BFFF] rounded-full opacity-30"
          />
          <div className="absolute -top-2 -right-2 bg-emerald-500 text-white text-xs px-2 py-0.5 rounded-full pulse-dot font-medium">
            Live
          </div>
        </motion.button>
      </motion.div>
    );
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 20 }}
        className={`${
          isFullPage 
            ? 'fixed inset-0 z-50 mesh-bg' 
            : 'fixed bottom-6 right-6 w-[400px] h-[620px] bg-white rounded-3xl shadow-2xl border border-gray-200/50 z-50 overflow-hidden'
        } flex flex-col`}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-[#0271BC] via-[#1E90FF] to-[#00BFFF] text-white p-4 rounded-t-3xl flex items-center justify-between relative overflow-hidden">
          <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(255,255,255,0.3), transparent 50%), radial-gradient(circle at 80% 50%, rgba(255,255,255,0.2), transparent 50%)' }} />
          <div className="relative flex items-center gap-3">
            <motion.div animate={{ rotate: [0, 10, -10, 0] }} transition={{ duration: 2, repeat: Infinity }}>
              <Bot className="w-6 h-6" />
            </motion.div>
            <div>
              <h3 className="font-bold text-lg">YojnaSaathi</h3>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-emerald-400 rounded-full pulse-dot" />
                <p className="text-sm opacity-90">{languageNames[selectedLanguage || detectedLanguage]} • {isMuted ? 'Muted' : 'Audio On'}</p>
              </div>
            </div>
          </div>
          <div className="relative flex items-center gap-1">
            <button onClick={() => setShowLanguageSelector(!showLanguageSelector)} className="p-2 hover:bg-white/20 rounded-full transition-colors" aria-label="Select Language">
              <Globe className="w-5 h-5" />
            </button>
            <button onClick={toggleMute} className="p-2 hover:bg-white/20 rounded-full transition-colors" aria-label={isMuted ? 'Unmute' : 'Mute'}>
              {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
            </button>
            {onToggleFullPage && (
              <button onClick={onToggleFullPage} className="p-2 hover:bg-white/20 rounded-full transition-colors">
                {isFullPage ? <Minimize2 className="w-5 h-5" /> : <Maximize2 className="w-5 h-5" />}
              </button>
            )}
            <button onClick={closeChatbot} className="p-2 hover:bg-white/20 rounded-full transition-colors" aria-label="Close">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Language Selector */}
        {showLanguageSelector && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="bg-white border-b p-3">
            <p className="text-sm text-gray-600 mb-2">Select Language:</p>
            <div className="grid grid-cols-3 gap-2">
              {Object.entries(languageNames).map(([code, name]) => (
                <button
                  key={code}
                  onClick={() => { setSelectedLanguage(code); setShowLanguageSelector(false); }}
                  className={`p-2 text-xs rounded-lg transition-colors ${
                    (selectedLanguage || detectedLanguage) === code
                      ? 'bg-gradient-to-r from-[#0271BC] to-[#1E90FF] text-white'
                      : 'bg-gray-100 hover:bg-gray-200'
                  }`}
                >
                  {name}
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {/* Recent Questions */}
        {recentQuestions.length > 0 && messages.length <= 1 && (
          <div className="p-4 border-b bg-gradient-to-r from-blue-50/50 to-indigo-50/50">
            <p className="text-sm text-gray-600 mb-2">
              {(selectedLanguage || detectedLanguage) === 'hi' ? 'हाल के प्रश्न:' : 'Recent Questions:'}
            </p>
            <div className="flex flex-wrap gap-2">
              {recentQuestions.slice(0, 3).map((question, index) => (
                <button key={index} onClick={() => setInputText(question)}
                  className="px-3 py-1 bg-white border border-gray-200 rounded-full text-xs hover:bg-blue-50 hover:border-blue-300 transition-colors">
                  {question.length > 30 ? question.substring(0, 30) + '...' : question}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((message) => (
            <motion.div key={message.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] p-3.5 rounded-2xl ${
                message.type === 'user'
                  ? 'bg-gradient-to-r from-[#0271BC] to-[#1E90FF] text-white'
                  : 'bg-gray-100 text-gray-900'
              }`}>
                <div className="flex items-start gap-2">
                  {message.type === 'bot' && <Bot className="w-4 h-4 mt-1 flex-shrink-0 text-[#0271BC]" />}
                  {message.type === 'user' && <User className="w-4 h-4 mt-1 flex-shrink-0" />}
                  <div className="text-sm leading-relaxed whitespace-pre-wrap">
                    {message.text.split(' ').map((word, index) => {
                      if (word.match(/^https?:\/\/|^www\./)) {
                        return (
                          <a key={index} href={word.startsWith('http') ? word : `https://${word}`}
                            target="_blank" rel="noopener noreferrer"
                            className="text-blue-300 hover:text-blue-100 underline">{word} </a>
                        );
                      }
                      return word + ' ';
                    })}
                  </div>
                </div>
                <div className={`text-xs mt-2 opacity-60 ${message.type === 'user' ? 'text-right' : 'text-left'}`}>
                  {message.timestamp.toLocaleTimeString()}
                </div>
              </div>
            </motion.div>
          ))}
          {isLoading && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
              <div className="bg-gray-100 p-3.5 rounded-2xl flex items-center gap-2">
                <Bot className="w-4 h-4 text-[#0271BC]" />
                <Loader2 className="w-4 h-4 animate-spin text-[#0271BC]" />
                <span className="text-sm text-gray-600">
                  {detectedLanguage === 'hi' ? 'प्रतिक्रिया आ रही है...' : 'Getting response...'}
                </span>
              </div>
            </motion.div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-4 border-t bg-gradient-to-r from-gray-50 to-blue-50/30">
          <div className="flex items-end gap-3">
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={toggleListening}
              className={`p-3 rounded-full transition-all duration-300 ${
                isListening 
                  ? 'bg-gradient-to-r from-red-500 to-pink-500 text-white shadow-lg pulse-dot' 
                  : 'bg-gray-200 text-gray-600 hover:bg-gray-300 shadow-md'
              }`} aria-label={isListening ? 'Stop listening' : 'Start voice input'}>
              {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
            </motion.button>
            <div className="flex-1">
              <textarea value={inputText} onChange={(e) => setInputText(e.target.value)} onKeyDown={handleKeyPress}
                placeholder={(selectedLanguage || detectedLanguage) === 'hi' ? 'अपना संदेश लिखें या माइक पर क्लिक करें...' : 'Type your message or click mic...'}
                className="w-full p-3.5 border-2 border-gray-200 rounded-2xl resize-none focus:outline-none focus:ring-2 focus:ring-[#0271BC]/30 focus:border-[#0271BC] text-sm bg-white shadow-sm transition-all"
                rows={1} style={{ minHeight: '48px', maxHeight: '120px' }}
              />
            </div>
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={handleSendMessage}
              disabled={!inputText.trim() || isLoading}
              className="p-3 bg-gradient-to-r from-[#0271BC] to-[#00BFFF] text-white rounded-full hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 shadow-md"
              aria-label="Send message" id="chatbot-send">
              {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
            </motion.button>
          </div>
          <div className="mt-2.5 text-xs text-gray-500 text-center flex items-center justify-center gap-2">
            <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full pulse-dot" />
            <span>
              {(selectedLanguage || detectedLanguage) === 'hi'
                ? `भाषा: ${languageNames[selectedLanguage || detectedLanguage]} • Enter दबाकर भेजें`
                : `Language: ${languageNames[selectedLanguage || detectedLanguage]} • Press Enter to send`}
            </span>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default YojnaSaathi;
