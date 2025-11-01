'use client';

import { motion } from 'framer-motion';
import { Upload, BrainCircuit, BarChart3 } from 'lucide-react';

const steps = [
  {
    icon: Upload,
    title: '1. Conecte seu iFood em 1 minuto',
    description: 'Login seguro e criptografado. Integração oficial homologada pelo iFood.',
  },
  {
    icon: BrainCircuit,
    title: '2. Inteligência + Conferência Humana',
    description: 'Resumo diário automático. Se o Dex identificar divergência, um especialista revisa e escreve o texto de moderação pronto para você copiar e colar no suporte iFood.',
  },
  {
    icon: BarChart3,
    title: '3. Resumo no WhatsApp',
    description: 'Receba tudo no WhatsApp: lucro líquido, repasse previsto e alertas. Simples e rápido.',
  },
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="w-full bg-gradient-to-b from-[#5f2a8a] to-brand-purple-dark py-20 md:py-32">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-sora text-3xl md:text-4xl font-bold text-white mb-4">
            Como funciona o <span className="text-brand-yellow-solar">Dex</span>?
          </h2>
          <p className="text-lg text-brand-gray-lilac max-w-2xl mx-auto">
            Resumo diário no WhatsApp. Conferência humana quando necessário. Mensagem pronta para moderação.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-16 items-center">
          <motion.div 
            className="flex flex-col gap-8"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={index} className="flex items-start gap-5">
                  <div className="flex-shrink-0 flex items-center justify-center w-12 h-12 bg-brand-purple-light/20 rounded-full shadow-lg ring-2 ring-brand-yellow-solar/60">
                    <Icon className="w-6 h-6 text-brand-yellow-solar" />
                  </div>
                  <div>
                    <h3 className="font-sora text-xl font-bold text-white mb-2">{step.title}</h3>
                    <p className="text-brand-gray-lilac text-base">{step.description}</p>
                  </div>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
