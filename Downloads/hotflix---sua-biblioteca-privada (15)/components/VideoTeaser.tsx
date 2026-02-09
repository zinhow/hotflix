import React, { useState, useRef, useEffect, useMemo } from 'react';
import { Radio, Battery, AlertTriangle, Eye } from 'lucide-react';

const videosOriginal = [
  {
    id: 1,
    videoSrc: "https://files.catbox.moe/1ir970.mp4", 
    source: "CAM_01_ICLOUD",
    location: "São Paulo, SP",
  },
  {
    id: 2,
    videoSrc: "https://files.catbox.moe/hibjlc.mp4",
    source: "LIVE_REC_INSTA",
    location: "Rio de Janeiro, RJ",
  },
  {
    id: 3,
    videoSrc: "https://files.catbox.moe/bq2k0u.mp4",
    source: "HIDDEN_CAM_GYM",
    location: "Curitiba, PR",
  },
  {
    id: 4,
    videoSrc: "https://files.catbox.moe/f70jzz.mp4",
    source: "TELEGRAM_VIP",
    location: "Dados Criptografados",
  },
  {
    id: 5,
    videoSrc: "https://files.catbox.moe/p4ff50.mp4",
    source: "BACKSTAGE_LEAK",
    location: "Studio A",
  },
  {
    id: 6,
    videoSrc: "https://files.catbox.moe/f5i86g.mp4",
    source: "WHATSAPP_DUMP",
    location: "Brasília, DF",
  }
];

const VideoTeaser: React.FC = () => {
  // Memoiza a lista duplicada para evitar re-calculo em cada render
  const videos = useMemo(() => {
    return [...videosOriginal, ...videosOriginal, ...videosOriginal].map((v, i) => ({ 
      ...v, 
      uniqueId: `${v.id}-${i}` 
    }));
  }, []);

  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const videoRefs = useRef<{ [key: string]: HTMLVideoElement | null }>({});

  const CARD_WIDTH = 280; 
  const GAP = 24; 
  const TOTAL_ITEM_WIDTH = CARD_WIDTH + GAP;
  const ORIGINAL_SET_WIDTH = videosOriginal.length * TOTAL_ITEM_WIDTH;

  // --- AUTO-SCROLL OTIMIZADO (RequestAnimationFrame) ---
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    // Uso explícito de window.setInterval com fallback para requestAnimationFrame para suavidade
    const autoScrollInterval = window.setInterval(() => {
        if (container) {
            // ScrollBy em vez de ScrollTo para performance relativa
            container.scrollBy({ left: TOTAL_ITEM_WIDTH, behavior: 'smooth' });
        }
    }, 3500);

    return () => window.clearInterval(autoScrollInterval);
  }, [TOTAL_ITEM_WIDTH]);


  // --- CONTROLE DE REPRODUÇÃO (OTIMIZADO) ---
  useEffect(() => {
    const videoEl = activeVideoId ? videoRefs.current[activeVideoId] : null;

    if (videoEl && videoEl.paused) {
        // Delay para evitar conflito com scroll
        const playTimeout = window.setTimeout(() => {
            videoEl.play().catch(() => {
                // Silencia erros de autoplay bloqueado pelo navegador
            });
        }, 150);
        return () => window.clearTimeout(playTimeout);
    }

    // Pausa outros vídeos para economizar CPU
    Object.keys(videoRefs.current).forEach((key) => {
      const v = videoRefs.current[key];
      if (v && key !== activeVideoId && !v.paused) {
        v.pause();
      }
    });
  }, [activeVideoId]);

  // --- LOOP INFINITO (LÓGICA DE RESET) ---
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    // Timeout inicial para garantir layout pronto
    const initTimeout = window.setTimeout(() => {
        if (container.scrollLeft === 0) {
            container.scrollLeft = ORIGINAL_SET_WIDTH;
        }
    }, 100);

    const handleScroll = () => {
        if (!container) return;
        const scrollLeft = container.scrollLeft;
        
        // Reset imperceptível (Jump cut)
        if (scrollLeft >= ORIGINAL_SET_WIDTH * 2) {
            container.style.scrollBehavior = 'auto'; 
            container.scrollLeft = scrollLeft - ORIGINAL_SET_WIDTH;
            // Restaura smooth scroll no próximo frame
            requestAnimationFrame(() => { if(container) container.style.scrollBehavior = 'smooth'; });
        } 
        else if (scrollLeft <= 50) { 
            container.style.scrollBehavior = 'auto';
            container.scrollLeft = scrollLeft + ORIGINAL_SET_WIDTH;
             requestAnimationFrame(() => { if(container) container.style.scrollBehavior = 'smooth'; });
        }
    };

    container.addEventListener('scroll', handleScroll, { passive: true });
    
    return () => {
        container.removeEventListener('scroll', handleScroll);
        window.clearTimeout(initTimeout);
    };
  }, [ORIGINAL_SET_WIDTH]);

  // --- INTERSECTION OBSERVER OTIMIZADO ---
  useEffect(() => {
    const options = {
      root: scrollContainerRef.current,
      threshold: 0.6, 
      rootMargin: "0px" 
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('data-unique-id');
          if (id) setActiveVideoId(id);
        }
      });
    }, options);

    // Seleciona elementos apenas após renderização
    const timeout = window.setTimeout(() => {
        const cards = document.querySelectorAll('.video-card-item');
        cards.forEach(card => observer.observe(card));
    }, 500);

    return () => {
        observer.disconnect();
        window.clearTimeout(timeout);
    };
  }, [videos]);

  return (
    <section id="teaser" className="py-20 md:py-24 bg-[#010101] border-t border-white/5 relative overflow-hidden font-sans group/section transform-gpu will-change-transform">
      
      <div className="absolute inset-0 bg-gradient-to-t from-[#010101] via-transparent to-[#010101] pointer-events-none"></div>

      <div className="container mx-auto px-4 relative z-20">
        
        <div className="flex flex-col md:flex-row items-end justify-between gap-6 mb-12 border-b border-white/5 pb-6">
            <div className="w-full max-w-4xl">
                <div className="flex items-center gap-3 mb-4">
                   <div className="flex items-center gap-2 px-3 py-1 bg-red-900/10 border border-red-500/20 text-red-500 text-[10px] font-black uppercase tracking-[0.2em] rounded-sm">
                      <Radio size={12} /> Live Feed • Câmera 0{Math.floor(Math.random() * 9) + 1}
                   </div>
                   <div className="flex items-center gap-1 text-[10px] text-gray-500 font-mono">
                      <Eye size={12} /> 15k+ Watching
                   </div>
                </div>
                
                <h2 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tighter leading-none mb-4 drop-shadow-lg">
                    Interceptação <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-brand-red to-white">Global</span>
                </h2>

                <div className="relative bg-[#080808] border-l-4 border-brand-red pl-6 py-2 rounded-r-lg max-w-3xl">
                    <p className="text-gray-300 text-sm md:text-lg leading-relaxed font-medium">
                        Acesso direto a feeds ocultos. <span className="text-white font-bold">O que as redes sociais apagam</span>, nós arquivamos em tempo real.
                    </p>
                </div>
            </div>
        </div>

        {/* --- CARROSSEL DE VÍDEOS --- */}
        <div className="relative w-full overflow-hidden">
            <div className="absolute top-0 left-0 w-8 md:w-32 h-full bg-gradient-to-r from-[#010101] to-transparent z-10 pointer-events-none"></div>
            <div className="absolute top-0 right-0 w-8 md:w-32 h-full bg-gradient-to-l from-[#010101] to-transparent z-10 pointer-events-none"></div>

            <div 
                ref={scrollContainerRef}
                className="flex gap-6 overflow-x-auto snap-x snap-mandatory py-6 no-scrollbar touch-pan-x will-change-scroll-position"
                style={{
                    paddingLeft: 'calc(50vw - 140px)', 
                    paddingRight: 'calc(50vw - 140px)',
                    scrollBehavior: 'smooth', 
                    WebkitOverflowScrolling: 'touch'
                }}
            >
                {videos.map((video) => {
                    const isActive = activeVideoId === video.uniqueId;
                    
                    return (
                    <div 
                        key={video.uniqueId} 
                        data-unique-id={video.uniqueId}
                        className={`video-card-item relative shrink-0 snap-center transition-all duration-500 flex flex-col items-center justify-center transform-gpu
                            ${isActive ? 'z-20 opacity-100 scale-100' : 'opacity-40 grayscale scale-95'}
                        `}
                        style={{ width: '280px' }} 
                    >
                        <div className={`w-full aspect-[9/16] relative bg-[#111] rounded-lg overflow-hidden border border-white/10 ${isActive ? 'border-brand-red/30 shadow-[0_0_30px_rgba(220,38,38,0.1)]' : ''}`}>
                            
                            <div className="absolute inset-0 bg-[#050505]"></div>
                            
                            <div className="absolute inset-0">
                                <video
                                    ref={(el) => { if(el) videoRefs.current[video.uniqueId] = el; }} 
                                    src={video.videoSrc}
                                    className="absolute inset-0 w-full h-full object-cover"
                                    muted
                                    loop
                                    playsInline
                                    webkit-playsinline="true"
                                    preload="none" 
                                    style={{ display: isActive ? 'block' : 'none' }}
                                />
                                <div className="absolute inset-0 bg-gradient-to-b from-black/10 to-black/60 pointer-events-none"></div>
                            </div>

                            <div className="absolute inset-0 z-30 p-3 flex flex-col justify-between pointer-events-none">
                                <div className="flex justify-between items-start">
                                    <div className="flex flex-col gap-1">
                                        {isActive ? (
                                            <div className="bg-brand-red text-white text-[9px] font-black uppercase px-2 py-0.5 rounded-[2px] flex items-center gap-1 w-fit shadow-lg animate-pulse">
                                                REC
                                            </div>
                                        ) : (
                                            <div className="bg-gray-800/80 text-gray-400 text-[9px] font-bold uppercase px-2 py-0.5 rounded-[2px]">PAUSED</div>
                                        )}
                                    </div>
                                    <div className="flex items-center gap-2 bg-black/40 px-2 py-1 rounded border border-white/5 backdrop-blur-sm">
                                         <Battery size={10} className="text-white" />
                                         <span className="text-[9px] font-mono text-white/80">100%</span>
                                    </div>
                                </div>
                                
                                <div>
                                    <div className="flex items-end justify-between mb-2">
                                        <div className="space-y-1">
                                            <div className={`flex items-center gap-1.5 font-bold text-[10px] uppercase tracking-widest drop-shadow-md bg-black/60 px-2 py-1 rounded backdrop-blur-md border border-white/10 ${isActive ? 'text-brand-red border-brand-red/30' : 'text-gray-500'}`}>
                                                <AlertTriangle size={10} /> {video.source}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            {/* stopPropagation no clique é crucial para evitar serialização do evento por trackers */}
                            <a 
                                href="#pricing" 
                                onClick={(e) => e.stopPropagation()} 
                                className="absolute inset-0 z-40" 
                                aria-label="Ver vídeo"
                            ></a>

                        </div>
                    </div>
                )})}
            </div>
        </div>
        
        <div className="max-w-6xl mx-auto mt-8 px-4">
             <div className="flex justify-center">
                 <div className="inline-flex items-center gap-2 bg-black px-4 py-1 rounded-full border border-white/10 text-[10px] font-mono text-gray-600">
                     <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
                     SYSTEM_LOG: Conexão Estável.
                 </div>
             </div>
        </div>

      </div>
    </section>
  );
};

export default VideoTeaser;