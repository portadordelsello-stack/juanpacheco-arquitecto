import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Network, Server } from 'lucide-react';

export function LoadBalancerGame({ onWin }: { onWin: () => void }) {
  const [servers, setServers] = useState([0, 0, 0]); // Load percentage 0-100
  const [incomingReq, setIncomingReq] = useState<number | null>(null);
  const [timeLeft, setTimeLeft] = useState(20);
  const [gameOver, setGameOver] = useState(false);
  const [gameWon, setGameWon] = useState(false);

  // Server tick: decrease load over time
  useEffect(() => {
    if (gameOver || gameWon) return;
    const interval = setInterval(() => {
      setServers(prev => prev.map(load => Math.max(0, load - 5)));
    }, 1000);
    return () => clearInterval(interval);
  }, [gameOver, gameWon]);

  // Timer
  useEffect(() => {
    if (gameOver || gameWon) return;
    const interval = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          setGameWon(true);
          setTimeout(onWin, 2000);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [gameOver, gameWon, onWin]);

  // Incoming requests generator
  useEffect(() => {
    if (gameOver || gameWon) return;
    const interval = setInterval(() => {
      if (incomingReq === null) {
        setIncomingReq(Math.floor(Math.random() * 30) + 20); // Request size 20-50
      }
    }, 1500);
    return () => clearInterval(interval);
  }, [incomingReq, gameOver, gameWon]);

  // Check for crash
  useEffect(() => {
    if (servers.some(load => load >= 100)) {
      setGameOver(true);
    }
  }, [servers]);

  const assignRequest = (serverIndex: number) => {
    if (gameOver || gameWon || incomingReq === null) return;
    
    setServers(prev => {
      const newServers = [...prev];
      newServers[serverIndex] += incomingReq;
      return newServers;
    });
    setIncomingReq(null);
  };

  const reset = () => {
    setServers([0, 0, 0]);
    setIncomingReq(null);
    setTimeLeft(20);
    setGameOver(false);
    setGameWon(false);
  };

  return (
    <div className="flex flex-col items-center justify-center p-6 bg-stone-900 border-4 border-stone-600 rounded-none w-full max-w-md mx-auto shadow-[8px_8px_0_0_#000]">
      <div className="w-full flex justify-between items-center mb-6">
        <h2 className="text-sm md:text-base font-display text-yellow-400 leading-normal">Balanceo de Carga</h2>
        <div className="bg-stone-950 px-3 py-1 border-2 border-stone-700 text-sky-400 font-display text-sm">
          T: {timeLeft}s
        </div>
      </div>
      
      <p className="text-stone-300 font-sans text-sm mb-6 text-center">Asigna las peticiones entrantes a los servidores. ¡No dejes que ninguno llegue al 100%!</p>

      {/* Incoming Request */}
      <div className="h-20 mb-6 flex items-center justify-center w-full">
        <AnimatePresence>
          {incomingReq !== null && !gameOver && !gameWon && (
            <motion.div
              initial={{ y: -50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              className="bg-purple-600 border-4 border-purple-800 text-white p-3 font-display text-sm shadow-[4px_4px_0_0_#000] flex items-center"
            >
              <Network className="w-5 h-5 mr-2" />
              REQ: +{incomingReq}%
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Servers */}
      <div className="grid grid-cols-3 gap-4 w-full mb-6">
        {servers.map((load, i) => (
          <button
            key={i}
            onClick={() => assignRequest(i)}
            disabled={incomingReq === null || gameOver || gameWon}
            className={`relative h-32 border-4 flex flex-col items-center justify-end p-2 transition-transform ${
              incomingReq !== null && !gameOver && !gameWon
                ? 'hover:-translate-y-1 hover:shadow-[4px_4px_0_0_#000] cursor-pointer'
                : 'opacity-80 cursor-default'
            } ${load >= 80 ? 'border-red-500 bg-red-900/30' : 'border-stone-500 bg-stone-800'}`}
          >
            {/* Load bar */}
            <div 
              className={`absolute bottom-0 left-0 w-full transition-all duration-300 ${
                load >= 80 ? 'bg-red-500' : load >= 50 ? 'bg-yellow-500' : 'bg-emerald-500'
              }`}
              style={{ height: `${Math.min(100, load)}%`, opacity: 0.5 }}
            />
            <div className="relative z-10 flex flex-col items-center">
              <Server className={`w-8 h-8 mb-2 ${load >= 80 ? 'text-red-400' : 'text-stone-300'}`} />
              <span className="font-display text-xs text-white">{load}%</span>
            </div>
          </button>
        ))}
      </div>

      {gameOver && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center">
          <div className="text-red-500 font-display text-sm mb-4 text-center leading-loose">SERVER OVERLOAD<br/>HTTP 503</div>
          <button onClick={reset} className="px-4 py-2 bg-stone-700 border-2 border-stone-500 text-white font-sans font-bold hover:bg-stone-600">
            Reiniciar Balanceador
          </button>
        </motion.div>
      )}

      {gameWon && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-emerald-400 font-display text-sm text-center leading-loose">
          ¡Tráfico<br/>Sobrevivido!
        </motion.div>
      )}
    </div>
  );
}
