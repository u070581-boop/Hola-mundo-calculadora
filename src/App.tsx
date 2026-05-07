/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Calculator, 
  Divide, 
  Minus, 
  Plus, 
  X, 
  Trash2, 
  Equal, 
  Hash, 
  Settings, 
  Users,
  Brain,
  Code2,
  Palette,
  Megaphone
} from 'lucide-react';

export default function App() {
  const [display, setDisplay] = useState('0');
  const [equation, setEquation] = useState('');
  const [isCalculated, setIsCalculated] = useState(false);

  const handleNumber = (num: string) => {
    if (isCalculated) {
      setDisplay(num);
      setIsCalculated(false);
    } else {
      setDisplay(display === '0' ? num : display + num);
    }
  };

  const handleOperator = (op: string) => {
    setEquation(display + ' ' + op + ' ');
    setDisplay('0');
    setIsCalculated(false);
  };

  const calculate = () => {
    if (!equation) return;
    const fullEquation = equation + display;
    try {
      // Basic calculation logic
      const result = eval(fullEquation.replace('x', '*'));
      setDisplay(String(result));
      setEquation('');
      setIsCalculated(true);
    } catch (e) {
      setDisplay('Error');
      setEquation('');
    }
  };

  const clear = () => {
    setDisplay('0');
    setEquation('');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans selection:bg-blue-500 selection:text-white flex flex-col relative overflow-hidden border-8 border-blue-900/50">
      {/* Background Large Number Decor */}
      <span className="text-[20rem] font-black text-slate-900/50 absolute top-0 right-0 select-none leading-none -z-0 pointer-events-none">01</span>

      {/* Header Section */}
      <header className="w-full max-w-7xl mx-auto pt-10 pb-6 px-12 z-10 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <svg width="60" height="60" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="100" height="100" rx="20" fill="#1e40af" />
            <path d="M30 30L70 70M70 30L30 70" stroke="#60a5fa" strokeWidth="12" strokeLinecap="round" />
            <circle cx="50" cy="50" r="15" fill="#1e3a8a" stroke="#93c5fd" strokeWidth="4" />
          </svg>
          <div>
            <motion.h1 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-6xl font-black tracking-tighter text-blue-500 uppercase leading-none"
            >
              Hola Mundo
            </motion.h1>
            <p className="text-blue-300 font-mono tracking-widest text-xs mt-1">SYSTEM CALC V4.0.2 // READY</p>
          </div>
        </div>

        {/* Team Icons - Styled for theme */}
        <div className="hidden lg:flex items-center gap-6 bg-blue-900/10 border border-blue-900/40 p-4 rounded-3xl backdrop-blur-sm shadow-inner">
          {[
            { icon: <Megaphone />, role: "Líder" },
            { icon: <Brain />, role: "Analista" },
            { icon: <Hash />, role: "Datos" },
            { icon: <Palette />, role: "Diseño" },
            { icon: <Code2 />, role: "Programador" }
          ].map((member, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col items-center gap-2 group"
            >
              <div className="w-14 h-14 bg-blue-900/30 rounded-2xl flex items-center justify-center border-2 border-blue-600/40 group-hover:border-blue-400 transition-colors shadow-[0_0_15px_rgba(37,99,235,0.1)]">
                {React.cloneElement(member.icon as React.ReactElement, { 
                  className: "w-7 h-7 text-blue-400 group-hover:text-blue-300",
                  strokeWidth: 1.5
                })}
              </div>
              <span className="text-[9px] uppercase tracking-widest text-blue-500 font-black">{member.role}</span>
            </motion.div>
          ))}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-7xl mx-auto flex items-center justify-center gap-20 px-12 z-10">
        {/* Left Branding Column */}
        <div className="hidden xl:flex flex-col gap-12 opacity-10">
           <svg width="100" height="100" viewBox="0 0 100 100"><rect width="100" height="100" fill="#3b82f6" rx="10"/></svg>
           <svg width="100" height="100" viewBox="0 0 100 100"><circle cx="50" cy="50" r="50" fill="#2563eb"/></svg>
           <svg width="100" height="100" viewBox="0 0 100 100"><path d="M50 0L100 100H0L50 0Z" fill="#1d4ed8"/></svg>
        </div>

        {/* Calculator Widget */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-slate-900 p-8 rounded-[2.5rem] border-4 border-blue-600 shadow-[0_0_80px_rgba(37,99,235,0.25)] w-full max-w-[420px]"
        >
          {/* Display - Matrix Style */}
          <div className="bg-black mb-8 p-6 rounded-2xl border-2 border-blue-900/50 text-right flex flex-col justify-end h-32 relative overflow-hidden">
            <div className="absolute top-2 left-4 flex gap-1">
              <div className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-pulse" />
              <div className="w-1.5 h-1.5 rounded-full bg-blue-800" />
            </div>
            <AnimatePresence mode="wait">
              <motion.div 
                key={equation}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-blue-900 text-xs font-mono mb-1 truncate"
              >
                {equation || 'STATUS: IDLE'}
              </motion.div>
            </AnimatePresence>
            <motion.div 
              layout
              className="text-blue-400 text-6xl font-mono leading-none tracking-tighter"
            >
              {display}
            </motion.div>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-4 gap-4">
            <CalcButton label="C" onClick={clear} variant="secondary" />
            <CalcButton label="+/-" onClick={() => {}} variant="secondary" />
            <CalcButton label="%" onClick={() => handleOperator('%')} variant="secondary" />
            <CalcButton label="÷" onClick={() => handleOperator('/')} variant="operator" />

            <CalcButton label="7" onClick={() => handleNumber('7')} />
            <CalcButton label="8" onClick={() => handleNumber('8')} />
            <CalcButton label="9" onClick={() => handleNumber('9')} />
            <CalcButton label="×" onClick={() => handleOperator('x')} variant="operator" />

            <CalcButton label="4" onClick={() => handleNumber('4')} />
            <CalcButton label="5" onClick={() => handleNumber('5')} />
            <CalcButton label="6" onClick={() => handleNumber('6')} />
            <CalcButton label="-" onClick={() => handleOperator('-')} variant="operator" />

            <CalcButton label="1" onClick={() => handleNumber('1')} />
            <CalcButton label="2" onClick={() => handleNumber('2')} />
            <CalcButton label="3" onClick={() => handleNumber('3')} />
            <CalcButton label="+" onClick={() => handleOperator('+')} variant="operator" />

            <CalcButton label="0" onClick={() => handleNumber('0')} className="col-span-2" />
            <CalcButton label="." onClick={() => handleNumber('.')} />
            <CalcButton label="=" onClick={calculate} variant="accent" />
          </div>
        </motion.div>

        {/* Right Branding Column */}
        <div className="hidden xl:flex flex-col gap-12 opacity-10 items-end">
           <svg width="100" height="100" viewBox="0 0 100 100"><path d="M0 0H100L50 100L0 0Z" fill="#1d4ed8"/></svg>
           <svg width="100" height="100" viewBox="0 0 100 100"><rect x="20" y="20" width="60" height="60" transform="rotate(45 50 50)" fill="#2563eb"/></svg>
           <svg width="100" height="100" viewBox="0 0 100 100"><circle cx="50" cy="50" r="50" fill="#3b82f6"/></svg>
        </div>
      </main>

      {/* Footer Branding */}
      <footer className="w-full max-w-7xl mx-auto flex justify-between items-end border-t border-blue-900/30 p-10 z-10">
        <div className="flex items-center gap-4">
          <div className="w-3 h-3 bg-blue-500 rounded-full shadow-[0_0_15px_#3b82f6] animate-pulse"></div>
          <span className="font-mono text-[10px] text-blue-800 tracking-tighter uppercase">
            BlueCore v.4.0.2 // Linked 100% // No Conflict Detected
          </span>
        </div>
        <div className="flex flex-col items-end">
          <div className="text-blue-900 font-black text-5xl leading-none italic tracking-tighter">BLUECORE</div>
          <div className="text-blue-600 text-[10px] font-bold uppercase tracking-[0.2em] mt-1">Technologies & Computation</div>
        </div>
      </footer>
    </div>
  );
}

interface CalcButtonProps {
  label: string;
  onClick: () => void;
  variant?: 'number' | 'operator' | 'secondary' | 'accent';
  className?: string;
  icon?: React.ReactNode;
}

function CalcButton({ label, onClick, variant = 'number', className = '', icon }: CalcButtonProps) {
  const baseStyles = "h-16 rounded-xl flex items-center justify-center text-xl font-bold transition-all duration-100 active:translate-y-1 active:border-b-0";
  
  const variants = {
    number: "bg-slate-800 text-white border-b-4 border-slate-950 hover:bg-slate-700",
    operator: "bg-blue-600 text-white text-2xl border-b-4 border-blue-800 hover:bg-blue-500",
    secondary: "bg-blue-900 text-blue-200 border-b-4 border-blue-950 hover:bg-blue-800",
    accent: "bg-blue-400 text-slate-950 text-2xl font-black border-b-4 border-blue-600 hover:bg-blue-300"
  };

  return (
    <button 
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {icon ? icon : label}
    </button>
  );
}
