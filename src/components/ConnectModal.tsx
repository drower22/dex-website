'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight, ArrowLeft, Check } from 'lucide-react';

interface ConnectModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ConnectModal({ isOpen, onClose }: ConnectModalProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    whatsapp: '',
    ifoodId: '',
    generatedCode: '',
    responseCode: '',
  });

  const generateCode = () => {
    const code = Array.from({ length: 8 }, () =>
      String.fromCharCode(65 + Math.floor(Math.random() * 26))
    ).join('');
    setFormData((prev) => ({ ...prev, generatedCode: code }));
    setStep(3);
  };

  const handleSubmit = () => {
    setStep(4);
  };

  const handleClose = () => {
    onClose();
    setTimeout(() => {
      setStep(1);
      setFormData({ name: '', whatsapp: '', ifoodId: '', generatedCode: '', responseCode: '' });
    }, 300);
  };

  const canProceedStep1 = formData.name.trim() && formData.whatsapp.trim();
  const canProceedStep2 = formData.ifoodId.trim();
  const canSubmit = formData.responseCode.trim().length === 8;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[9999]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
          />

          {/* Modal */}
          <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4 pointer-events-none">
            <motion.div
              className="bg-white rounded-2xl shadow-2xl w-full max-w-md pointer-events-auto overflow-hidden"
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            >
              {/* Header */}
              <div className="bg-gradient-to-r from-brand-purple-light to-brand-purple-dark p-6 relative">
                <button
                  onClick={handleClose}
                  className="absolute top-4 right-4 text-white hover:bg-white/20 rounded-full p-2 transition-colors"
                  aria-label="Fechar"
                >
                  <X size={20} />
                </button>
                <h2 className="text-2xl font-sora font-extrabold text-white">
                  {step === 4 ? 'Sucesso!' : 'Conectar iFood'}
                </h2>
                {step < 4 && (
                  <>
                    <p className="text-brand-gray-lilac text-sm mt-1">Passo {step} de 3</p>
                    <div className="mt-4 h-1 bg-white/20 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-brand-yellow-solar"
                        initial={{ width: '0%' }}
                        animate={{ width: `${(step / 3) * 100}%` }}
                        transition={{ duration: 0.3 }}
                      />
                    </div>
                  </>
                )}
              </div>

              {/* Body */}
              <div className="p-6">
                <AnimatePresence mode="wait">
                  {/* Step 1 */}
                  {step === 1 && (
                    <motion.div
                      key="step1"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.3 }}
                    >
                      <h3 className="text-xl font-sora font-bold text-brand-purple-dark mb-4">Seus dados</h3>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-brand-black-charcoal mb-2">Nome completo</label>
                          <input
                            type="text"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-brand-purple-light focus:outline-none transition-colors"
                            placeholder="Seu nome"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-brand-black-charcoal mb-2">WhatsApp</label>
                          <input
                            type="tel"
                            value={formData.whatsapp}
                            onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-brand-purple-light focus:outline-none transition-colors"
                            placeholder="(00) 00000-0000"
                          />
                        </div>
                      </div>
                      <button
                        onClick={() => setStep(2)}
                        disabled={!canProceedStep1}
                        className="mt-6 w-full bg-brand-purple-dark text-white font-bold py-3 px-6 rounded-full hover:brightness-110 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 ring-2 ring-brand-yellow-solar shadow-md"
                      >
                        Continuar grátis
                        <ArrowRight size={20} />
                      </button>
                      <p className="mt-2 text-center text-xs text-gray-500">Teste 7 dias grátis. Sem cartão.</p>
                    </motion.div>
                  )}

                  {/* Step 2 */}
                  {step === 2 && (
                    <motion.div
                      key="step2"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.3 }}
                    >
                      <h3 className="text-xl font-sora font-bold text-brand-purple-dark mb-4">Conectar ao iFood</h3>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-brand-black-charcoal mb-2">ID do iFood</label>
                          <input
                            type="text"
                            value={formData.ifoodId}
                            onChange={(e) => setFormData({ ...formData, ifoodId: e.target.value })}
                            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-brand-purple-light focus:outline-none transition-colors"
                            placeholder="Digite seu ID do iFood"
                          />
                          <p className="text-xs text-gray-500 mt-2">Encontre seu ID no painel do iFood em Configurações</p>
                        </div>
                      </div>
                      <div className="flex gap-3 mt-6">
                        <button
                          onClick={() => setStep(1)}
                          className="flex-1 bg-gray-100 text-brand-purple-dark font-bold py-3 px-6 rounded-full hover:bg-gray-200 transition-all flex items-center justify-center gap-2"
                        >
                          <ArrowLeft size={20} />
                          Voltar
                        </button>
                        <button
                          onClick={generateCode}
                          disabled={!canProceedStep2}
                          className="flex-1 bg-brand-purple-dark text-white font-bold py-3 px-6 rounded-full hover:brightness-110 transition-all disabled:opacity-50 disabled:cursor-not-allowed ring-2 ring-brand-yellow-solar shadow-md"
                        >
                          Gerar código de verificação
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {/* Step 3 */}
                  {step === 3 && (
                    <motion.div
                      key="step3"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.3 }}
                    >
                      <h3 className="text-xl font-sora font-bold text-brand-purple-dark mb-4">Validação</h3>
                      <div className="space-y-4">
                        <div className="bg-brand-purple-dark/20 border-2 border-brand-purple-dark/40 rounded-lg p-4">
                          <p className="text-sm text-brand-black-charcoal mb-2">Seu código de verificação:</p>
                          <p className="text-3xl font-mono font-extrabold text-brand-purple-dark tracking-wider text-center">
                            {formData.generatedCode}
                          </p>
                          <p className="text-xs text-gray-500 mt-2 text-center">Insira este código no painel do iFood</p>
                          <a
                            href="https://portal.ifood.com.br"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-3 block text-center text-sm font-semibold text-brand-purple-dark hover:text-brand-purple-light underline transition-colors"
                          >
                            Abrir Portal do iFood →
                          </a>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-brand-black-charcoal mb-2">Código de resposta do iFood</label>
                          <input
                            type="text"
                            value={formData.responseCode}
                            onChange={(e) => setFormData({ ...formData, responseCode: e.target.value.toUpperCase() })}
                            maxLength={8}
                            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-brand-purple-light focus:outline-none transition-colors font-mono text-lg tracking-wider text-center uppercase"
                            placeholder="XXXXXXXX"
                          />
                          <p className="text-xs text-gray-500 mt-2">Digite o código de 8 letras que apareceu no iFood</p>
                        </div>
                      </div>
                      <div className="flex gap-3 mt-6">
                        <button
                          onClick={() => setStep(2)}
                          className="flex-1 bg-gray-100 text-brand-purple-dark font-bold py-3 px-6 rounded-full hover:bg-gray-200 transition-all flex items-center justify-center gap-2"
                        >
                          <ArrowLeft size={20} />
                          Voltar
                        </button>
                        <button
                          onClick={handleSubmit}
                          disabled={!canSubmit}
                          className="flex-1 bg-brand-purple-dark text-white font-bold py-3 px-6 rounded-full hover:brightness-110 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 ring-2 ring-brand-yellow-solar shadow-md"
                        >
                          <Check size={20} />
                          Validar e começar 7 dias grátis
                        </button>
                      </div>
                      <p className="mt-2 text-center text-xs text-gray-500">Você só será cobrado após o período de teste.</p>
                    </motion.div>
                  )}

                  {/* Step 4: sucesso */}
                  {step === 4 && (
                    <motion.div
                      key="step4"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      transition={{ duration: 0.4 }}
                      className="text-center py-8"
                    >
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.2, type: 'spring', stiffness: 200, damping: 15 }}
                        className="w-20 h-20 bg-brand-purple-dark rounded-full mx-auto mb-6 flex items-center justify-center shadow-lg ring-2 ring-brand-yellow-solar"
                      >
                        <Check size={48} className="text-brand-yellow-solar" strokeWidth={3} />
                      </motion.div>

                      <h3 className="text-2xl font-sora font-extrabold text-brand-purple-dark mb-3">Conexão realizada!</h3>
                      <p className="text-brand-black-charcoal/80 mb-2">Seu iFood foi conectado com sucesso.</p>
                      <p className="text-sm text-gray-500 mb-8">Seu teste gratuito de 7 dias foi ativado. Você receberá seu primeiro resumo financeiro em breve no WhatsApp.</p>

                      <button
                        onClick={handleClose}
                        className="w-full bg-brand-purple-dark text-white font-bold py-3 px-6 rounded-full hover:brightness-110 transition-all ring-2 ring-brand-yellow-solar shadow-md"
                      >
                        Fechar
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
