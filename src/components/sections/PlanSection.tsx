'use client';

import PlanCard from '../ui/PlanCard';
import { motion } from 'framer-motion';

const plans = [
  { megas: 70, price: '69,90' },
  { megas: 140, price: '79,90', popular: true },
  { megas: 250, price: '89,90' },
  { megas: 350, price: '99,90' }
];

export default function PlanSection() {
  return (
    <section id="planos" className="py-24 bg-gray-50 dark:bg-zinc-950 px-4">
      <div className="container mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold font-poppins mb-6 dark:text-white"
          >
            Escolha o plano ideal para sua casa
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-500 dark:text-gray-400"
          >
            Internet fibra óptica com a maior estabilidade do Subúrbio. 
            Preços fixos e sem pegadinhas.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.megas}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <PlanCard {...plan} />
            </motion.div>
          ))}
        </div>

        <div className="mt-20 p-8 rounded-[2.5rem] bg-brand-green text-white flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-xl text-center md:text-left">
            <h3 className="text-3xl font-black font-poppins mb-2">Quer um plano personalizado?</h3>
            <p className="font-medium opacity-90">Fale com nossos especialistas e descubra a melhor oferta para você ou para sua empresa.</p>
          </div>
          <button className="px-10 py-4 bg-white text-brand-green font-bold rounded-2xl hover:bg-gray-100 transition-all shadow-xl shadow-black/10">
            Falar com Consultor
          </button>
        </div>
      </div>
    </section>
  );
}
