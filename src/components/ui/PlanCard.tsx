'use client';

import { Check, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

interface PlanCardProps {
  megas: number;
  price: string;
  popular?: boolean;
}

export default function PlanCard({ megas, price, popular }: PlanCardProps) {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      className={`relative flex flex-col p-8 rounded-3xl transition-all border ${
        popular
          ? 'bg-brand-green/5 border-brand-green shadow-xl shadow-brand-green/10 lg:scale-110 z-10'
          : 'bg-white dark:bg-zinc-900 border-gray-100 dark:border-zinc-800 hover:border-brand-green/50'
      }`}
    >
      {popular && (
        <span className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-brand-green text-white text-xs font-bold rounded-full uppercase tracking-widest">
          Mais Vendido
        </span>
      )}

      <div className="mb-8">
        <h3 className="text-2xl font-bold font-poppins mb-2">MS Fibra</h3>
        <div className="flex items-baseline gap-1">
          <span className="text-5xl font-black font-poppins text-brand-green">
            {megas}
          </span>
          <span className="text-xl font-bold uppercase text-gray-400">Megas</span>
        </div>
      </div>

      <div className="flex flex-col gap-4 mb-10 flex-grow">
        {[
          '100% Fibra Óptica',
          'Instalação Grátis',
          'Wi-Fi 5G Incluso',
          'App de Streaming',
          'Suporte Local 24/7'
        ].map((feat) => (
          <div key={feat} className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400">
            <div className="w-5 h-5 rounded-full bg-brand-green/10 flex items-center justify-center text-brand-green">
              <Check size={12} strokeWidth={3} />
            </div>
            {feat}
          </div>
        ))}
      </div>

      <div className="mt-auto">
        <div className="mb-6">
          <span className="text-sm text-gray-400">Por apenas</span>
          <div className="flex items-baseline gap-1">
            <span className="text-sm font-bold">R$</span>
            <span className="text-4xl font-black">{price}</span>
            <span className="text-sm text-gray-400">/mês</span>
          </div>
        </div>

        <button
          className={`w-full py-4 rounded-2xl font-bold transition-all flex items-center justify-center gap-2 group ${
            popular
              ? 'bg-brand-green text-white hover:bg-brand-green/90 shadow-lg shadow-brand-green/20'
              : 'bg-gray-100 dark:bg-zinc-800 hover:bg-brand-green hover:text-white dark:text-white'
          }`}
        >
          Assinar Agora
          <Zap size={18} className="group-hover:fill-current" />
        </button>
      </div>
    </motion.div>
  );
}
