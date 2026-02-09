import React from 'react';
import { Play, Plus, Info, Home, Search, Download, Cast, User, Bell, ChevronDown } from 'lucide-react';

const PlatformPreview: React.FC = () => {
  // Handler seguro e genérico para evitar erros de TypeScript no build
  const handleDummyClick = (e: React.MouseEvent<HTMLElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.nativeEvent) e.nativeEvent.stopImmediatePropagation();
  };

  return (
    <section id="preview" className="bg-[#020202] py-24 border-t border-white/5 relative z-10 font-sans overflow-hidden scroll-mt-20 transform-gpu">
      
      {/* --- CINEMATIC AMBIENCE (Static Gradient instead of Blur) --- */}
      <div className="absolute top-[15%] left-1/2 -translate-x-1/2 w-[140%] h-[900px] bg-[radial-gradient(circle,rgba(220,38,38,0.08)_0%,transparent_60%)] pointer-events-none"></div>
      
      <div className="container mx-auto px-4 relative z-20">
        
        {/* --- HEADER COPY --- */}
        <div className="text-center mb-16 relative">
             <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 text-[10px] md:text-xs font-bold uppercase tracking-widest text-gray-300 mb-8">
                <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse shadow-[0_0_10px_#dc2626]"></span> LIVE: 15.204 Membros
            </div>
            
            <h2 className="text-4xl md:text-7xl font-black text-white mb-6 tracking-tighter leading-[0.9]">
              Sua Biblioteca <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-br from-brand-red to-[#800000]">Particular & Secreta</span>
            </h2>
            
            <p className="text-gray-400 text-sm md:text-lg max-w-2xl mx-auto leading-relaxed font-medium">
               A interface que você já sabe usar, agora com o conteúdo que as redes sociais baniram.
               <span className="text-white font-bold block mt-2">Tecnologia de ponta. Discrição absoluta.</span>
            </p>
        </div>

        {/* --- DEVICE FRAME (ULTRA REALISTIC iPHONE 15 TITANIUM) --- */}
        {/* Usamos will-change-transform para o navegador priorizar renderização */}
        <div className="relative mx-auto w-full max-w-[350px] aspect-[9/19.5] bg-black rounded-[3.5rem] border-[6px] border-[#151515] shadow-[0_0_0_2px_#222,0_30px_60px_-15px_rgba(220,38,38,0.2)] overflow-hidden ring-1 ring-white/10 select-none group will-change-transform">
            
            {/* Screen Glare (Estático) */}
            <div className="absolute top-0 right-0 w-[50%] h-full bg-gradient-to-l from-white/[0.03] to-transparent skew-x-12 z-[60] pointer-events-none mix-blend-screen"></div>

            {/* Dynamic Island Area */}
            <div className="absolute top-0 inset-x-0 h-12 bg-gradient-to-b from-black via-black/90 to-transparent z-50 flex justify-center pt-3 pointer-events-none">
                <div className="w-[100px] h-[28px] bg-black rounded-full flex items-center justify-between px-3 border border-white/5 shadow-2xl relative">
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-[#333] shadow-inner"></div>
                </div>
            </div>

            {/* === APP UI: HOTFLIX NATIVE === */}
            <div className="absolute inset-0 bg-[#000] flex flex-col overflow-hidden font-sans">
                
                {/* 1. TOP NAV */}
                <div className="absolute top-0 left-0 w-full pt-14 pb-6 px-5 flex justify-between items-center z-40 bg-gradient-to-b from-black/95 via-black/60 to-transparent">
                    <div className="relative group/logo">
                        <span className="text-brand-red font-black text-4xl tracking-tighter drop-shadow-md scale-y-110 block">H</span>
                    </div>

                    <div className="flex items-center gap-5 text-white/90">
                        <Cast size={20} className="drop-shadow-md" />
                        <div className="relative">
                            <Bell size={20} className="drop-shadow-md" />
                            <div className="absolute top-0 right-0 w-1.5 h-1.5 bg-brand-red rounded-full border border-black"></div>
                        </div>
                        <div className="w-6 h-6 rounded bg-gradient-to-br from-brand-red to-[#800000] flex items-center justify-center text-[10px] font-bold border border-white/20 shadow-lg">
                            <User size={12} fill="white" />
                        </div>
                    </div>
                </div>

                {/* 2. HERO SECTION */}
                <div className="relative w-full h-[72%] shrink-0">
                    
                    <div className="absolute inset-0 overflow-hidden">
                        <img 
                            src="https://i.postimg.cc/DfNvvfZs/mari-avila.jpg" 
                            className="w-full h-full object-cover opacity-80"
                            alt="Destaque Mari Avila"
                            loading="lazy"
                            decoding="async"
                            style={{ objectPosition: 'center top' }}
                        />
                        {/* Substituímos backdrop-blur por bg-color semi-transparente para mobile */}
                        <div className="absolute inset-0 bg-black/20"></div>
                        <div className="absolute inset-0 bg-gradient-to-t from-[#000] via-[#000]/40 to-transparent mix-blend-multiply"></div>
                        <div className="absolute inset-0 bg-gradient-to-t from-[#000] via-transparent to-transparent"></div>
                    </div>
                    
                    <div className="absolute bottom-0 left-0 w-full h-72 bg-gradient-to-t from-[#000] via-[#000] to-transparent z-10"></div>

                    {/* HERO CONTENT */}
                    <div className="absolute bottom-0 left-0 w-full px-4 pb-6 z-20 flex flex-col items-center text-center">
                        
                        <div className="flex flex-col items-center mb-2">
                             <span className="text-[8px] font-black tracking-[0.3em] uppercase text-white/90 drop-shadow-md mb-1">
                                 H O T F L I X &nbsp; O R I G I N A L
                             </span>
                             <div className="flex items-center gap-1">
                                <span className="text-brand-red font-black text-lg tracking-tighter">H</span>
                                <span className="text-[9px] font-bold text-gray-300 tracking-widest uppercase">Series</span>
                             </div>
                        </div>

                        <h1 className="text-5xl font-black text-white leading-[0.85] tracking-tighter mb-4 drop-shadow-2xl flex flex-col items-center">
                            <span>O VAZAMENTO</span>
                            <span className="text-transparent bg-clip-text bg-gradient-to-b from-brand-red to-[#b30000] text-4xl">DO ANO</span>
                        </h1>

                        <div className="flex items-center justify-center gap-2 text-[10px] text-gray-300 font-medium mb-6 w-full flex-wrap">
                            <span className="text-green-400 font-bold">99% Match</span>
                            <span className="text-gray-600 text-[8px]">•</span>
                            <span>2025</span>
                            <span className="text-gray-600 text-[8px]">•</span>
                            <span className="bg-[#333] px-1.5 py-[1px] rounded-[2px] text-white border border-white/10 text-[9px]">18+</span>
                        </div>

                        <div className="flex items-center gap-3 w-full px-2">
                            <button 
                                type="button"
                                onClick={handleDummyClick}
                                className="flex-1 bg-white text-black h-10 rounded-[4px] font-bold text-sm flex items-center justify-center gap-2 hover:bg-gray-200 transition-colors shadow-lg active:scale-95"
                            >
                                <Play size={20} fill="black" className="ml-0.5" /> Assistir
                            </button>
                            <button 
                                type="button"
                                onClick={handleDummyClick}
                                className="flex-1 bg-[#282828] text-white h-10 rounded-[4px] font-bold text-sm flex items-center justify-center gap-2 hover:bg-[#333] transition-colors active:scale-95 border border-white/5"
                            >
                                <Plus size={20} strokeWidth={2.5} /> Minha Lista
                            </button>
                        </div>
                    </div>
                </div>

                {/* 3. CONTENT ROWS */}
                <div className="flex-1 bg-[#000] pl-4 pt-0 overflow-visible relative z-20">
                    <div className="flex justify-between items-end pr-4 mb-2.5">
                         <h3 className="text-white font-bold text-xs md:text-sm">Em Alta no Brasil</h3>
                         <span className="text-[10px] text-brand-red font-bold flex items-center gap-1">Ver tudo <ChevronDown size={10} className="-rotate-90"/></span>
                    </div>

                    <div className="flex gap-3 overflow-hidden pb-4">
                        {/* IMAGEM 1 */}
                        <div className="w-28 shrink-0 relative cursor-pointer" onClick={handleDummyClick}>
                            <div className="h-40 bg-[#111] rounded-[4px] overflow-hidden relative border border-white/10">
                                <img 
                                    src="https://i.postimg.cc/LXG29vTJ/mc-pipokinha-affair-neymar-1.webp" 
                                    className="w-full h-full object-cover opacity-60" 
                                    alt="Conteúdo 1"
                                    loading="lazy"
                                    decoding="async"
                                />
                                <div className="absolute bottom-0 left-0 w-full h-[2px] bg-[#333]">
                                    <div className="w-[40%] h-full bg-brand-red"></div>
                                </div>
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="w-8 h-8 rounded-full border border-white/50 bg-black/40 flex items-center justify-center">
                                         <Play size={10} fill="white" className="text-white ml-0.5" />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* IMAGEM 2 */}
                        <div className="w-28 shrink-0 relative cursor-pointer" onClick={handleDummyClick}>
                            <div className="h-40 bg-[#111] rounded-[4px] overflow-hidden relative border border-white/10">
                                 <img 
                                    src="https://i.postimg.cc/gJXZJSv6/r9n-LUHiy7vd-Rgv1AAuu-Gaxydv-G28VSIn2rkl-VSTW1a-I.avif" 
                                    className="w-full h-full object-cover opacity-60" 
                                    alt="Conteúdo 2"
                                    loading="lazy"
                                    decoding="async"
                                 />
                                 <div className="absolute top-1.5 left-1.5">
                                    <div className="text-[6px] font-black text-white tracking-wide bg-brand-red px-1 py-0.5 rounded-[2px] shadow-sm">NOVO EP</div>
                                 </div>
                            </div>
                        </div>

                        {/* IMAGEM 3 */}
                        <div className="w-28 shrink-0 relative cursor-pointer" onClick={handleDummyClick}>
                            <div className="h-40 bg-[#111] rounded-[4px] overflow-hidden relative border border-white/10">
                                 <img 
                                    src="https://i.postimg.cc/FHScNnVK/images-(1).jpg" 
                                    className="w-full h-full object-cover opacity-60" 
                                    alt="Conteúdo 3"
                                    loading="lazy"
                                    decoding="async"
                                 />
                                 <div className="absolute top-1.5 right-1.5">
                                    <div className="flex flex-col items-center justify-center bg-white/10 backdrop-blur-md border border-white/10 px-1.5 py-0.5 rounded-[2px]">
                                        <span className="text-[6px] font-bold text-white uppercase tracking-wider">TOP</span>
                                        <span className="text-[8px] font-black text-brand-red leading-none">10</span>
                                    </div>
                                 </div>
                                 <div className="absolute bottom-0 left-0 w-full h-[2px] bg-[#333]">
                                    <div className="w-[85%] h-full bg-brand-red"></div>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>

                {/* 4. BOTTOM NAV */}
                <div className="absolute bottom-0 left-0 w-full h-[80px] bg-[#050505] border-t border-white/10 flex justify-around items-start pt-3 px-2 z-50 pb-8">
                    <div className="flex flex-col items-center gap-1 cursor-pointer" onClick={handleDummyClick}>
                        <Home size={20} className="text-brand-red" strokeWidth={2.5} />
                        <span className="text-[8px] text-white font-medium">Início</span>
                    </div>
                    <div className="flex flex-col items-center gap-1 opacity-50">
                        <Search size={20} className="text-white" />
                        <span className="text-[8px] text-white font-medium">Buscar</span>
                    </div>
                    <div className="flex flex-col items-center gap-1 opacity-50">
                        <div className="relative">
                            <Download size={20} className="text-white" />
                            <div className="absolute -top-1 -right-1 w-2 h-2 bg-brand-red rounded-full border border-[#121212]"></div>
                        </div>
                        <span className="text-[8px] text-white font-medium">Baixar</span>
                    </div>
                    <div className="flex flex-col items-center gap-1 opacity-50">
                        <div className="w-5 h-5 rounded-[4px] bg-[url('https://randomuser.me/api/portraits/men/32.jpg')] bg-cover border border-white/20"></div>
                        <span className="text-[8px] text-white font-medium">Perfil</span>
                    </div>
                </div>

            </div>
        </div>

        {/* --- BOTTOM BENEFITS TAGS --- */}
         <div className="mt-16 text-center">
             <div className="inline-flex flex-wrap justify-center gap-3 md:gap-6 opacity-60">
                 <div className="flex items-center gap-2 bg-[#111] px-3 py-1.5 rounded border border-white/5">
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">4K ULTRA HD</span>
                 </div>
                 <div className="flex items-center gap-2 bg-[#111] px-3 py-1.5 rounded border border-white/5">
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">ZERO ADS</span>
                 </div>
                 <div className="flex items-center gap-2 bg-[#111] px-3 py-1.5 rounded border border-white/5">
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">DOWNLOAD</span>
                 </div>
             </div>
         </div>

      </div>
    </section>
  );
};

export default PlatformPreview;