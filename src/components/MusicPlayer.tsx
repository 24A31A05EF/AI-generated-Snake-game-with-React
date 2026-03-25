import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, SkipBack, SkipForward, Radio, Disc } from 'lucide-react';
import { Track } from '../types';

const DUMMY_TRACKS: Track[] = [
  {
    id: '1',
    title: 'NEON_DREAMS_v1',
    artist: 'CYBER_SYNTH_01',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    cover: 'https://picsum.photos/seed/neon/400/400',
  },
  {
    id: '2',
    title: 'MIDNIGHT_DRIVE_v2',
    artist: 'RETRO_WAVE_02',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    cover: 'https://picsum.photos/seed/drive/400/400',
  },
  {
    id: '3',
    title: 'ELECTRIC_PULSE_v3',
    artist: 'FUTURE_BASS_03',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    cover: 'https://picsum.photos/seed/pulse/400/400',
  },
];

export const MusicPlayer: React.FC = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentTrack = DUMMY_TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(() => setIsPlaying(false));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p || 0);
    }
  };

  const handleTrackEnd = () => {
    skipForward();
  };

  const skipForward = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % DUMMY_TRACKS.length);
    setIsPlaying(true);
  };

  const skipBack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + DUMMY_TRACKS.length) % DUMMY_TRACKS.length);
    setIsPlaying(true);
  };

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="w-full max-w-md bg-black border-4 border-fuchsia-500 p-6 relative overflow-hidden noise-bg shadow-[0_0_20px_#ff00ff,inset_0_0_20px_#ff00ff]">
      <div className="scanline" />
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleTrackEnd}
      />
      
      <div className="flex items-center gap-6 z-10 relative">
        <div className="relative group">
          <motion.div
            key={currentTrack.id}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-24 h-24 border-4 border-cyan-500 shadow-[4px_4px_0_#ff00ff] overflow-hidden"
          >
            <img 
              src={currentTrack.cover} 
              alt={currentTrack.title} 
              className="w-full h-full object-cover grayscale contrast-150"
              referrerPolicy="no-referrer"
            />
          </motion.div>
          {isPlaying && (
            <div className="absolute -bottom-2 -right-2 bg-cyan-500 p-1 border-2 border-white shadow-[2px_2px_0_#ff00ff]">
              <Disc className="w-4 h-4 text-black animate-spin" />
            </div>
          )}
        </div>

        <div className="flex-1 min-w-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentTrack.id}
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -20, opacity: 0 }}
            >
              <h3 className="text-lg font-pixel text-white truncate mb-1">
                {currentTrack.title}
              </h3>
              <p className="text-cyan-400 font-mono-retro text-xl tracking-widest truncate">
                {currentTrack.artist}
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="mt-4 flex items-center gap-6">
            <button 
              onClick={skipBack}
              className="text-fuchsia-500 hover:text-white transition-all active:translate-y-1"
            >
              <SkipBack className="w-8 h-8 fill-current" />
            </button>
            <button 
              onClick={togglePlay}
              className="w-14 h-14 flex items-center justify-center bg-white text-black border-b-4 border-r-4 border-cyan-500 active:border-0 active:translate-x-1 active:translate-y-1 transition-all"
            >
              {isPlaying ? <Pause className="w-8 h-8 fill-current" /> : <Play className="w-8 h-8 fill-current ml-1" />}
            </button>
            <button 
              onClick={skipForward}
              className="text-fuchsia-500 hover:text-white transition-all active:translate-y-1"
            >
              <SkipForward className="w-8 h-8 fill-current" />
            </button>
          </div>
        </div>
      </div>

      <div className="mt-6 z-10 relative">
        <div className="h-4 w-full bg-cyan-900 border-2 border-cyan-500 overflow-hidden">
          <motion.div 
            className="h-full bg-fuchsia-500 shadow-[0_0_10px_#ff00ff]"
            animate={{ width: `${progress}%` }}
            transition={{ type: 'spring', bounce: 0, duration: 0.2 }}
          />
        </div>
        <div className="flex justify-between mt-2">
          <div className="flex items-center gap-2 font-mono-retro text-lg text-cyan-500 tracking-widest">
            <Radio className="w-4 h-4" />
            <span>BROADCAST_ACTIVE</span>
          </div>
          <div className="font-mono-retro text-lg text-fuchsia-500 tracking-widest">
            SECTOR_{currentTrackIndex + 1}
          </div>
        </div>
      </div>
    </div>
  );
};
