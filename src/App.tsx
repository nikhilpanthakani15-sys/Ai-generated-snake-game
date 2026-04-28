/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { TRACKS } from './constants';

export default function App() {
  const [score, setScore] = useState(0);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);

  return (
    <div className="fixed inset-0 w-full h-full bg-bg-deep text-neon-primary font-mono flex flex-col p-4 overflow-hidden border-4 border-border-dim">
      {/* Header */}
      <header className="flex justify-between items-center border-b border-border-dim pb-4 mb-4">
        <div className="flex items-center gap-4">
          <motion.div 
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-3 h-3 bg-neon-primary rounded-full shadow-[0_0_10px_#00ff9d]" 
          />
          <h1 className="text-2xl font-bold tracking-tighter uppercase italic">
            NEON SYNC // ENGINE_V1
          </h1>
        </div>
        <div className="flex gap-8 text-[10px] uppercase tracking-widest text-neon-secondary">
          <div className="flex items-center gap-2">STATUS: <span className="text-white">LINKED</span></div>
          <div className="flex items-center gap-2">LATENCY: <span className="text-white">12MS</span></div>
          <div className="flex items-center gap-2">BITRATE: <span className="text-white">1411 KBPS</span></div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 flex gap-4 overflow-hidden mb-4">
        
        {/* Left Peripheral: Audio Index & Analysis */}
        <aside className="w-64 flex flex-col gap-4">
          <div className="high-density-panel p-4 flex flex-col flex-1">
            <h2 className="text-[11px] uppercase tracking-widest text-neon-secondary mb-4">AI Audio Library</h2>
            <div className="space-y-3 overflow-y-auto pr-2 custom-scrollbar">
              {TRACKS.map((track, idx) => (
                <div 
                  key={track.id}
                  className={`group cursor-pointer border-l-2 pl-3 py-1 bg-white/5 transition-all ${idx === 0 ? 'border-neon-primary' : 'border-transparent hover:border-neon-secondary'}`}
                >
                  <p className="text-white text-sm truncate">{track.title}</p>
                  <p className="text-[9px] opacity-40 uppercase tracking-tighter">
                    {track.artist} // {(track.duration / 60).toFixed(2)}m
                  </p>
                </div>
              ))}
            </div>
          </div>
          
          <div className="high-density-panel p-4 h-32">
            <h2 className="text-[11px] uppercase tracking-widest text-neon-secondary mb-2">Waveform Analysis</h2>
            <div className="flex items-end gap-[1px] h-12">
              {Array.from({ length: 24 }).map((_, i) => (
                <motion.div
                  key={i}
                  animate={{ height: isMusicPlaying ? [`${Math.random() * 80 + 20}%`, `${Math.random() * 80 + 20}%`] : '20%' }}
                  className="flex-1 bg-neon-primary/40"
                />
              ))}
            </div>
          </div>
        </aside>

        {/* Tactical Center: Game Frame */}
        <section className="flex-1 flex flex-col relative high-density-panel overflow-hidden">
          <div className="absolute inset-0 opacity-[0.05] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#00ff9d 0.5px, transparent 0.5px)', backgroundSize: '20px 20px' }} />
          <div className="flex-1 flex items-center justify-center p-8">
            <SnakeGame 
              onScoreUpdate={setScore} 
              isMusicPlaying={isMusicPlaying} 
            />
          </div>
          <div className="p-2 px-4 border-t border-border-dim flex justify-between items-center text-[9px] text-white/30 lowercase font-mono">
             <span>core_render: 60fps</span>
             <span>x_axis: {(score * 0.1).toFixed(3)} // y_axis: {(score * 0.05).toFixed(3)}</span>
          </div>
        </section>

        {/* Right Peripheral: Data & Rankings */}
        <aside className="w-48 flex flex-col gap-4">
          <div className="high-density-panel p-6 text-center">
            <h2 className="text-[11px] uppercase tracking-widest text-neon-secondary mb-1">SCORE</h2>
            <p className="text-5xl font-black text-white italic tracking-tighter">
              {score.toLocaleString()}
            </p>
          </div>
          
          <div className="high-density-panel p-4 text-center">
            <h2 className="text-[11px] uppercase tracking-widest text-neon-secondary mb-1">COMBO</h2>
            <p className="text-3xl font-bold text-neon-accent">
              x{Math.floor(score / 50) + 1}
            </p>
          </div>

          <div className="flex-1 high-density-panel p-4 overflow-hidden">
            <h2 className="text-[11px] uppercase tracking-widest text-neon-secondary mb-4">Leaderboard</h2>
            <div className="space-y-3 text-[11px] font-mono">
              {[
                { rank: '01', user: 'SYST_M', pts: '4,900' },
                { rank: '02', user: 'K_NULL', pts: '3,210' },
                { rank: '03', user: 'PLAYER_1', pts: score.toLocaleString(), active: true }
              ].map((item, i) => (
                <div key={i} className={`flex justify-between ${item.active ? 'text-neon-primary font-bold' : 'text-white/40'}`}>
                  <span>{item.rank}</span>
                  <span className="truncate flex-1 px-2">{item.user}</span>
                  <span>{item.pts}</span>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </main>

      {/* Persistent Audio Nexus (Footer) */}
      <footer className="h-20 border-t border-border-dim flex items-center gap-6">
        <MusicPlayer 
          onPlayStateChange={setIsMusicPlaying} 
          gameScore={score} 
        />
      </footer>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 3px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #1a1a1f; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #00ff9d; }
      `}</style>
    </div>
  );
}
