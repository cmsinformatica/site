'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useAppStore } from '@/store/useStore';
import { Sun, Moon } from 'lucide-react';
import BairroSelector from './BairroSelector';
import { motion } from 'framer-motion';

export default function Header() {
  const { theme, toggleTheme } = useAppStore();

  return (
    <header className="sticky top-0 z-40 w-full bg-white/80 dark:bg-black/80 backdrop-blur-md border-b border-gray-100 dark:border-gray-900">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="relative w-12 h-12">
            <Image
              src="/assets/logo.svg"
              alt="MSTelecom Logo"
              fill
              className="object-contain group-hover:scale-110 transition-transform"
            />
          </div>
          <div className="hidden sm:block">
            <span className="font-poppins font-bold text-xl tracking-tight leading-none block dark:text-white">
              MSTelecom
            </span>
            <span className="text-[10px] text-brand-green font-bold tracking-[0.2em] uppercase">
              Todos Conectados
            </span>
          </div>
        </Link>

        <div className="flex items-center gap-4">
          <BairroSelector />
          
          <button
            onClick={toggleTheme}
            className="p-2.5 rounded-full bg-gray-100 dark:bg-gray-900 text-gray-600 dark:text-gray-400 hover:text-brand-green dark:hover:text-brand-green transition-all"
            aria-label="Toggle Theme"
          >
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>

          <Link
            href="#"
            className="hidden md:flex items-center px-6 py-2.5 bg-brand-green text-white font-bold rounded-full hover:bg-brand-green/90 transition-all shadow-lg shadow-brand-green/20 text-sm"
          >
            Central do Assinante
          </Link>
        </div>
      </div>
    </header>
  );
}
