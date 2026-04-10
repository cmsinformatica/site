'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { useAppStore } from '@/store/useStore';
import { Rocket, Zap, ShieldCheck } from 'lucide-react';

export default function HeroSection() {
  const { selectedBairro } = useAppStore();

  return (
    <section className="relative min-h-[85vh] flex items-center overflow-hidden pt-10 px-4">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/assets/hero-banner.png"
          alt="Conexão MSTelecom"
          fill
          className="object-cover object-center scale-105"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent dark:from-black dark:via-black/90 dark:to-black/30" />
      </div>

      <div className="container mx-auto relative z-10">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-green/20 border border-brand-green/30 text-brand-green text-xs font-bold uppercase tracking-widest mb-6"
          >
            <Zap size={14} className="fill-brand-green" />
            Fibra Óptica de Ultra Velocidade
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl font-bold font-poppins text-white leading-[1.1] mb-6"
          >
            Internet que conecta o{' '}
            <span className="text-brand-green">
              {selectedBairro || 'Subúrbio'}
            </span>{' '}
            ao mundo!
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl text-gray-300 mb-10 max-w-2xl leading-relaxed"
          >
            Velocidade extrema, estabilidade total e atendimento local. 
            Chega de sofrer com queda de conexão. A MSTelecom entrega a fibra de verdade na sua porta.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-wrap gap-4"
          >
            <button className="px-10 py-4 bg-brand-green text-white font-bold rounded-2xl hover:bg-brand-green/90 transition-all shadow-xl shadow-brand-green/30 text-lg flex items-center gap-2 group">
              Ver Planos
              <Rocket size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </button>
            <button className="px-10 py-4 bg-white/10 backdrop-blur-md text-white font-bold rounded-2xl border border-white/20 hover:bg-white/20 transition-all text-lg">
              Falar com Consultor
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="mt-16 grid grid-cols-2 md:grid-cols-3 gap-8"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-brand-green">
                <Zap size={20} />
              </div>
              <span className="text-sm font-medium text-white/80">100% Fibra Óptica</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-brand-green">
                <ShieldCheck size={20} />
              </div>
              <span className="text-sm font-medium text-white/80">Link Dedicado</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Animated Glow Component */}
      <div className="absolute -right-20 -bottom-20 w-96 h-96 bg-brand-green/20 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute left-1/2 -top-20 -translate-x-1/2 w-full h-40 bg-brand-red/10 blur-[100px] rounded-full pointer-events-none" />
    </section>
  );
}
