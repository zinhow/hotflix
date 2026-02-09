import React, { useEffect, useState } from 'react';
import { Unlock, ChevronRight, Zap } from 'lucide-react';

const StickyCTA: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Otimização: Não executa lógica pesada se o elemento não existir
      const pricingSection = document.getElementById('pricing');
      if (!pricingSection) return;

      const rect = pricingSection.getBoundingClientRect();
      const offset = window.innerHeight * 0.5; 

      if (rect.bottom < offset) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    // 'passive: true' melhora muito a performance de rolagem em mobile
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); 

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToPricing = (e: React.MouseEvent<HTMLButtonElement>) => {
    // PREVINE ERRO DE JSON CIRCULAR EM TRACKERS
    e.preventDefault();
    e.stopPropagation(); 
    if (e.nativeEvent) e.nativeEvent.stopImmediatePropagation();

    const element = document.getElementById('pricing');
    if (element) {
      const offset = 40;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div 
      className={`fixed bottom-0 left-0 right-0 p-4 pb-6 bg-gradient-to-t from-black via-[#020202]/95 to-transparent z-[1000] md:hidden transition-all duration-500 ease-[cubic-bezier(0.32,0.725,0.32,1)] ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-[120%] opacity-0'}`}
    >
      <button 
        onClick={scrollToPricing}
        className="group relative flex items-center justify-center gap-2 w-full bg-[#ff0000] text-white font-black uppercase tracking-[0.15em] text-sm py-4 rounded-xl shadow-[0_0_30px_rgba(220,38,38,0.6)] active:scale-[0.96] transition-all duration-300 overflow-hidden border border-white/10"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-brand-red via-[#ff3333] to-brand-red animate-pulse-slow"></div>
        <div className="absolute top-0 -left-[100%] w-full h-full bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-12 animate-[shine_3s_infinite]"></div>

        <div className="relative z-10 flex items-center gap-2 text-shadow-sm">
            <Unlock fill="white" size={18} className="drop-shadow-md" />
            <span className="drop-shadow-md">Liberar Acesso VIP</span>
            <div className="flex items-center -space-x-1">
                <ChevronRight size={16} className="text-white/70 group-hover:text-white transition-colors animate-[slideIn_1s_infinite]" />
                <ChevronRight size={16} className="text-white group-hover:translate-x-1 transition-transform animate-[slideIn_1s_infinite_0.1s]" />
            </div>
        </div>
      </button>
    </div>
  );
};

export default StickyCTA;