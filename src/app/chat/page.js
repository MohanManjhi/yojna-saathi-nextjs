'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import YojnaSaathi from '@/components/YojnaSaathi';
import { ArrowLeft, Sparkles } from 'lucide-react';

export default function ChatPage() {
  const router = useRouter();
  const [isFullPage, setIsFullPage] = useState(true);

  return (
    <div className="min-h-screen mesh-bg">
      {/* Header */}
      <div className="glass border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <button
              onClick={() => router.push('/')}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              aria-label="Go back to home"
              id="chat-back-btn"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#0271BC] to-[#00BFFF] flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold gradient-text">YojnaSaathi Chat</h1>
                <p className="text-sm text-gray-500">Your multilingual government scheme assistant</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Chatbot */}
      <div className="h-[calc(100vh-80px)]">
        <YojnaSaathi 
          isFullPage={isFullPage} 
          onToggleFullPage={() => setIsFullPage(!isFullPage)}
        />
      </div>
    </div>
  );
}
