import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Server, ShieldAlert } from 'lucide-react';

export function ServerMaintenanceGame({ onWin }: { onWin: () => void }) {
  const [nodes, setNodes] = useState(Array(9).fill(false)); // false = healthy, true = failing
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [gameWon, setGameWon] = useState(false);

  useEffect(() => {
    if (gameOver || gameWon) return;

    const interval = setInterval(() => {
      setNodes(prev => {
        const failingCount = prev.filter(Boolean).length;
        if (failingCount >= 4) {
          setGameOver(true);
          return prev;
        }

        const newNodes = [...prev];
        const healthyIndices = newNodes.map((n, i) => n ? -1 : i).filter(i => i !== -1);
        
        if (healthyIndices.length > 0) {
          const randomIndex = healthyIndices[Math.floor(Math.random() * healthyIndices.length)];
          newNodes[randomIndex] = true; // Set to failing
        }
        return newNodes;
      });
    }, 1000); // New failure every second

    return () => clearInterval(interval);
  }, [gameOver, gameWon]);

  useEffect(() => {
    if (score >= 15) {
      setGameWon(true);
      setTimeout(onWin, 2000);
    }
  }, [score, onWin]);

  const fixNode = (index: number) => {
    if (gameOver || gameWon || !nodes[index]) return;
    
    const newNodes = [...nodes];
    newNodes[index] = false;
    setNodes(newNodes);
    setScore(s => s + 1);
  };

  const reset = () => {
    setNodes(Array(9).fill(false));
    setScore(0);
    setGameOver(false);
    setGameWon(false);
  };

  return (
    <div className="flex flex-col items-center justify-center p-6 bg-stone-900 border-4 border-stone-600 rounded-none w-full max-w-md mx-auto shadow-[8px_8px_0_0_#000]">
      <div className="w-full flex justify-between items-center mb-6">
        <h2 className="text-sm md:text-base font-display text-yellow-400 leading-normal">Mantenimiento</h2>
        <div className="bg-stone-950 px-3 py-1 border-2 border-stone-700 text-emerald-400 font-display text-sm">
          Fijos: {score}/15
        </div>
      </div>
      
      <p className="text-stone-300 font-sans text-sm mb-4 text-center">¡Haz clic en los servidores rojos para reiniciarlos antes de que 4 fallen a la vez!</p>

      <div className="grid grid-cols-3 gap-3 w-full max-w-[300px] mb-6">
        {nodes.map((isFailing, i) => (
          <button
            key={i}
            onClick={() => fixNode(i)}
            disabled={gameOver || gameWon}
            className={`h-24 border-4 flex items-center justify-center transition-all ${
              isFailing
                ? 'bg-red-600 border-red-800 animate-pulse hover:bg-red-500 cursor-pointer shadow-[inset_0_0_20px_rgba(0,0,0,0.5)]'
                : 'bg-stone-700 border-stone-500 opacity-50 cursor-default'
            }`}
          >
            {isFailing ? <ShieldAlert className="w-8 h-8 text-white" /> : <Server className="w-8 h-8 text-stone-500" />}
          </button>
        ))}
      </div>

      {gameOver && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center">
          <div className="text-red-500 font-display text-sm mb-4">SYSTEM CRASH</div>
          <button onClick={reset} className="px-4 py-2 bg-stone-700 border-2 border-stone-500 text-white font-sans font-bold hover:bg-stone-600">
            Reiniciar Clúster
          </button>
        </motion.div>
      )}

      {gameWon && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-emerald-400 font-display text-sm text-center leading-loose">
          ¡Infraestructura<br/>Estabilizada!
        </motion.div>
      )}
    </div>
  );
}
