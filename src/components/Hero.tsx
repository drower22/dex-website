'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import ConnectModal from './ConnectModal';

const Hero = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <ConnectModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    <section className="relative w-full min-h-screen flex flex-col items-center justify-center text-center px-4 py-20 md:py-32 overflow-hidden bg-brand-purple-dark">
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-black/30 to-transparent"></div>
      <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-brand-yellow-solar/30 rounded-full filter blur-3xl opacity-70"></div>
      <div className="absolute -top-32 -right-32 w-96 h-96 bg-brand-yellow-solar/20 rounded-full filter blur-3xl opacity-60"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-yellow-solar/10 rounded-full filter blur-3xl opacity-40"></div>
      <div className="max-w-2xl mx-auto">
        {/* Mascote e balão de fala */}
        <motion.div 
          className="mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
                    <Image 
            src="/assets/images/dex_ifood.png"
            alt="Mascote Dex, uma raposa roxa simpática"
            width={320}
            height={320}
            className="mx-auto mb-6 w-56 h-56 md:w-80 md:h-80 object-contain [filter:drop-shadow(0px_10px_15px_rgba(0,0,0,0.3))]"
            priority
          />
          
        </motion.div>

        {/* Conteúdo principal */}
        <motion.h1 
          className="font-sora text-4xl md:text-6xl font-extrabold text-white mb-4 drop-shadow-md"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          Seu resumo iFood <span className="text-brand-yellow-solar">direto no WhatsApp</span>
        </motion.h1>
        
        <motion.p 
          className="text-lg md:text-xl text-brand-gray-lilac max-w-xl mx-auto mb-8 drop-shadow-sm"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          Fácil e simples. Conecte em 1 minuto e receba seu resumo financeiro diário no WhatsApp
        </motion.p>

        {/* Botão CTA com destaque */}
        <div className="relative inline-block">
          {/* Glow pulsante atrás do botão */}
          <motion.div
            className="absolute inset-0 rounded-full pointer-events-none"
            style={{
              boxShadow: '0 0 0 0 rgba(255, 204, 0, 0.0)'
            }}
            initial={{ opacity: 0, scale: 1 }}
            animate={{ opacity: [0.35, 0.1, 0.35], scale: [1, 1.12, 1] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.button
            onClick={() => setIsModalOpen(true)}
            className="relative inline-block bg-brand-yellow-solar text-brand-purple-dark font-sora font-bold py-4 px-10 rounded-full text-xl shadow-lg shadow-brand-yellow-solar/40 ring-2 ring-brand-yellow-solar cursor-pointer"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            whileHover={{
              scale: 1.06,
              y: -4,
              filter: 'brightness(1.06)',
              boxShadow: '0 0 0 6px rgba(255, 204, 0, 0.35), 0 14px 32px rgba(0, 0, 0, 0.25)'
            }}
            whileTap={{ scale: 0.95 }}
          >
            Testar 7 Dias Grátis
          </motion.button>
          <p className="mt-2 text-xs text-brand-gray-lilac text-center">Não precisa de cartão.</p>
        </div>
      </div>
    </section>
    </>
  );
};

export default Hero;
