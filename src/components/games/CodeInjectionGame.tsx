import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Server, Activity, ArrowRight, CheckCircle2, XCircle } from 'lucide-react';

export function CodeInjectionGame({ onWin }: { onWin: () => void }) {
  const [sequence, setSequence] = useState<number[]>([]);
  const [failed, setFailed] = useState(false);
  
  const blocks = [
    { id: 1, name: '1. Provisionar Ubuntu' },
    { id: 2, name: '2. Configurar cPanel' },
    { id: 3, name: '3. Desplegar React/Node' },
    { id: 4, name: '4. Conectar Gemini 1.5' },
  ];

  const handleBlockClick = (id: number) => {
    if (failed || sequence.length >= 4) return;
    
    const newSequence = [...sequence, id];
    
    // Check if the clicked block is the next correct one (1, 2, 3, 4)
    if (id !== newSequence.length) {
      setFailed(true);
      return;
    }
    
    setSequence(newSequence);
    if (newSequence.length === 4) {
      setTimeout(onWin, 1500);
    }
  };

  const reset = () => {
    setSequence([]);
    setFailed(false);
  };

  return (
    <div className="flex flex-col items-center justify-center p-6 bg-stone-900 border-4 border-stone-600 rounded-none w-full max-w-md mx-auto shadow-[8px_8px_0_0_#000]">
      <h2 className="text-xl font-display text-yellow-400 mb-2 text-center leading-normal">Inyección de Código</h2>
      <p className="text-stone-300 font-sans mb-6 text-center">Conecta los bloques en el orden correcto para desplegar la arquitectura.</p>

      <div className="flex gap-2 mb-6 h-12">
        {[1, 2, 3, 4].map((step, i) => (
          <div key={i} className="flex items-center">
            <div className={`w-10 h-10 border-2 ${sequence[i] ? 'bg-emerald-500 border-emerald-300' : 'bg-stone-800 border-stone-500'} flex items-center justify-center shadow-inner`}>
              {sequence[i] && <CheckCircle2 className="w-6 h-6 text-white" />}
            </div>
            {i < 3 && <ArrowRight className="w-4 h-4 text-stone-500 mx-1" />}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-3 w-full">
        {blocks.map((block) => {
          const isSelected = sequence.includes(block.id);
          return (
            <button
              key={block.id}
              onClick={() => handleBlockClick(block.id)}
              disabled={isSelected || failed}
              className={`p-3 border-4 text-left font-sans text-lg font-bold transition-transform ${
                isSelected
                  ? 'bg-stone-700 border-stone-500 text-stone-400 opacity-50 cursor-not-allowed'
                  : failed
                  ? 'bg-red-900 border-red-700 text-red-300'
                  : 'bg-emerald-700 border-emerald-500 text-white hover:-translate-y-1 hover:shadow-[4px_4px_0_0_#000]'
              }`}
            >
              {block.name}
            </button>
          );
        })}
      </div>

      {failed && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-6 flex flex-col items-center">
          <div className="flex items-center text-red-500 font-display text-sm mb-4">
            <XCircle className="w-5 h-5 mr-2" />
            ¡Error de Sintaxis!
          </div>
          <button onClick={reset} className="px-4 py-2 bg-stone-700 border-2 border-stone-500 text-white font-sans font-bold hover:bg-stone-600">
            Reiniciar Pipeline
          </button>
        </motion.div>
      )}

      {sequence.length === 4 && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-6 text-emerald-400 font-display text-sm">
          ¡Despliegue Exitoso!
        </motion.div>
      )}
    </div>
  );
}
