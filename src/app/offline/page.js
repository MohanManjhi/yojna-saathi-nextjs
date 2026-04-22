import { WifiOff, RefreshCw } from 'lucide-react';

export const metadata = {
  title: 'Offline — Yojna Saathi',
};

export default function OfflinePage() {
  return (
    <div className="min-h-screen mesh-bg flex items-center justify-center p-4">
      <div className="text-center max-w-md">
        <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center mx-auto mb-6">
          <WifiOff className="w-10 h-10 text-gray-500" />
        </div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">You&apos;re Offline</h1>
        <p className="text-gray-600 mb-6">
          It looks like you&apos;ve lost your internet connection. Some features may be unavailable until you reconnect.
        </p>
        <button 
          onClick={() => window.location.reload()}
          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#0271BC] to-[#1E90FF] text-white px-6 py-3 font-medium hover:shadow-lg transition-all"
        >
          <RefreshCw className="w-4 h-4" />
          Try Again
        </button>
        <p className="text-sm text-gray-400 mt-4">
          Yojna Saathi works best with an internet connection.
        </p>
      </div>
    </div>
  );
}
