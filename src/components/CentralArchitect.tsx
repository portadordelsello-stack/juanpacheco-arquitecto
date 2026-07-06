import { motion } from 'motion/react';
import { ShieldCheck, Cpu, Network } from 'lucide-react';

export function CentralArchitect() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1, type: 'spring', bounce: 0.4 }}
      className="relative flex flex-col items-center justify-center p-8 z-20"
    >
      {/* Outer rotating squares */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        className="absolute inset-0 border-[4px] border-dashed border-emerald-500/50 w-[240px] h-[240px] m-auto shadow-[0_0_15px_rgba(16,185,129,0.2)]"
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
        className="absolute inset-0 border-[4px] border-dashed border-cyan-500/50 w-[200px] h-[200px] m-auto shadow-[0_0_15px_rgba(6,182,212,0.2)]"
      />
      
      {/* Core Block */}
      <div className="relative w-40 h-40 bg-stone-800 border-4 border-stone-500 flex items-center justify-center shadow-[12px_12px_0_0_rgba(0,0,0,0.6)]">
        {/* 3D bevels */}
        <div className="absolute inset-0 border-t-4 border-l-4 border-white/20 pointer-events-none" />
        <div className="absolute inset-0 border-b-4 border-r-4 border-black/50 pointer-events-none" />
        <div className="absolute inset-2 border-2 border-emerald-500/30 bg-emerald-900/40" />

        <div className="relative z-10 flex flex-col items-center">
          <motion.div
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          >
            <ShieldCheck className="w-12 h-12 text-emerald-400 mb-2 drop-shadow-[2px_2px_0_#000]" />
          </motion.div>
          <span className="text-[10px] font-display text-yellow-400 drop-shadow-[2px_2px_0_#000] tracking-widest text-center leading-tight">JUAN<br/>PACHECO</span>
          <span className="text-xl font-sans text-stone-200 drop-shadow-[2px_2px_0_#000] mt-1 font-bold">Arquitecto</span>
        </div>

        {/* Orbiting mini icons (squared) */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
          className="absolute w-full h-full"
        >
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-stone-800 p-2 border-2 border-cyan-500 shadow-[4px_4px_0_0_#000]">
            <Cpu className="w-5 h-5 text-cyan-400" />
          </div>
          <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-stone-800 p-2 border-2 border-purple-500 shadow-[4px_4px_0_0_#000]">
            <Network className="w-5 h-5 text-purple-400" />
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
