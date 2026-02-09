import React from 'react';
import { Check, X, Crown, Download, Tv, Smartphone, Calculator, ArrowRight, Layers, Star, AlertTriangle, Clock, Gem, Infinity, Ghost } from 'lucide-react';
import { trackInitiateCheckout } from './Pixel'; // Importando a função de rastreamento do Facebook

// --- CONFIGURAÇÃO DOS LINKS DE CHECKOUT ---
const CHECKOUT_URLS = {
  silver: "https://www.ggcheckout.com/checkout/v2/YX9TLYrXjCWDvqHPden0", // Link Plano Mensal (Atualizado)
  gold: "https://www.ggcheckout.com/checkout/v2/3WBo1WUqODlaG7sXJsAH", // Link Plano Trimestral
  black: "https://www.ggcheckout.com/checkout/v2/8zSbUcBhV6sZcXlOjukr" // Link Plano Vitalício
};

// --- FUNÇÃO BLINDADA DE RASTREAMENTO (UTM + IP Persistence) ---
const getOptimizedCheckoutUrl = (baseUrl: string) => {
  if (typeof window === 'undefined') return baseUrl;
  
  try {
      const currentUrlParams = new URLSearchParams(window.location.search);
      const checkoutUrl = new URL(baseUrl);
      
      // Mescla os parâmetros atuais (origem do tráfego) com o link de checkout
      currentUrlParams.forEach((value, key) => {
          // Evita duplicatas se o link já tiver o parametro
          if (!checkoutUrl.searchParams.has(key)) {
              checkoutUrl.searchParams.append(key, value);
          }
      });
      
      return checkoutUrl.toString();
  } catch (e) {
      return baseUrl; // Fallback seguro
  }
};

const Pricing: React.FC = () => {
  // REMOVIDO: useState para hover. Isso causava re-renders pesados no mobile ao scrollar.
  // SUBSTITUÍDO POR: CSS Puro (group-hover)

  // Data atual para escassez realista
  const today = new Date().toLocaleDateString('pt-BR', { day: '2-digit', month: 'long' });

  // Função NATIVA e SEGURA de compra
  const handleBuy = (e: React.MouseEvent<HTMLAnchorElement>) => {
    // 1. STOP PROPAGATION (CRÍTICO)
    e.stopPropagation();
    if (e.nativeEvent) e.nativeEvent.stopImmediatePropagation();

    // 2. Dispara o Pixel de Rastreamento
    trackInitiateCheckout();
  };

  return (
    <section id="pricing" className="py-24 md:py-36 bg-[#020202] relative overflow-hidden font-sans selection:bg-brand-red selection:text-white">
      
      {/* --- Ambient Atmosphere --- */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] pointer-events-none mix-blend-overlay"></div>
      
      {/* Lights */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-brand-red/5 blur-[150px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-blue-900/5 blur-[150px] rounded-full pointer-events-none"></div>

      <div className="container mx-auto px-4 relative z-10">
        
        {/* --- Header com Escassez Realista --- */}
        <div className="text-center max-w-4xl mx-auto mb-16 md:mb-24">
          
          {/* Banner de Urgência */}
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-lg border border-red-500/30 bg-red-500/10 text-brand-red text-xs md:text-sm font-black uppercase tracking-widest mb-8 animate-pulse shadow-[0_0_20px_rgba(220,38,38,0.2)]">
             <Clock size={16} /> 
             <span>Oferta Relâmpago: Válida somente até {today}</span>
          </div>

          <h2 className="text-4xl md:text-7xl font-black text-white uppercase tracking-tighter leading-[0.9] mb-8 drop-shadow-2xl">
            Acesso Liberado <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-500 via-white to-gray-600">Preço de Custo</span>
          </h2>
          <p className="text-gray-400 text-sm md:text-lg font-medium max-w-2xl mx-auto leading-relaxed">
            Estamos liberando as últimas <span className="text-white font-bold">14 vagas</span> do lote promocional de hoje. 
            Preços reduzidos drasticamente para novos membros.
          </p>
        </div>

        {/* --- Pricing Grid (Spotlight Mode via CSS) --- */}
        {/* 'group/grid' controla o efeito de foco sem JavaScript */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto items-center [perspective:1000px] group/grid">
          
          {/* ================= PLANO 1: MENSAL ================= */}
          <div className="relative h-full transition-all duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] group-hover/grid:scale-95 group-hover/grid:opacity-40 group-hover/grid:blur-[2px] group-hover/grid:grayscale-[0.5] hover:!scale-100 hover:!opacity-100 hover:!blur-0 hover:!grayscale-0 z-10 hover:z-20">
             <div className="h-full bg-[#050505] rounded-3xl border border-white/10 p-8 flex flex-col relative overflow-hidden transition-all duration-500 hover:border-white/20 hover:bg-[#0a0a0a] group/card">
                
                <div className="mb-8 relative z-10">
                    <div className="flex items-center justify-between mb-4">
                        <div className="p-3 rounded-xl bg-white/5 border border-white/5 text-gray-400">
                            <Layers size={20} />
                        </div>
                        <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500 bg-white/5 border border-white/5 px-3 py-1 rounded-full">Teste</span>
                    </div>
                    
                    <div className="text-left mb-2">
                        <span className="text-xs text-gray-600 line-through block mb-1">De R$ 29,90</span>
                        <h3 className="text-2xl font-bold text-gray-200 group-hover/card:text-white transition-colors">Mensal Silver</h3>
                    </div>

                    <div className="flex items-baseline gap-1">
                        <span className="text-sm text-gray-500 font-medium">R$</span>
                        <span className="text-5xl font-black text-white tracking-tighter">11</span>
                        <span className="text-xl font-bold text-gray-400">,90</span>
                        <span className="text-xs text-gray-500 font-medium">/mês</span>
                    </div>
                </div>

                <div className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mb-8"></div>

                <ul className="space-y-5 mb-10 flex-1">
                    <Feature text="Acesso Ilimitado" active={true} />
                    <Feature text="Qualidade Full HD" active={true} />
                    <Feature text="1 Tela Simultânea" active={true} />
                    <Feature text="Downloads Liberados" active={false} />
                    <Feature text="Grupo VIP Secreto" active={false} />
                </ul>

                <a 
                    href={getOptimizedCheckoutUrl(CHECKOUT_URLS.silver)}
                    onClick={handleBuy}
                    className="group/btn relative w-full py-4 rounded-xl border border-white/10 bg-transparent text-gray-300 font-bold text-xs uppercase tracking-[0.2em] overflow-hidden transition-all duration-300 hover:border-white active:scale-[0.98] flex items-center justify-center cursor-pointer"
                >
                    <span className="relative z-10 group-hover/btn:text-white transition-colors flex items-center justify-center gap-2">
                        Assinar Mensal
                    </span>
                </a>
             </div>
          </div>

          {/* ================= PLANO 2: TRIMESTRAL (Gold) ================= */}
          <div className="relative transition-all duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] scale-100 md:scale-105 group-hover/grid:scale-95 group-hover/grid:opacity-40 group-hover/grid:blur-[2px] group-hover/grid:grayscale-[0.5] hover:!scale-105 hover:!opacity-100 hover:!blur-0 hover:!grayscale-0 z-20 hover:z-30">
             <div className="absolute -top-5 inset-x-0 flex justify-center z-50">
                <div className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-black text-[10px] font-black uppercase tracking-widest px-4 py-1.5 rounded-full shadow-[0_0_20px_rgba(234,179,8,0.6)] flex items-center gap-2 border border-yellow-200/50 ring-4 ring-[#020202]">
                    <Star size={10} fill="black" /> Melhor Custo-Benefício
                </div>
             </div>

             <div className="absolute inset-0 bg-gradient-to-b from-yellow-600/20 via-transparent to-transparent rounded-3xl blur-2xl opacity-0 hover:opacity-100 transition-opacity duration-700"></div>
             
             <div className="h-full bg-gradient-to-b from-[#0f0e0a] to-[#050500] rounded-3xl border border-yellow-500/30 p-8 pt-10 flex flex-col relative overflow-hidden transition-all duration-500 hover:border-yellow-500/60 shadow-2xl group/card">
                
                <div className="mb-8 relative z-10">
                    <div className="flex items-center justify-between mb-4">
                        <div className="p-3 rounded-xl bg-yellow-500/10 border border-yellow-500/20 text-yellow-500 shadow-[0_0_15px_rgba(234,179,8,0.1)]">
                            <Gem size={20} />
                        </div>
                        <div className="text-right">
                             <span className="block text-[10px] text-gray-500 line-through">De R$ 89,90</span>
                             <span className="text-[10px] font-bold uppercase tracking-widest text-green-500 bg-green-500/10 px-2 py-0.5 rounded border border-green-500/20">78% OFF</span>
                        </div>
                    </div>
                    
                    <h3 className="text-2xl font-bold text-white mb-2">Trimestral Gold</h3>
                    <div className="flex items-baseline gap-1">
                        <span className="text-sm text-gray-500 font-medium">R$</span>
                        <span className="text-6xl font-black text-yellow-500 tracking-tighter drop-shadow-sm">19</span>
                        <span className="text-xl font-bold text-gray-400">,90</span>
                    </div>
                    
                    {/* Math Box */}
                    <div className="mt-4 bg-yellow-500/5 border border-yellow-500/10 rounded-lg p-3 flex items-center gap-3">
                        <div className="bg-yellow-500/10 p-2 rounded text-yellow-500 shrink-0">
                            <Calculator size={14} />
                        </div>
                        <div className="text-xs text-gray-400 leading-snug">
                            Equivale a <span className="text-white font-bold">R$ 6,63/mês</span>. <br/>
                            <span className="text-yellow-500 font-bold">O preço de um cafézinho.</span>
                        </div>
                    </div>
                </div>

                <ul className="space-y-5 mb-10 flex-1">
                    <Feature text="Acesso Ilimitado" active={true} highlight />
                    <Feature text="Downloads Liberados" active={true} highlight icon={<Download size={12}/>} />
                    <Feature text="2 Telas Simultâneas" active={true} highlight icon={<Tv size={12}/>} />
                    <Feature text="Qualidade 4K Ultra HD" active={true} highlight />
                    <Feature text="App Mobile (Secreto)" active={true} highlight icon={<Smartphone size={12}/>} />
                </ul>

                <a 
                    href={getOptimizedCheckoutUrl(CHECKOUT_URLS.gold)}
                    onClick={handleBuy}
                    className="group/btn relative w-full py-4 rounded-xl bg-gradient-to-r from-yellow-600 to-yellow-500 text-black font-black text-xs uppercase tracking-[0.2em] shadow-[0_0_20px_-5px_rgba(234,179,8,0.4)] hover:shadow-[0_0_40px_-5px_rgba(234,179,8,0.7)] transition-all duration-300 hover:-translate-y-1 active:scale-[0.98] overflow-hidden border border-yellow-400/20 flex items-center justify-center cursor-pointer"
                >
                    <span className="relative z-10 flex items-center justify-center gap-2">
                        Quero o Plano Gold <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform duration-300"/>
                    </span>
                    <div className="absolute inset-0 bg-white/40 -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700 ease-in-out skew-x-12"></div>
                </a>
             </div>
          </div>

          {/* ================= PLANO 3: VITALÍCIO (Black) ================= */}
          <div className="relative h-full transition-all duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] group-hover/grid:scale-95 group-hover/grid:opacity-40 group-hover/grid:blur-[2px] group-hover/grid:grayscale-[0.5] hover:!scale-100 hover:!opacity-100 hover:!blur-0 hover:!grayscale-0 z-10 hover:z-20">
             {/* Red Neon Pulse */}
             <div className="absolute -inset-[1px] bg-gradient-to-b from-brand-red via-red-900 to-brand-red rounded-3xl opacity-50 hover:opacity-100 blur-sm transition-opacity duration-500 animate-pulse-slow"></div>
             
             <div className="h-full bg-[#030000] rounded-3xl border border-brand-red/50 p-8 flex flex-col relative overflow-hidden transition-all duration-300 group/card">
                
                {/* Scarcity Badge */}
                <div className="absolute top-0 right-0 z-20">
                    <div className="bg-gradient-to-bl from-brand-red to-[#8a0000] text-white text-[10px] font-black uppercase tracking-widest px-4 py-2 rounded-bl-2xl border-b border-l border-white/10 shadow-[0_5px_20px_rgba(220,38,38,0.4)] flex items-center gap-2">
                        <AlertTriangle size={10} className="animate-pulse" />
                        ÚLTIMAS VAGAS
                    </div>
                </div>

                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20 mix-blend-overlay"></div>

                <div className="mb-8 relative z-10 mt-6">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="p-3 rounded-xl bg-brand-red text-white shadow-[0_0_20px_rgba(220,38,38,0.6)]">
                            <Crown size={20} fill="currentColor" />
                        </div>
                        <h3 className="text-xl font-black text-white uppercase tracking-wider italic">Vitalício Black</h3>
                    </div>
                    
                    <div className="flex flex-col">
                        {/* Anchor Price Massivo */}
                        <span className="text-xs text-gray-500 line-through decoration-brand-red/50 decoration-2">Valor Real: R$ 297,00</span>
                        
                        <div className="flex items-baseline gap-1 mt-1">
                            <span className="text-sm text-gray-500 font-medium">Taxa Única de</span>
                            <span className="text-6xl font-black text-white tracking-tighter drop-shadow-[0_0_15px_rgba(220,38,38,0.5)]">27</span>
                            <span className="text-sm text-gray-500 font-medium">,00</span>
                        </div>
                    </div>
                    
                    <div className="mt-4 flex items-center gap-2 text-[10px] font-bold text-gray-300 uppercase tracking-widest bg-white/5 w-fit px-3 py-1.5 rounded border border-white/10">
                        <Infinity size={12} className="text-brand-red" /> Pague 1x • Acesso Eterno
                    </div>
                </div>

                <div className="w-full h-px bg-gradient-to-r from-transparent via-brand-red/50 to-transparent mb-8"></div>

                <ul className="space-y-5 mb-10 flex-1 relative z-10">
                    <Feature text="Acesso Vitalício Garantido" active={true} special icon={<Crown size={12} fill="currentColor"/>} />
                    <Feature text="4 Telas Simultâneas" active={true} special />
                    <Feature text="Downloads Ilimitados" active={true} special />
                    <Feature text="Painel de Pedidos (Request)" active={true} special />
                    <Feature text="Grupo Secreto (Vazamentos)" active={true} special />
                    <Feature text="Acervo Oculto (Conteúdo Deletado)" active={true} special icon={<Ghost size={12} />} />
                </ul>

                <a 
                    href={getOptimizedCheckoutUrl(CHECKOUT_URLS.black)}
                    onClick={handleBuy}
                    className="group/btn relative w-full py-5 rounded-xl bg-[#ff0000] text-white font-black text-xs uppercase tracking-[0.2em] shadow-[0_0_30px_-5px_rgba(220,38,38,0.6)] hover:shadow-[0_0_60px_-5px_rgba(220,38,38,0.8)] transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02] active:scale-[0.98] overflow-hidden border border-white/10 flex items-center justify-center cursor-pointer"
                >
                    <span className="relative z-10 flex items-center justify-center gap-3">
                        Garantir Acesso Black <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform duration-300"/>
                    </span>
                    <div className="absolute top-0 -left-[100%] w-full h-full bg-gradient-to-r from-transparent via-white/25 to-transparent skew-x-12 animate-shine"></div>
                </a>
             </div>
          </div>

        </div>
        
        {/* --- Footer / Trust --- */}
        <div className="max-w-3xl mx-auto mt-20 text-center animate-slideUp opacity-0" style={{ animationDelay: '0.3s', animationFillMode: 'forwards' }}>
            <p className="text-gray-500 text-xs mb-4 px-4 leading-relaxed">
                *Oferta de lançamento por tempo limitado. O preço voltará ao valor original de R$ 297,00 assim que o cronômetro zerar.
            </p>
            <div className="flex flex-col md:flex-row items-center justify-center gap-3 md:gap-6 p-4 md:px-8 md:py-4 mx-4 md:mx-auto rounded-2xl bg-[#0a0a0a] border border-white/5 text-gray-500 text-xs font-medium shadow-2xl md:inline-flex">
                <span className="flex items-center gap-2">
                    <Check size={14} className="text-green-500 shrink-0" /> Entrega Automática
                </span>
                
                {/* Separator only visible on Desktop */}
                <span className="hidden md:block w-px h-3 bg-white/10"></span>
                
                <span className="flex items-center gap-2">
                    <Check size={14} className="text-green-500 shrink-0" /> Compra Discreta
                </span>
                
                {/* Separator only visible on Desktop */}
                <span className="hidden md:block w-px h-3 bg-white/10"></span>
                
                <span className="flex items-center gap-2">
                    <Check size={14} className="text-green-500 shrink-0" /> Garantia de 7 Dias
                </span>
            </div>
        </div>

      </div>
    </section>
  );
};

// --- Sub-Component: Feature Item ---
const Feature = ({ text, active, highlight, special, icon }: { text: string, active: boolean, highlight?: boolean, special?: boolean, icon?: React.ReactNode }) => (
    <li className={`flex items-center gap-4 text-sm group transition-all duration-300 ${active ? 'opacity-100 translate-x-0' : 'opacity-40 translate-x-1'}`}>
        {active ? (
            <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
                special ? 'bg-brand-red text-white shadow-[0_0_15px_rgba(220,38,38,0.5)] scale-110' : 
                highlight ? 'bg-yellow-500 text-black shadow-[0_0_10px_rgba(234,179,8,0.3)]' : 
                'bg-white/10 text-white'
            }`}>
                {icon ? icon : <Check size={12} strokeWidth={4} />}
            </div>
        ) : (
            <div className="w-6 h-6 rounded-full bg-white/5 flex items-center justify-center shrink-0 border border-white/5 grayscale">
                <X size={12} className="text-gray-600" />
            </div>
        )}
        <span className={`font-medium tracking-wide transition-colors duration-300 ${
            special ? 'text-white font-bold drop-shadow-sm' : 
            highlight ? 'text-gray-100' : 
            'text-gray-400 group-hover:text-gray-300'
        } ${!active && 'line-through decoration-gray-800'}`}>
            {text}
        </span>
    </li>
);

export default Pricing;