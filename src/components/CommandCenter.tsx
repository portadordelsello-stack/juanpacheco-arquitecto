import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Terminal, Gamepad2, X, ShieldCheck, Network, Blocks } from 'lucide-react';
import { LoadBalancerGame } from './games/LoadBalancerGame';
import { CodeInjectionGame } from './games/CodeInjectionGame';
import { ServerMaintenanceGame } from './games/ServerMaintenanceGame';

type GameType = 'menu' | 'load' | 'code' | 'server';

export function CommandCenter({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [activeGame, setActiveGame] = useState<GameType>('menu');
  const [completedGames, setCompletedGames] = useState<Record<string, boolean>>({
    load: false,
    code: false,
    server: false,
  });

  const handleWin = (game: 'load' | 'code' | 'server') => {
    setCompletedGames(prev => ({ ...prev, [game]: true }));
    setTimeout(() => setActiveGame('menu'), 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
        >
          <motion.div
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
            className="bg-stone-800 border-4 border-stone-500 w-full max-w-2xl shadow-[16px_16px_0_0_#000] flex flex-col max-h-[90vh]"
          >
            {/* Header */}
            <div className="bg-stone-900 border-b-4 border-stone-600 p-4 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <Terminal className="w-6 h-6 text-emerald-400" />
                <h2 className="font-display text-sm md:text-base text-stone-200">Terminal de Arquitecto</h2>
              </div>
              <button 
                onClick={onClose}
                className="p-1 bg-red-600 border-2 border-red-800 hover:bg-red-500 text-white transition-colors shadow-[2px_2px_0_0_#000]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content */}
            <div className="p-6 overflow-y-auto flex-grow flex flex-col items-center justify-center min-h-[400px]">
              
              {activeGame === 'menu' && (
                <div className="w-full flex flex-col items-center">
                  <Gamepad2 className="w-12 h-12 text-yellow-400 mb-4 drop-shadow-[2px_2px_0_#000]" />
                  <p className="font-sans text-stone-300 text-center mb-8 max-w-md">
                    Selecciona un módulo de simulación para comprender las responsabilidades de la arquitectura.
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full">
                    {/* Game 1: Load Balancer */}
                    <button
                      onClick={() => setActiveGame('load')}
                      className={`flex flex-col items-center p-4 border-4 transition-transform hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#000] ${
                        completedGames.load ? 'bg-emerald-900/40 border-emerald-500' : 'bg-stone-700 border-stone-500'
                      }`}
                    >
                      <Network className={`w-8 h-8 mb-3 ${completedGames.load ? 'text-emerald-400' : 'text-sky-400'}`} />
                      <span className="font-display text-[10px] text-center leading-loose text-white mb-2">Balanceo de<br/>Carga</span>
                      {completedGames.load && <span className="text-xs font-bold text-emerald-400 mt-auto">COMPLETADO</span>}
                    </button>

                    {/* Game 2: Code Injection */}
                    <button
                      onClick={() => setActiveGame('code')}
                      className={`flex flex-col items-center p-4 border-4 transition-transform hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#000] ${
                        completedGames.code ? 'bg-emerald-900/40 border-emerald-500' : 'bg-stone-700 border-stone-500'
                      }`}
                    >
                      <Blocks className={`w-8 h-8 mb-3 ${completedGames.code ? 'text-emerald-400' : 'text-yellow-400'}`} />
                      <span className="font-display text-[10px] text-center leading-loose text-white mb-2">Inyección de<br/>Código</span>
                      {completedGames.code && <span className="text-xs font-bold text-emerald-400 mt-auto">COMPLETADO</span>}
                    </button>

                    {/* Game 3: Server Maintenance */}
                    <button
                      onClick={() => setActiveGame('server')}
                      className={`flex flex-col items-center p-4 border-4 transition-transform hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#000] ${
                        completedGames.server ? 'bg-emerald-900/40 border-emerald-500' : 'bg-stone-700 border-stone-500'
                      }`}
                    >
                      <ShieldCheck className={`w-8 h-8 mb-3 ${completedGames.server ? 'text-emerald-400' : 'text-red-400'}`} />
                      <span className="font-display text-[10px] text-center leading-loose text-white mb-2">Mantenimiento<br/>de Nodos</span>
                      {completedGames.server && <span className="text-xs font-bold text-emerald-400 mt-auto">COMPLETADO</span>}
                    </button>
                  </div>
                </div>
              )}

              {activeGame === 'load' && <LoadBalancerGame onWin={() => handleWin('load')} />}
              {activeGame === 'code' && <CodeInjectionGame onWin={() => handleWin('code')} />}
              {activeGame === 'server' && <ServerMaintenanceGame onWin={() => handleWin('server')} />}

            </div>

            {/* Footer */}
            {activeGame !== 'menu' && (
              <div className="bg-stone-900 border-t-4 border-stone-600 p-3 flex justify-start">
                <button 
                  onClick={() => setActiveGame('menu')}
                  className="px-4 py-2 bg-stone-700 border-2 border-stone-500 hover:bg-stone-600 text-white font-sans font-bold text-sm shadow-[2px_2px_0_0_#000]"
                >
                  ← Volver al Menú
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
