import React, { useEffect, useState } from 'react';
import { Play, Unlock, ChevronRight } from 'lucide-react';

const Hero: React.FC = () => {
  const [viewers, setViewers] = useState(14832);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setViewers(prev => prev + Math.floor(Math.random() * 5) - 2);
    }, 8000);
    return () => window.clearInterval(interval);
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    e.stopPropagation(); // Previne erro de JSON circular
    if (e.nativeEvent) e.nativeEvent.stopImmediatePropagation();

    const element = document.getElementById(id);
    if (element) {
        const offset = 80; 
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.scrollY - offset;
        
        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
    }
  };

  return (
    <section id="hero" className="relative h-screen min-h-[800px] w-full flex items-center justify-center overflow-hidden bg-[#050505] transform-gpu">
      
      {/* --- LAYER 1: IMAGE (Base) --- */}
      <div className="absolute inset-0 z-0 will-change-transform">
        <img 
          src="https://share.google/JancJw7AJcYJwsNCc" 
          alt="Exclusive Background" 
          className="w-full h-full object-cover opacity-60 scale-105" 
          fetchPriority="high" 
          decoding="sync"
          loading="eager" 
        />
      </div>

      {/* --- LAYER 2: LIGHTING (Static Gradients) --- */}
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-black/50 via-black/20 to-[#020202] pointer-events-none"></div>
      
      {/* Brilho vermelho estático RESTAURADO */}
      <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[90vw] h-[90vw] bg-[radial-gradient(circle,rgba(220,38,38,0.15)_0%,transparent_70%)] pointer-events-none z-10 mix-blend-screen opacity-50"></div>

      {/* --- LAYER 3: CONTENT --- */}
      <div className="relative z-30 container mx-auto px-4 flex flex-col items-center text-center pt-24 md:pt-32">
        
        {/* Top Tagline */}
        <div className="mb-8 md:mb-12 animate-[fadeIn_1s_ease-out]">
            <div className="flex items-center gap-4 text-[10px] md:text-xs font-semibold tracking-[0.4em] uppercase text-gray-500">
                <span className="hidden md:block w-12 h-[1px] bg-gradient-to-r from-transparent to-gray-700"></span>
                <span className="text-gray-400">Private Collection</span>
                <span className="text-brand-red">•</span>
                <span className="text-gray-400">Est. 2025</span>
                <span className="hidden md:block w-12 h-[1px] bg-gradient-to-l from-transparent to-gray-700"></span>
            </div>
        </div>

        {/* Massive Title */}
        <div className="relative mb-8 md:mb-10 group">
            <h1 className="relative text-7xl sm:text-8xl md:text-[11rem] leading-[0.8] font-black tracking-tighter text-white z-10 drop-shadow-2xl">
                HOT<span className="text-transparent bg-clip-text bg-gradient-to-b from-brand-red to-[#b30000]">FLIX</span>
            </h1>
        </div>

        {/* Value Proposition */}
        <div className="max-w-4xl mx-auto mb-10 md:mb-12 space-y-6 md:space-y-8 animate-[slideUp_0.8s_ease-out_0.2s_forwards] opacity-0">
            <h2 className="text-lg md:text-3xl text-gray-300 font-light leading-snug tracking-wide">
              A única plataforma com <strong className="text-white font-bold border-b border-brand-red/50">2.1 Bilhões de Arquivos Vazados</strong> <br className="hidden md:block"/>
              das maiores criadoras do mundo.
            </h2>
            
            <div className="flex flex-wrap justify-center gap-4">
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-sm bg-black/60 border border-white/10">
                    <span className="w-1 h-1 bg-white rounded-full"></span>
                    <span className="text-[10px] md:text-xs font-bold text-gray-300 uppercase tracking-widest">4K Ultra HD</span>
                </div>
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-sm bg-black/60 border border-white/10">
                    <span className="w-1 h-1 bg-white rounded-full"></span>
                    <span className="text-[10px] md:text-xs font-bold text-gray-300 uppercase tracking-widest">Sem Censura</span>
                </div>
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-sm bg-brand-red/10 border border-brand-red/20">
                    <span className="w-1.5 h-1.5 bg-brand-red rounded-full"></span>
                    <span className="text-[10px] md:text-xs font-bold text-brand-red uppercase tracking-widest">Acesso Vitalício</span>
                </div>
            </div>
        </div>

        {/* --- BOTÕES FUNCIONAIS --- */}
        <div className="flex flex-col sm:flex-row items-center gap-6 w-full justify-center max-w-xl mb-16 md:mb-20 animate-[slideUp_0.8s_ease-out_0.4s_forwards] opacity-0">
          
          <a 
            href="#pricing"
            onClick={(e) => scrollToSection(e, 'pricing')}
            className="group relative w-full sm:w-auto overflow-hidden bg-gradient-to-r from-brand-red to-[#cc0000] text-white px-10 py-5 rounded-lg font-black text-lg uppercase tracking-widest flex items-center justify-center gap-3 transition-transform duration-200 active:scale-95 shadow-[0_0_30px_-5px_rgba(220,38,38,0.5)]"
          >
            <Unlock size={20} strokeWidth={3} />
            <span className="relative z-10">Liberar Acesso</span>
            <ChevronRight size={20} />
          </a>
          
          <a 
            href="#teaser"
            onClick={(e) => scrollToSection(e, 'teaser')}
            className="group relative w-full sm:w-auto px-10 py-5 rounded-lg border border-white/20 bg-white/5 hover:bg-white/10 text-white font-bold text-sm uppercase tracking-widest flex items-center justify-center gap-3 transition-transform duration-200 active:scale-95"
          >
            <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center border border-white/10 group-hover:bg-brand-red group-hover:border-brand-red group-hover:text-white transition-colors">
                <Play size={12} fill="currentColor" className="ml-0.5" />
            </div>
            <span>Ver Prévia</span>
          </a>

        </div>
        
        {/* Footer Info */}
        <div className="animate-[slideUp_0.8s_ease-out_0.6s_forwards] opacity-0 w-full border-t border-white/5 pt-6 md:pt-8">
            <div className="flex flex-col md:flex-row justify-center items-center gap-4 md:gap-12 text-gray-500">
                <div className="flex items-center gap-3">
                    <div className="flex -space-x-2">
                        <div className="w-6 h-6 rounded-full bg-gray-800 border border-black bg-[url('https://randomuser.me/api/portraits/men/1.jpg')] bg-cover"></div>
                        <div className="w-6 h-6 rounded-full bg-gray-800 border border-black bg-[url('https://randomuser.me/api/portraits/men/2.jpg')] bg-cover"></div>
                        <div className="w-6 h-6 rounded-full bg-gray-800 border border-black bg-[url('https://randomuser.me/api/portraits/men/3.jpg')] bg-cover"></div>
                    </div>
                    <div className="text-xs font-medium">
                        <span className="text-white font-bold block">{viewers.toLocaleString()}</span>
                        assistindo agora
                    </div>
                </div>
            </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;