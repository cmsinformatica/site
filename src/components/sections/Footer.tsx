'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Phone, Mail, MapPin, Globe, Share2 } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white dark:bg-black border-t border-gray-100 dark:border-gray-900 pt-20 pb-10 px-4">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="flex flex-col gap-6">
            <Link href="/" className="flex items-center gap-2">
              <div className="relative w-12 h-12">
                <Image
                  src="/assets/logo.svg"
                  alt="MSTelecom Logo"
                  fill
                  className="object-contain"
                />
              </div>
              <div>
                <span className="font-poppins font-bold text-xl tracking-tight leading-none block dark:text-white">
                  MSTelecom
                </span>
                <span className="text-[10px] text-brand-green font-bold tracking-[0.2em] uppercase">
                  Todos Conectados
                </span>
              </div>
            </Link>
            <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
              O melhor provedor de internet do Subúrbio de Salvador. 
              Tecnologia de ponta com o calor humano de quem está sempre ao seu lado.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 rounded-full bg-gray-100 dark:bg-zinc-900 text-gray-400 hover:text-brand-green transition-colors">
                <Globe size={20} />
              </a>
              <a href="#" className="p-2 rounded-full bg-gray-100 dark:bg-zinc-900 text-gray-400 hover:text-brand-green transition-colors">
                <Share2 size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold font-poppins mb-6 dark:text-white">Nossos Planos</h4>
            <ul className="flex flex-col gap-4 text-sm text-gray-500 dark:text-gray-400">
              <li><Link href="#planos" className="hover:text-brand-green transition-colors">MS Fibra 70 MB</Link></li>
              <li><Link href="#planos" className="hover:text-brand-green transition-colors">MS Fibra 140 MB</Link></li>
              <li><Link href="#planos" className="hover:text-brand-green transition-colors">MS Fibra 250 MB</Link></li>
              <li><Link href="#planos" className="hover:text-brand-green transition-colors">MS Fibra 350 MB</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold font-poppins mb-6 dark:text-white">Institucional</h4>
            <ul className="flex flex-col gap-4 text-sm text-gray-500 dark:text-gray-400">
              <li><Link href="#" className="hover:text-brand-green transition-colors">Sobre Nós</Link></li>
              <li><Link href="#" className="hover:text-brand-green transition-colors">Trabalhe Conosco</Link></li>
              <li><Link href="#" className="hover:text-brand-green transition-colors">Política de Privacidade</Link></li>
              <li><Link href="#" className="hover:text-brand-green transition-colors">Contratos</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold font-poppins mb-6 dark:text-white">Atendimento</h4>
            <ul className="flex flex-col gap-5 text-sm text-gray-500 dark:text-gray-400">
              <li className="flex items-center gap-3">
                <div className="text-brand-green"><Phone size={18} /></div>
                <span>0800 000 0000</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="text-brand-green"><Mail size={18} /></div>
                <span>suporte@mstelecom.com.br</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="text-brand-green mt-1"><MapPin size={18} /></div>
                <span>Subúrbio Ferroviário, Salvador - BA</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-100 dark:border-gray-900 pt-10 flex flex-col md:flex-row items-center justify-between gap-6 text-[10px] uppercase font-bold tracking-widest text-gray-400">
          <span>© 2026 MSTelecom - Todos os direitos reservados.</span>
          <div className="flex gap-8">
            <Link href="#" className="hover:text-brand-green">Privacidade</Link>
            <Link href="#" className="hover:text-brand-green">Termos</Link>
            <Link href="#" className="hover:text-brand-green">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
