'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, X, Smartphone } from 'lucide-react';

export default function PWAInstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [show, setShow] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (localStorage.getItem('pwa-dismissed')) { setDismissed(true); return; }
    const h = (e) => { e.preventDefault(); setDeferredPrompt(e); if (!dismissed) setTimeout(() => setShow(true), 5000); };
    window.addEventListener('beforeinstallprompt', h);
    return () => window.removeEventListener('beforeinstallprompt', h);
  }, [dismissed]);

  useEffect(() => {
    if (typeof window !== 'undefined' && 'serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js').catch(() => {});
  }, []);

  const install = async () => { if (!deferredPrompt) return; deferredPrompt.prompt(); await deferredPrompt.userChoice; setShow(false); setDeferredPrompt(null); };
  const dismiss = () => { setShow(false); setDismissed(true); localStorage.setItem('pwa-dismissed', '1'); };

  return (
    <AnimatePresence>
      {show && (
        <motion.div initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 60 }}
          className="fixed bottom-20 left-4 right-4 sm:left-auto sm:right-5 sm:w-80 z-40">
          <div className="bg-white rounded-2xl p-4 shadow-xl border flex items-start gap-3" style={{ borderColor: "rgba(0,0,0,0.08)" }}>
            <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 text-white" style={{ background: "linear-gradient(135deg,#0271BC,#1E90FF)" }}>
              <Smartphone className="w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-bold text-sm text-gray-900">Install Yojna Saathi</p>
              <p className="text-xs text-gray-500 mt-0.5">Faster access & offline support</p>
              <div className="flex gap-2 mt-2.5">
                <button onClick={install} className="btn-primary !py-1.5 !px-4 !text-xs"><Download className="w-3.5 h-3.5" />Install</button>
                <button onClick={dismiss} className="text-xs text-gray-500 hover:text-gray-700 font-medium">Later</button>
              </div>
            </div>
            <button onClick={dismiss} className="p-1 hover:bg-gray-100 rounded-full shrink-0"><X className="w-3.5 h-3.5 text-gray-400" /></button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
