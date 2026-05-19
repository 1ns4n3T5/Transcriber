/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Youtube, FileText, AlertCircle, Loader2, Play } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [url, setUrl] = useState('https://youtu.be/QYUl8Ve7uQo?si=4c2NuqLGMujvydCu');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [transcript, setTranscript] = useState('');

  const fetchTranscript = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!url.trim()) return;

    setLoading(true);
    setError('');
    setTranscript('');

    try {
      const response = await fetch('/api/transcribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: url.trim() })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to fetch transcript');
      }

      setTranscript(data.transcript);
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-[#e0d8d0] flex flex-col items-center py-12 px-4 sm:px-6 lg:px-8 font-sans overflow-hidden relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-20%,rgba(255,78,0,0.05),transparent)] pointer-events-none"></div>
      <div className="max-w-3xl w-full space-y-8 relative z-10">
        <div className="text-center">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="flex justify-center"
          >
            <div className="bg-gradient-to-br from-[#ff4e00] to-[#ff8c00] p-3 rounded-full flex items-center justify-center border border-[#ff4e00]/50 shadow-[0_0_15px_rgba(255,78,0,0.5)]">
              <Youtube className="w-10 h-10 text-white" />
            </div>
          </motion.div>
          <motion.h2 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="mt-6 text-3xl font-extrabold text-white/90 tracking-tight uppercase"
          >
            YouTube Transcript
          </motion.h2>
          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="mt-2 text-[10px] uppercase tracking-[0.2em] text-white/40"
          >
            Paste any YouTube URL to extract its subtitle track.
          </motion.p>
        </div>

        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="bg-[#080808] p-6 md:p-8 rounded-2xl shadow-2xl shadow-orange-950/20 border border-white/10"
        >
          <form onSubmit={fetchTranscript} className="mt-2 flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Play className="h-4 w-4 text-white/40" />
              </div>
              <input
                type="text"
                name="url"
                id="url"
                className="block w-full pl-11 pr-3 py-3 border border-white/10 rounded-full focus:ring-2 focus:ring-[#ff4e00] focus:border-[#ff4e00] bg-white/5 align-middle text-white placeholder-white/30 transition-colors font-mono text-sm"
                placeholder="https://youtube.com/watch?v=..."
                value={url}
                onChange={(e) => setUrl(e.target.value)}
              />
            </div>
            <button
              type="submit"
              disabled={loading || !url.trim()}
              className="inline-flex justify-center items-center py-3 px-6 border border-transparent rounded-full shadow-[0_0_10px_rgba(255,78,0,0.3)] text-[11px] uppercase tracking-wider font-bold text-white bg-[#ff4e00] hover:bg-[#ff5500] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#ff4e00] focus:ring-offset-[#080808] disabled:opacity-50 disabled:cursor-not-allowed transition-all active:scale-[0.98]"
            >
              {loading ? (
                <Loader2 className="animate-spin -ml-1 mr-2 h-4 w-4" />
              ) : (
                <FileText className="-ml-1 mr-2 h-4 w-4" />
              )}
              {loading ? 'Extracting...' : 'Extract'}
            </button>
          </form>

          <AnimatePresence mode="wait">
            {error && (
              <motion.div
                initial={{ opacity: 0, height: 0, mt: 0 }}
                animate={{ opacity: 1, height: 'auto', mt: 16 }}
                exit={{ opacity: 0, height: 0, mt: 0 }}
                className="overflow-hidden"
              >
                <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 flex items-start backdrop-blur-sm">
                  <div className="flex-shrink-0">
                    <AlertCircle className="h-5 w-5 text-red-500 mt-0.5" />
                  </div>
                  <div className="ml-3">
                    <h3 className="text-[10px] font-bold tracking-widest uppercase text-red-400">Extraction Failed</h3>
                    <div className="mt-1 text-sm font-light text-red-200">
                      <p>{error}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {transcript && (
              <motion.div
                initial={{ opacity: 0, height: 0, mt: 0 }}
                animate={{ opacity: 1, height: 'auto', mt: 24 }}
                exit={{ opacity: 0, height: 0, mt: 0 }}
                className="overflow-hidden"
              >
                <div className="border border-white/10 rounded-2xl bg-white/5 overflow-hidden flex flex-col max-h-[500px]">
                  <div className="bg-black/40 px-6 py-4 border-b border-white/10 flex justify-between items-center z-10 backdrop-blur-md">
                    <span className="text-[10px] uppercase font-bold tracking-widest text-[#ff4e00] flex items-center">
                      <FileText className="w-4 h-4 mr-2" />
                      Transcript Result
                    </span>
                    <button 
                      onClick={() => navigator.clipboard.writeText(transcript)}
                      className="text-[10px] font-bold uppercase tracking-wider text-black bg-white hover:bg-gray-200 hover:scale-105 rounded-full px-4 py-1.5 transition-all"
                    >
                      Copy to clipboard
                    </button>
                  </div>
                  <div className="p-6 overflow-y-auto w-full custom-scrollbar relative mx-1">
                    <div className="absolute left-6 top-6 bottom-6 w-[2px] bg-gradient-to-b from-[#ff4e00] to-transparent rounded-full opacity-30"></div>
                    <p className="text-white/90 text-sm md:text-base leading-relaxed font-light whitespace-pre-wrap pl-6 relative z-10">
                      {transcript}
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}
