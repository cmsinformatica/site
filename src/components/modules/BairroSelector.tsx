'use client';

import { useState } from 'react';
import { useAppStore } from '@/store/useStore';
import { MapPin, X, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const bairros = [
  'Lobato',
  'Campinas de Pirajá',
  'Marechal Rondon',
  '13 de Maio',
  '20 de Agosto',
  'Alto do Cabrito',
  'Dique do Lobato'
];

export default function BairroSelector() {
  const [isOpen, setIsOpen] = useState(false);
  const { selectedBairro, setBairro } = useAppStore();

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(true)}
        className="flex items-center gap-2 px-4 py-2 rounded-full bg-brand-green/10 text-brand-green border border-brand-green/20 hover:bg-brand-green/20 transition-all text-sm font-medium"
      >
        <MapPin size={16} />
        {selectedBairro || 'Selecionar Bairro'}
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md bg-white dark:bg-black border border-gray-200 dark:border-gray-800 rounded-2xl shadow-2xl z-[51] overflow-hidden"
            >
              <div className="p-6 border-b border-gray-100 dark:border-gray-900 flex justify-between items-center">
                <h3 className="text-xl font-bold font-poppins">Onde você está?</h3>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-gray-900 rounded-full transition-colors"
                >
                  <X size={20} />
                </button>
              </div>
              <div className="p-4 max-h-[60vh] overflow-y-auto">
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-4 px-2">
                  Selecione seu bairro para ver as ofertas exclusivas do Subúrbio.
                </p>
                <div className="grid gap-2">
                  {bairros.map((bairro) => (
                    <button
                      key={bairro}
                      onClick={() => {
                        setBairro(bairro);
                        setIsOpen(false);
                      }}
                      className={`flex items-center justify-between p-4 rounded-xl transition-all ${
                        selectedBairro === bairro
                          ? 'bg-brand-green text-white shadow-lg shadow-brand-green/20'
                          : 'hover:bg-gray-50 dark:hover:bg-gray-900 border border-transparent hover:border-brand-green/30'
                      }`}
                    >
                      <span className="font-medium">{bairro}</span>
                      {selectedBairro === bairro && <Check size={18} />}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
