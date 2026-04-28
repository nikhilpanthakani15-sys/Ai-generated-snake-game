import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, SkipForward, SkipBack, Music2, Volume2 } from 'lucide-react';
import { TRACKS } from '../constants';

interface MusicPlayerProps {
  onPlayStateChange: (isPlaying: boolean) => void;
  gameScore: number;
}

const MusicPlayer: React.FC<MusicPlayerProps> = ({ onPlayStateChange, gameScore }) => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  
  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    onPlayStateChange(isPlaying);
    if (!audioRef.current) return;
    
    if (isPlaying) {
      audioRef.current.play().catch(() => setIsPlaying(false));
    } else {
      audioRef.current.pause();
    }
  }, [isPlaying, onPlayStateChange]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateProgress = () => {
      setProgress((audio.currentTime / audio.duration) * 100);
    };

    const handleEnded = () => {
      nextTrack();
    };

    audio.addEventListener('timeupdate', updateProgress);
    audio.addEventListener('ended', handleEnded);
    return () => {
      audio.removeEventListener('timeupdate', updateProgress);
      audio.removeEventListener('ended', handleEnded);
    };
  }, [currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);
  
  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setProgress(0);
    if (isPlaying) {
      setTimeout(() => audioRef.current?.play(), 100);
    }
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setProgress(0);
    if (isPlaying) {
      setTimeout(() => audioRef.current?.play(), 100);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="w-full h-full flex items-center justify-between px-2 gap-8">
      <audio ref={audioRef} src={currentTrack.url} />

      {/* Controls */}
      <div className="flex items-center gap-4">
        <button 
          onClick={prevTrack}
          className="w-10 h-10 border border-border-dim flex items-center justify-center hover:bg-border-dim transition-colors"
        >
          <SkipBack size={16} />
        </button>
        
        <button
          onClick={togglePlay}
          className="w-12 h-12 bg-neon-primary text-black flex items-center justify-center shadow-[0_0_15px_#00ff9d]"
        >
          {isPlaying ? <Pause fill="black" size={20} /> : <Play fill="black" size={20} className="translate-x-0.5" />}
        </button>

        <button 
          onClick={nextTrack}
          className="w-10 h-10 border border-border-dim flex items-center justify-center hover:bg-border-dim transition-colors"
        >
          <SkipForward size={16} />
        </button>
      </div>

      {/* Title & Progress Area */}
      <div className="flex-1 min-w-0">
        <div className="flex justify-between text-[10px] uppercase mb-1 font-mono tracking-widest leading-none">
          <AnimatePresence mode="wait">
            <motion.span 
              key={currentTrack.id}
              initial={{ opacity: 0, x: -5 }} animate={{ opacity: 0.8, x: 0 }}
              className="text-neon-secondary truncate pr-4"
            >
              NOW PLAYING: {currentTrack.title} // {currentTrack.artist}
            </motion.span>
          </AnimatePresence>
          <span className="text-white opacity-40">
            {formatTime(audioRef.current?.currentTime || 0)} / {formatTime(audioRef.current?.duration || 0)}
          </span>
        </div>
        
        <div className="h-[2px] bg-border-dim w-full relative">
          <motion.div 
            className="h-full bg-neon-primary relative" 
            animate={{ width: `${progress}%` }}
          >
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-4 bg-neon-primary shadow-[0_0_10px_#00ff9d]" />
          </motion.div>
        </div>
      </div>

      {/* Volume Mock */}
      <div className="w-32 hidden md:flex items-center gap-3">
        <span className="text-[10px] text-neon-secondary font-mono">VOL</span>
        <div className="flex-1 h-[2px] bg-border-dim relative overflow-hidden">
          <div className="absolute inset-0 bg-neon-secondary w-2/3" />
        </div>
      </div>
    </div>
  );
};

export default MusicPlayer;
