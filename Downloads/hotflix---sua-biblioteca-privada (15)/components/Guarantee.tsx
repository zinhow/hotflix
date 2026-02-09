import React from 'react';
import { ShieldCheck, Lock, CheckCircle, FileCheck } from 'lucide-react';

const Guarantee: React.FC = () => {
  return (
    <section className="py-20 bg-[#050505] border-t border-white/5 relative">
      <div className="container mx-auto px-4">
        
        <div className="max-w-4xl mx-auto">
            {/* Main Certificate Card */}
            <div className="relative bg-[#080808] rounded-xl border border-white/10 p-8 md:p-12 overflow-hidden shadow-2xl">
                
                {/* Subtle Top Accent Line */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-brand-red to-transparent opacity-50"></div>
                
                <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12 relative z-10">
                    
                    {/* Left: The Seal (Professional & Trustworthy) */}
                    <div className="shrink-0">
                        <div className="relative w-32 h-32 md:w-36 md:h-36 flex items-center justify-center group">
                            {/* Outer Ring */}
                            <div className="absolute inset-0 rounded-full border border-dashed border-white/20 animate-[spin_20s_linear_infinite] group-hover:border-brand-red/40 transition-colors"></div>
                            <div className="absolute inset-2 rounded-full border border-white/5"></div>
                            
                            {/* Inner Circle */}
                            <div className="w-full h-full rounded-full bg-gradient-to-br from-[#151515] to-[#050505] border border-white/10 flex flex-col items-center justify-center shadow-[inset_0_2px_10px_rgba(0,0,0,0.5)]">
                                <span className="text-4xl md:text-5xl font-black text-white tracking-tighter">7</span>
                                <span className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.3em] mt-1">Dias</span>
                            </div>

                            {/* Verification Badge Icon */}
                            <div className="absolute -bottom-1 -right-1 bg-brand-red text-white p-2 rounded-full border-4 border-[#080808] shadow-lg">
                                <ShieldCheck size={18} fill="currentColor" className="text-white" />
                            </div>
                        </div>
                    </div>

                    {/* Right: The Promise */}
                    <div className="text-center md:text-left flex-1">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-white/5 border border-white/5 text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-4">
                            <FileCheck size={12} /> Garantia Incondicional
                        </div>
                        
                        <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
                            Risco Zero: <span className="text-gray-400">Teste por 7 dias</span>
                        </h2>
                        
                        <p className="text-gray-400 text-sm leading-relaxed mb-6 font-medium">
                            Nós removemos o peso da decisão das suas costas. Assine hoje e tenha acesso ilimitado. 
                            Se você não gostar do conteúdo, nós devolvemos <strong className="text-white">100% do seu dinheiro</strong>.
                            Sem perguntas, sem letras miúdas.
                        </p>

                        <div className="flex flex-wrap justify-center md:justify-start gap-x-6 gap-y-2 text-xs font-bold text-gray-500 uppercase tracking-wide">
                            <div className="flex items-center gap-2">
                                <CheckCircle size={14} className="text-green-500" /> Reembolso Automático
                            </div>
                            <div className="flex items-center gap-2">
                                <Lock size={14} className="text-gray-400" /> Processamento Seguro
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Guarantee;