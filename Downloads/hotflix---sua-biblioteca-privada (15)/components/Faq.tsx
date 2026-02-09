import React, { useState, useEffect, useRef } from 'react';
import { ShieldCheck, CreditCard, Smartphone, Zap, Lock, RefreshCw, ChevronDown, Terminal } from 'lucide-react';

interface FaqItemProps {
  question: string;
  answer: string;
  icon: React.ReactNode;
  isOpen: boolean;
  onClick: (e: React.MouseEvent) => void;
  index: number;
}

const faqData = [
  { 
    icon: <CreditCard size={20} />,
    question: "O que aparece na fatura do cartão?", 
    answer: "Sua privacidade é nossa prioridade #1. Utilizamos descritores genéricos e aleatórios (ex: 'PLT Digital', 'Eduzz', 'Serviços Web'). Absolutamente NENHUMA menção a Hotflix, conteúdo adulto ou nomes de modelos aparecerá no seu extrato bancário." 
  },
  { 
    icon: <Lock size={20} />,
    question: "Meus dados estão seguros?", 
    answer: "Nível de segurança militar. Seus dados são processados em ambiente criptografado (SSL 256-bit de ponta a ponta). Não armazenamos o número do seu cartão e nossos servidores ficam em jurisdição offshore (Islândia), blindados contra solicitações de dados." 
  },
  { 
    icon: <RefreshCw size={20} />,
    question: "Com que frequência tem conteúdo novo?", 
    answer: "Atualização em Tempo Real. Nosso 'Crawler' (robô) monitora as contas oficiais 24/7. Assim que uma criadora posta no OnlyFans ou Privacy, o conteúdo é espelhado na Hotflix em questão de minutos, sem custo adicional." 
  },
  { 
    icon: <Smartphone size={20} />,
    question: "Funciona no iPhone e Smart TV?", 
    answer: "Sim. A Hotflix é um PWA (Progressive Web App). Você não precisa baixar nada na loja de aplicativos. Funciona nativamente no Safari, Chrome, Samsung Internet e navegadores de TV, com player otimizado para não travar." 
  },
  { 
    icon: <Zap size={20} />,
    question: "O Plano Vitalício é real mesmo?", 
    answer: "Sim. Ao adquirir o plano Vitalício (Black), sua conta recebe a tag 'Legacy' no banco de dados. Isso garante isenção total e perpétua de mensalidades futuras, independente de aumentos de preço ou inflação." 
  },
  { 
    icon: <ShieldCheck size={20} />,
    question: "E se o site cair?", 
    answer: "Nossa infraestrutura é descentralizada e anti-queda (Bulletproof). Se um domínio for bloqueado por operadoras, nosso sistema envia automaticamente um novo link de acesso (Mirror Link) para seu e-mail cadastrado em menos de 120 segundos." 
  }
];

const FaqItem: React.FC<FaqItemProps> = ({ question, answer, icon, isOpen, onClick, index }) => {
  return (
    <div 
      onClick={onClick}
      className={`group relative border rounded-xl overflow-hidden transition-all duration-500 cursor-pointer ${
        isOpen 
          ? 'bg-[#0b0b0b] border-brand-red/40 shadow-[0_0_30px_-5px_rgba(220,38,38,0.15)] z-10 scale-[1.01]' 
          : 'bg-[#060606] border-white/5 hover:border-white/10 hover:bg-[#090909]'
      }`}
    >
      {/* Active State Indicator Bar */}
      <div className={`absolute left-0 top-0 bottom-0 w-1 bg-brand-red transition-all duration-300 ${isOpen ? 'opacity-100' : 'opacity-0'}`}></div>

      {/* Background Glow when Active */}
      <div className={`absolute inset-0 bg-gradient-to-r from-brand-red/5 to-transparent transition-opacity duration-500 pointer-events-none ${isOpen ? 'opacity-100' : 'opacity-0'}`}></div>

      <div className="p-6 md:p-7 relative z-10">
        <div className="flex items-start justify-between gap-4">
            
            <div className="flex items-center gap-5">
                {/* Icon Container */}
                <div className={`w-10 h-10 md:w-12 md:h-12 rounded-lg flex items-center justify-center shrink-0 transition-all duration-500 border ${
                    isOpen 
                    ? 'bg-brand-red text-white border-brand-red shadow-[0_0_15px_rgba(220,38,38,0.4)]' 
                    : 'bg-white/5 text-gray-500 border-white/5 group-hover:text-gray-300 group-hover:bg-white/10'
                }`}>
                    {icon}
                </div>

                <div className="flex-1">
                    <h3 className={`font-bold text-base md:text-lg leading-tight transition-colors duration-300 ${isOpen ? 'text-white' : 'text-gray-400 group-hover:text-gray-200'}`}>
                        {question}
                    </h3>
                </div>
            </div>

            {/* Chevron Toggle */}
            <div className={`w-8 h-8 rounded-full border flex items-center justify-center transition-all duration-500 shrink-0 ${
                isOpen 
                ? 'bg-white text-black border-white rotate-180 shadow-lg' 
                : 'bg-transparent border-white/10 text-gray-600 group-hover:border-white/30 group-hover:text-white'
            }`}>
                 <ChevronDown size={16} strokeWidth={3} />
            </div>
        </div>

        {/* Content Expansion Area */}
        <div 
            className={`grid transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] ${
            isOpen ? 'grid-rows-[1fr] opacity-100 mt-5' : 'grid-rows-[0fr] opacity-0 mt-0'
            }`}
        >
            <div className="overflow-hidden">
                <div className="pl-[60px] md:pl-[68px] pr-4">
                    <p className="text-gray-300 text-sm md:text-base leading-relaxed font-medium">
                        {answer}
                        {isOpen && <span className="inline-block w-1.5 h-1.5 bg-brand-red rounded-full ml-2 animate-pulse"></span>}
                    </p>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

const Faq: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, []);

  const toggle = (index: number, e: React.MouseEvent) => {
    e.stopPropagation(); // Impede borbulhamento para o document
    if (e.nativeEvent) e.nativeEvent.stopImmediatePropagation();
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section ref={sectionRef} className="py-24 md:py-32 bg-[#020202] relative border-t border-white/5 font-sans overflow-hidden">
      
      {/* Dynamic Background Elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-brand-red/5 blur-[120px] rounded-full pointer-events-none opacity-30"></div>
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03]"></div>

      <div className="container mx-auto px-4 relative z-10">
        
        {/* Header Section */}
        <div className={`text-center max-w-3xl mx-auto mb-16 md:mb-20 transition-all duration-1000 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-red/5 border border-brand-red/20 text-[10px] font-bold uppercase tracking-[0.2em] text-brand-red mb-6 backdrop-blur-md hover:bg-brand-red/10 transition-colors cursor-default">
                <Terminal size={12} strokeWidth={3} /> Central de Inteligência
            </div>
            <h2 className="text-4xl md:text-6xl font-black text-white tracking-tighter leading-[1.1] mb-6">
                Perguntas <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-500 via-white to-gray-500">Frequentes</span>
            </h2>
            <p className="text-gray-400 font-medium text-sm md:text-lg leading-relaxed max-w-2xl mx-auto">
                Operamos nas sombras para garantir sua segurança. Entenda como nossa tecnologia blinda sua identidade.
            </p>
        </div>

        {/* FAQ Grid - Staggered Animation */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 max-w-6xl mx-auto mb-20">
          {faqData.map((item, index) => (
            <div 
                key={index} 
                className={`transform transition-all duration-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}
                style={{ transitionDelay: `${index * 100}ms` }}
            >
                <FaqItem 
                  {...item}
                  index={index}
                  isOpen={openIndex === index}
                  onClick={(e) => toggle(index, e)}
                />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Faq;