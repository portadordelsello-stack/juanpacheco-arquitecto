/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import FlowDiagram from './components/FlowDiagram';
import { CommandCenter } from './components/CommandCenter';
import { motion } from 'motion/react';
import { Terminal } from 'lucide-react';

export default function App() {
  const [isCommandCenterOpen, setIsCommandCenterOpen] = useState(false);

  return (
    <div className="min-h-screen bg-minecraft-stone text-slate-100 flex flex-col font-sans overflow-hidden">
      <header className="p-6 md:p-12 z-30 relative text-center flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center"
        >
          <h1 className="text-xl md:text-3xl lg:text-4xl font-display tracking-tight text-yellow-400 drop-shadow-[4px_4px_0_rgba(0,0,0,0.8)] leading-normal text-center">
            Arquitectura de Infraestructura
          </h1>
          <p className="mt-6 text-stone-200 text-lg md:text-xl max-w-3xl font-sans drop-shadow-[2px_2px_0_rgba(0,0,0,0.8)] bg-black/60 inline-block p-4 border-4 border-stone-800 shadow-[8px_8px_0_0_rgba(0,0,0,0.5)] leading-relaxed text-center">
            // Ejecución técnica estricta operando como Arquitecto de Infraestructura y Desarrollador.
          </p>
        </motion.div>

        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          onClick={() => setIsCommandCenterOpen(true)}
          className="mt-8 px-6 py-4 bg-emerald-700 border-4 border-emerald-500 hover:bg-emerald-600 text-white font-display text-xs md:text-sm shadow-[8px_8px_0_0_#000] hover:-translate-y-1 hover:shadow-[12px_12px_0_0_#000] transition-all flex items-center gap-3 active:translate-y-1 active:shadow-[4px_4px_0_0_#000]"
        >
          <Terminal className="w-6 h-6" />
          ACCEDER AL CENTRO DE COMANDO
        </motion.button>
      </header>

      <main className="flex-grow flex items-center justify-center p-4 relative z-0">
        <FlowDiagram />
      </main>

      {/* Grid overlay for subtle block texture */}
      <div 
        className="absolute inset-0 opacity-20 -z-10 pointer-events-none" 
        style={{ 
          backgroundImage: `linear-gradient(#000 2px, transparent 2px), linear-gradient(90deg, #000 2px, transparent 2px)`,
          backgroundSize: `64px 64px`
        }} 
      />

      <CommandCenter 
        isOpen={isCommandCenterOpen} 
        onClose={() => setIsCommandCenterOpen(false)} 
      />
    </div>
  );
}
