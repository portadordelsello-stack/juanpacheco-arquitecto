import React from 'react';
import { motion } from 'motion/react';
import { NodeCard } from './NodeCard';
import { CentralArchitect } from './CentralArchitect';
import { 
  BookOpen, 
  Cloud, 
  Terminal, 
  Webhook, 
  BrainCircuit, 
  Blocks 
} from 'lucide-react';

export default function FlowDiagram() {
  return (
    <div className="w-full max-w-7xl mx-auto relative min-h-[800px] flex items-center justify-center">
      
      {/* SVG Connections Layer */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none z-10" style={{ filter: 'drop-shadow(4px 4px 0px rgba(0,0,0,0.5))' }}>
        <defs>
          <linearGradient id="flowGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#10b981" stopOpacity="0.8" />
          </linearGradient>
        </defs>
        
        {/* Connection paths (simplified representation for layout) */}
        {/* Top Left to Center */}
        <motion.path 
          d="M 250 200 L 250 400 L 550 400" 
          fill="none" 
          stroke="url(#flowGrad)" 
          strokeWidth="4" 
          strokeDasharray="12,12"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2, delay: 0.5 }}
          className="hidden lg:block opacity-70"
        />
        <motion.rect width="12" height="12" x="-6" y="-6" fill="#38bdf8" className="hidden lg:block">
          <animateMotion dur="3s" repeatCount="indefinite" path="M 250 200 L 250 400 L 550 400" />
        </motion.rect>

        {/* Top Right to Center */}
        <motion.path 
          d="M 1030 200 L 1030 400 L 730 400" 
          fill="none" 
          stroke="url(#flowGrad)" 
          strokeWidth="4" 
          strokeDasharray="12,12"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2, delay: 0.7 }}
          className="hidden lg:block opacity-70"
        />
        <motion.rect width="12" height="12" x="-6" y="-6" fill="#38bdf8" className="hidden lg:block">
          <animateMotion dur="2.5s" repeatCount="indefinite" path="M 1030 200 L 1030 400 L 730 400" />
        </motion.rect>

        {/* Bottom Left to Center */}
        <motion.path 
          d="M 250 600 L 250 400 L 550 400" 
          fill="none" 
          stroke="url(#flowGrad)" 
          strokeWidth="4" 
          strokeDasharray="12,12"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2, delay: 0.9 }}
          className="hidden lg:block opacity-70"
        />
        <motion.rect width="12" height="12" x="-6" y="-6" fill="#10b981" className="hidden lg:block">
          <animateMotion dur="3.5s" repeatCount="indefinite" path="M 250 600 L 250 400 L 550 400" />
        </motion.rect>

        {/* Bottom Right to Center */}
        <motion.path 
          d="M 1030 600 L 1030 400 L 730 400" 
          fill="none" 
          stroke="url(#flowGrad)" 
          strokeWidth="4" 
          strokeDasharray="12,12"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2, delay: 1.1 }}
          className="hidden lg:block opacity-70"
        />
        <motion.rect width="12" height="12" x="-6" y="-6" fill="#10b981" className="hidden lg:block">
          <animateMotion dur="2s" repeatCount="indefinite" path="M 1030 600 L 1030 400 L 730 400" />
        </motion.rect>
        
        {/* Left Center to Center */}
        <motion.path 
          d="M 150 400 L 520 400" 
          fill="none" 
          stroke="url(#flowGrad)" 
          strokeWidth="4" 
          strokeDasharray="12,12"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2, delay: 1.3 }}
          className="hidden lg:block opacity-70"
        />
        <motion.rect width="12" height="12" x="-6" y="-6" fill="#a855f7" className="hidden lg:block">
          <animateMotion dur="1.5s" repeatCount="indefinite" path="M 150 400 L 520 400" />
        </motion.rect>

        {/* Right Center to Center */}
        <motion.path 
          d="M 1130 400 L 760 400" 
          fill="none" 
          stroke="url(#flowGrad)" 
          strokeWidth="4" 
          strokeDasharray="12,12"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2, delay: 1.5 }}
          className="hidden lg:block opacity-70"
        />
        <motion.rect width="12" height="12" x="-6" y="-6" fill="#eab308" className="hidden lg:block">
          <animateMotion dur="1.8s" repeatCount="indefinite" path="M 1130 400 L 760 400" />
        </motion.rect>

        {/* Code Injection Blocks (Scratch-like) */}
        <g className="hidden lg:block">
          <animateMotion dur="4s" repeatCount="indefinite" path="M 730 400 L 1030 400 L 1030 600" />
          <path d="M-12,-8 h20 v4 h4 v12 h-24 v-16 z" fill="#f59e0b" stroke="#000" strokeWidth="2" />
        </g>
        
        <g className="hidden lg:block">
          <animateMotion dur="3.5s" repeatCount="indefinite" path="M 760 400 L 1130 400" delay="1s" />
          <path d="M-12,-8 h20 v4 h4 v12 h-24 v-16 z" fill="#3b82f6" stroke="#000" strokeWidth="2" />
        </g>

        <g className="hidden lg:block">
          <animateMotion dur="4s" repeatCount="indefinite" path="M 550 400 L 250 400 L 250 600" delay="2s" />
          <path d="M-12,-8 h20 v4 h4 v12 h-24 v-16 z" fill="#10b981" stroke="#000" strokeWidth="2" />
        </g>

      </svg>

      {/* Grid Layout for Nodes */}
      <div className="w-full h-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12 relative z-20 place-items-center p-4">
        
        {/* Top Left */}
        <div className="lg:col-start-1 lg:row-start-1 w-full max-w-sm">
          <NodeCard
            title="MasterStudy LMS"
            description="Arquitectura WordPress dedicada. Gestión de contenido educativo en sincronía con plataformas."
            Icon={BookOpen}
            colorClass="from-blue-600 to-cyan-600"
            delay={0.2}
          />
        </div>

        {/* Top Right */}
        <div className="lg:col-start-3 lg:row-start-1 w-full max-w-sm">
          <NodeCard
            title="Google Cloud Gaming"
            description="Servidores privados de Minecraft. Infraestructura escalable de baja latencia."
            Icon={Cloud}
            colorClass="from-emerald-600 to-teal-600"
            delay={0.4}
          />
        </div>

        {/* Middle Left */}
        <div className="lg:col-start-1 lg:row-start-2 w-full max-w-sm lg:-ml-12">
          <NodeCard
            title="Gemini 1.5 Flash"
            description="Protocolos IA configurados para respuestas deterministas, anulando alucinaciones."
            Icon={BrainCircuit}
            colorClass="from-purple-600 to-fuchsia-600"
            delay={0.6}
            isActive={true}
          />
        </div>

        {/* Center - The Architect */}
        <div className="lg:col-start-2 lg:row-start-2 flex justify-center w-full my-8 lg:my-0">
          <CentralArchitect />
        </div>

        {/* Middle Right */}
        <div className="lg:col-start-3 lg:row-start-2 w-full max-w-sm lg:mr-12">
          <NodeCard
            title="Inyección en Tiempo Real"
            description="Ejecución de código visual (tipo Scratch) sobre infraestructuras remotas."
            Icon={Blocks}
            colorClass="from-yellow-600 to-orange-600"
            delay={0.8}
            isActive={true}
          />
        </div>

        {/* Bottom Left */}
        <div className="lg:col-start-1 lg:row-start-3 w-full max-w-sm">
          <NodeCard
            title="Infraestructura Propia"
            description="Administración rigurosa de servidores Linux Ubuntu y paneles cPanel."
            Icon={Terminal}
            colorClass="from-slate-600 to-slate-400"
            delay={1.0}
          />
        </div>

        {/* Bottom Right */}
        <div className="lg:col-start-3 lg:row-start-3 w-full max-w-sm">
          <NodeCard
            title="Entornos & Automatización"
            description="Despliegue de automatizaciones y ejecución remota mediante Node y React."
            Icon={Webhook}
            colorClass="from-sky-600 to-blue-600"
            delay={1.2}
          />
        </div>

      </div>
    </div>
  );
}
