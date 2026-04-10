import Header from "@/components/modules/Header";
import HeroSection from "@/components/sections/HeroSection";
import PlanSection from "@/components/sections/PlanSection";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col bg-white dark:bg-black overflow-x-hidden">
      <Header />
      <HeroSection />
      
      {/* Featured Differentials Section */}
      <section className="py-20 px-4 bg-white dark:bg-black">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-3 gap-12">
            {[
              {
                title: 'Velocidade Real',
                desc: 'Receba exatamente o que contratou com tecnologia de fibra ótica de última geração.',
                icon: '⚡'
              },
              {
                title: 'Estabilidade Total',
                desc: 'Navegue sem interrupções. Link dedicado e baixa latência para vídeos e jogos.',
                icon: '🎮'
              },
              {
                title: 'Suporte no Seu Bairro',
                desc: 'Atendimento rápido e local. Estamos no Subúrbio para cuidar da sua conexão.',
                icon: '🏠'
              }
            ].map((item, i) => (
              <div key={i} className="group p-8 rounded-[2.5rem] bg-gray-50 dark:bg-zinc-900 border border-transparent hover:border-brand-green/30 transition-all">
                <div className="text-4xl mb-6">{item.icon}</div>
                <h3 className="text-xl font-bold font-poppins mb-4 dark:text-white uppercase tracking-tight">{item.title}</h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PlanSection />

      {/* Local Connection Call to Action */}
      <section className="py-24 border-t border-gray-100 dark:border-gray-900">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
              <h2 className="text-4xl md:text-5xl font-bold font-poppins mb-8 dark:text-white">
                Mais que internet, <span className="text-brand-green">conexão real</span> com a nossa gente.
              </h2>
              <p className="text-lg text-gray-500 dark:text-gray-400 mb-8 leading-relaxed">
                Nascemos no Subúrbio e conhecemos cada rua. Nossa missão é levar tecnologia de alto nível para quem faz a Bahia acontecer todos os dias.
              </p>
              <ul className="grid gap-4 mb-10">
                {['Instalação ultra-rápida', 'Sem limite de dados', 'Wi-Fi de alto alcance'].map(t => (
                  <li key={t} className="flex items-center gap-3 font-bold text-brand-green">
                    <div className="w-2 h-2 rounded-full bg-brand-green" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:w-1/2 relative">
              <div className="aspect-square rounded-[3rem] bg-brand-green/10 border border-brand-green/20 relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center text-brand-green opacity-20">
                   {/* This would be another localized image or infographic */}
                   <span className="text-9xl font-black">MS</span>
                </div>
              </div>
              <div className="absolute -bottom-6 -left-6 p-8 bg-white dark:bg-zinc-900 rounded-3xl shadow-2xl border border-gray-100 dark:border-zinc-800">
                <p className="text-sm font-bold mb-1">Satisfação</p>
                <p className="text-4xl font-black text-brand-green">99%</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
