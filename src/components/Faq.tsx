'use client';

import AccordionItem from './AccordionItem';

const faqData = [
  {
    question: 'O Dex é seguro? É homologado pelo iFood?',
    answer: 'Sim! O Dex possui integração oficial e homologada pelo iFood. Usamos conexão criptografada e seguimos todos os protocolos de segurança exigidos. Seus dados são processados com total segurança e privacidade.'
  },
  {
    question: 'Como funciona a conexão com o iFood?',
    answer: 'Simples e rápido! Você faz login seguro em 1 minuto através da nossa integração oficial. Não precisa instalar nada, não precisa enviar planilhas. Tudo é automático e seguro.'
  },
  {
    question: 'O que é a conferência humana?',
    answer: 'Além da análise automática diária, quando o Dex identifica alguma divergência nos dados do iFood, um especialista humano revisa manualmente e escreve um texto de moderação pronto para você copiar e colar no suporte do iFood.'
  },
  {
    question: 'Como recebo meu resumo financeiro?',
    answer: 'Você recebe tudo direto no WhatsApp, todos os dias. O resumo inclui: vendas, taxas, cupons, repasse previsto e alertas importantes. Simples, rápido e sem planilhas.'
  },
  {
    question: 'Preciso instalar algum aplicativo?',
    answer: 'Não! Tudo funciona pelo WhatsApp. Você conecta seu iFood uma única vez e pronto: recebe seu resumo diário automaticamente no WhatsApp.'
  },
  {
    question: 'Meus dados ficam seguros?',
    answer: 'Totalmente. Usamos criptografia de ponta a ponta, integração oficial homologada pelo iFood e seguimos as melhores práticas de segurança. Seus dados nunca são compartilhados com terceiros.'
  },
  {
    question: 'Funciona para mais de uma loja?',
    answer: 'Sim! O Dex foi feito para quem tem uma ou várias lojas. Você recebe o resumo individual de cada unidade, tudo organizado no WhatsApp.'
  },
  {
    question: 'Posso cancelar quando quiser?',
    answer: 'Claro! Sem burocracia, sem multas. Você pode testar 7 dias grátis e cancelar quando quiser. Liberdade total.'
  }
];

const Faq = () => {
  return (
    <section id="faq" className="w-full bg-white py-20 md:py-32">
      <div className="max-w-3xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-sora text-3xl md:text-4xl font-bold text-brand-purple-dark mb-4">
            Ainda tem dúvidas? O <span className="text-brand-yellow-solar">Dex</span> responde.
          </h2>
          <p className="text-lg text-brand-black-charcoal max-w-xl mx-auto">
            Separamos as perguntas mais comuns para te ajudar a dar o próximo passo com segurança.
          </p>
        </div>
        <div className="space-y-4">
          {faqData.map((item, index) => (
            <AccordionItem key={index} question={item.question} answer={item.answer} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Faq;
