import { motion } from 'motion/react';
import React from 'react';
import { LucideIcon } from 'lucide-react';

interface NodeCardProps {
  title: string;
  description: string;
  Icon: LucideIcon;
  colorClass: string;
  delay: number;
  isActive?: boolean;
}

export function NodeCard({ title, description, Icon, colorClass, delay, isActive = false }: NodeCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.6, delay, type: 'spring' }}
      className={`relative p-5 border-4 group ${
        isActive 
          ? 'border-emerald-500 bg-stone-800 shadow-[8px_8px_0_0_#064e3b]' 
          : 'border-stone-500 bg-stone-700 shadow-[8px_8px_0_0_#1c1917]'
      }`}
    >
      {/* Inner highlight simulating 3D block top/left edge */}
      <div className="absolute inset-0 border-t-4 border-l-4 border-white/20 pointer-events-none" />
      <div className="absolute inset-0 border-b-4 border-r-4 border-black/40 pointer-events-none" />
      
      <div className="flex flex-col items-start gap-4 z-10 relative">
        <div className={`p-3 bg-stone-900 border-2 border-stone-600 text-white shadow-[4px_4px_0_0_#000] group-hover:-translate-y-1 transition-transform duration-200`}>
          <Icon className="w-8 h-8" />
        </div>
        <div>
          <h3 className="font-display text-emerald-400 text-[10px] md:text-xs uppercase mb-3 leading-loose drop-shadow-[2px_2px_0_#000]">
            {title}
          </h3>
          <p className="text-stone-100 text-lg md:text-xl font-sans leading-tight drop-shadow-[2px_2px_0_#000]">
            {description}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
