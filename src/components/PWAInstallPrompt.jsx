'use client';

import { useState, useEffect } from 'react';
import { Download, X, Smartphone } from 'lucide-react';

const GRAD = 'linear-gradient(135deg, #0271BC, #1E90FF)';

export default function PWAInstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (localStorage.getItem('pwa-d')) return;
    const h = (e) => { e.preventDefault(); setDeferredPrompt(e); setTimeout(() => setShow(true), 5000); };
    window.addEventListener('beforeinstallprompt', h);
    return () => window.removeEventListener('beforeinstallprompt', h);
  }, []);

  useEffect(() => {
    if (typeof window !== 'undefined' && 'serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js').catch(() => {});
  }, []);

  const install = async () => { if (!deferredPrompt) return; deferredPrompt.prompt(); await deferredPrompt.userChoice; setShow(false); };
  const dismiss = () => { setShow(false); localStorage.setItem('pwa-d', '1'); };

  if (!show) return null;

  return (
    <div style={{ position: 'fixed', bottom: 80, left: 16, right: 16, zIndex: 45, display: 'flex', justifyContent: 'flex-end' }}>
      <div style={{ width: '100%', maxWidth: 320, background: '#fff', borderRadius: 16, padding: 14, boxShadow: '0 12px 40px rgba(0,0,0,0.15)', border: '1px solid rgba(0,0,0,0.06)', display: 'flex', alignItems: 'flex-start', gap: 12 }}>
        <div style={{ width: 40, height: 40, borderRadius: 10, background: GRAD, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <Smartphone style={{ width: 18, height: 18, color: '#fff' }} />
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 14, fontWeight: 700, color: '#111' }}>Install Yojna Saathi</div>
          <div style={{ fontSize: 12, color: '#6b7280', marginTop: 2 }}>Faster access & offline support</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 10 }}>
            <button onClick={install} style={{ display: 'inline-flex', alignItems: 'center', gap: 5, background: GRAD, color: '#fff', border: 'none', borderRadius: 999, padding: '7px 16px', fontSize: 12, fontWeight: 600, cursor: 'pointer' }}>
              <Download style={{ width: 13, height: 13 }} />Install
            </button>
            <button onClick={dismiss} style={{ background: 'none', border: 'none', fontSize: 12, color: '#6b7280', cursor: 'pointer', fontWeight: 500 }}>Later</button>
          </div>
        </div>
        <button onClick={dismiss} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4, flexShrink: 0 }}>
          <X style={{ width: 14, height: 14, color: '#9ca3af' }} />
        </button>
      </div>
    </div>
  );
}
