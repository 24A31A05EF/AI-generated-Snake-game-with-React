import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';
import { motion } from 'motion/react';
import { ShieldAlert, Database, Network } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-fuchsia-500/50 overflow-hidden relative noise-bg">
      <div className="crt-overlay" />
      <div className="scanline" />

      <main className="relative z-10 container mx-auto px-4 py-8 min-h-screen flex flex-col items-center justify-center gap-16">
        <header className="text-center space-y-4 relative">
          <div className="absolute -top-12 left-1/2 -translate-x-1/2 flex items-center gap-4 text-fuchsia-500 font-mono-retro text-xl tracking-[0.5em] opacity-40">
            <ShieldAlert className="w-6 h-6" />
            <span>RESTRICTED_ACCESS</span>
            <ShieldAlert className="w-6 h-6" />
          </div>
          
          <motion.h1 
            initial={{ scale: 1.1, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-5xl md:text-7xl font-pixel tracking-tighter text-cyan-400 glitch-text drop-shadow-[4px_4px_0_#ff00ff]"
          >
            NEON SNAKE
          </motion.h1>
          
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="flex items-center justify-center gap-4 text-fuchsia-500 font-mono-retro text-2xl tracking-[0.2em]"
          >
            <Database className="w-5 h-5" />
            <span>CORE_SYNC_ESTABLISHED</span>
            <Network className="w-5 h-5" />
          </motion.div>
        </header>

        <div className="flex flex-col lg:flex-row items-center justify-center gap-16 w-full">
          <motion.div
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="order-2 lg:order-1"
          >
            <MusicPlayer />
          </motion.div>

          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="order-1 lg:order-2"
          >
            <SnakeGame />
          </motion.div>

          <motion.div
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="hidden xl:flex flex-col gap-6 order-3 w-72"
          >
            <div className="p-6 bg-black border-4 border-cyan-500 shadow-[4px_4px_0_#ff00ff]">
              <h4 className="font-pixel text-[10px] text-cyan-400 mb-4 border-b-2 border-cyan-900 pb-2">LOG_PROTOCOL</h4>
              <ul className="font-mono-retro text-xl space-y-3 text-white/80 leading-tight">
                <li>&gt; HARVEST_ENERGY_CELLS</li>
                <li>&gt; AVOID_COLLISION_ERROR</li>
                <li>&gt; VELOCITY_SCALING_ON</li>
                <li>&gt; AUDIO_SYNC_ACTIVE</li>
              </ul>
            </div>
            
            <div className="p-6 bg-black border-4 border-fuchsia-500 shadow-[4px_4px_0_#00ffff]">
              <h4 className="font-pixel text-[10px] text-fuchsia-400 mb-4 border-b-2 border-fuchsia-900 pb-2">HARDWARE_STATUS</h4>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono-retro text-lg text-white/60">CPU_LOAD</span>
                  <div className="w-24 h-2 bg-fuchsia-900">
                    <div className="w-3/4 h-full bg-fuchsia-500 animate-pulse" />
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-mono-retro text-lg text-white/60">MEM_SYNC</span>
                  <div className="w-24 h-2 bg-cyan-900">
                    <div className="w-1/2 h-full bg-cyan-500 animate-pulse" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <footer className="mt-auto w-full border-t-4 border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 font-mono-retro text-xl text-white/40 tracking-[0.3em]">
          <div className="flex items-center gap-4">
            <span className="text-cyan-500 animate-pulse">●</span>
            <span>SYSTEM_STABLE</span>
          </div>
          <div className="glitch-text">ENCRYPTED_TRANSMISSION_IN_PROGRESS</div>
          <div className="flex items-center gap-4">
            <span>NODE_ID: 0x7F2A</span>
            <span className="text-fuchsia-500 animate-pulse">●</span>
          </div>
        </footer>
      </main>
    </div>
  );
}
