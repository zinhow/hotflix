import React from 'react';
import { Database, Zap, Shield, Smartphone, Cpu, Server, Wifi, Globe2 } from 'lucide-react';

const ValueStack: React.FC = () => {
  return (
    <section id="features" className="py-24 bg-[#030303] relative overflow-hidden border-t border-white/5 scroll-mt-28">
      {/* Tech Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(20,20,20,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(20,20,20,0.5)_1px,transparent_1px)] bg-[size:50px_50px] opacity-20 pointer-events-none"></div>
      
      {/* Glowing Orbs */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-brand-red/5 rounded-full blur-[150px] pointer-events-none"></div>
      
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        
        <div className="max-w-4xl mx-auto text-center mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-brand-red/30 bg-brand-red/10 text-brand-red text-xs font-bold uppercase tracking-widest mb-6 animate-pulse">
             <Cpu size={14} /> Infraestrutura de Elite
          </div>
          <h2 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tighter leading-none">
            Não é apenas um site.<br />
            É uma <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-red to-purple-600">Superestrutura de Guerra</span>.
          </h2>
          <p className="text-gray-400 text-lg md:text-xl font-medium leading-relaxed max-w-3xl mx-auto">
            Esqueça Google Drive e grupos de Telegram que caem toda semana. 
            Investimos <span className="text-white font-bold">milhões em tecnologia</span> para criar a plataforma definitiva, incopiável e inderrubável.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-7xl mx-auto">
          
          {/* Main Feature - Large (2.1 Billion Files) */}
          <div className="md:col-span-2 relative group overflow-hidden rounded-3xl bg-[#0a0a0a] border border-white/10 hover:border-brand-red/50 transition-colors duration-500">
             <div className="absolute inset-0 bg-gradient-to-br from-brand-red/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
             
             {/* Tech Decoration */}
             <div className="absolute top-4 right-4 flex gap-1">
                <div className="w-1 h-1 bg-white/20 rounded-full"></div>
                <div className="w-1 h-1 bg-white/20 rounded-full"></div>
                <div className="w-1 h-1 bg-white/20 rounded-full"></div>
             </div>

             <div className="p-8 md:p-12 relative z-10 flex flex-col md:flex-row items-start md:items-center gap-8">
                <div className="w-20 h-20 rounded-2xl bg-brand-red/10 flex items-center justify-center text-brand-red shrink-0 border border-brand-red/20 shadow-[0_0_30px_rgba(255,0,0,0.1)]">
                   <Database size={40} />
                </div>
                <div>
                   <h3 className="text-2xl font-bold text-white mb-3">2.1 Bilhões de Arquivos (AI Powered)</h3>
                   <p className="text-gray-400 text-base leading-relaxed">
                      Nosso crawler de Inteligência Artificial varre a internet profunda 24h por dia. 
                      Indexamos conteúdo do OnlyFans, Privacy, Telegram e Patreon em tempo real. 
                      <span className="text-gray-300 font-bold block mt-2 border-l-2 border-brand-red pl-3">Se vazou, está aqui em menos de 5 minutos.</span>
                   </p>
                </div>
             </div>
          </div>

          {/* Feature 2 - Tall (Offshore Security) */}
          <div className="md:row-span-2 relative group overflow-hidden rounded-3xl bg-[#0a0a0a] border border-white/10 hover:border-blue-500/50 transition-colors duration-500 flex flex-col">
             <div className="absolute inset-0 bg-gradient-to-b from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
             <div className="p-8 md:p-10 flex-1 relative z-10">
                <div className="w-14 h-14 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-500 mb-6 border border-blue-500/20">
                   <Server size={28} />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">Blindagem Offshore</h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-6">
                   Nossos servidores físicos estão localizados em um bunker na Islândia, fora da jurisdição brasileira. Seus dados nunca tocam o solo nacional.
                </p>
                <ul className="space-y-4 border-t border-white/5 pt-6">
                   <li className="flex items-center gap-3 text-sm text-gray-300 font-medium">
                      <Shield size={16} className="text-blue-500" /> Dados Criptografados (AES-256)
                   </li>
                   <li className="flex items-center gap-3 text-sm text-gray-300 font-medium">
                      <Shield size={16} className="text-blue-500" /> Sem Logs de Acesso
                   </li>
                   <li className="flex items-center gap-3 text-sm text-gray-300 font-medium">
                      <Shield size={16} className="text-blue-500" /> DMCA Ignored (Anti-Queda)
                   </li>
                </ul>
             </div>
          </div>

           {/* Feature 3 (Speed) */}
           <div className="relative group overflow-hidden rounded-3xl bg-[#0a0a0a] border border-white/10 hover:border-yellow-500/50 transition-colors duration-500">
             <div className="p-8 relative z-10">
                <div className="flex items-center gap-4 mb-4">
                   <div className="w-12 h-12 rounded-xl bg-yellow-500/10 flex items-center justify-center text-yellow-500 border border-yellow-500/20">
                      <Zap size={24} fill="currentColor" />
                   </div>
                   <h3 className="text-xl font-bold text-white">Streaming Neural</h3>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed">
                   Tecnologia HLS (Adaptive Bitrate) usada pela Netflix. O vídeo ajusta a qualidade automaticamente para sua internet. 
                   <span className="text-yellow-500/80 block mt-1 font-mono text-xs">BUFFERING: 0.0%</span>
                </p>
             </div>
          </div>

          {/* Feature 4 (App) */}
          <div className="relative group overflow-hidden rounded-3xl bg-[#0a0a0a] border border-white/10 hover:border-purple-500/50 transition-colors duration-500">
             <div className="p-8 relative z-10">
                <div className="flex items-center gap-4 mb-4">
                   <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-500 border border-purple-500/20">
                      <Smartphone size={24} />
                   </div>
                   <h3 className="text-xl font-bold text-white">Ecossistema Multi-Telas</h3>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed">
                   Comece no celular, termine na TV. App nativo que disfarça o ícone como "Calculadora" para máxima discrição.
                   <span className="text-purple-400/80 block mt-1 font-mono text-xs">iOS • ANDROID • SMART TV</span>
                </p>
             </div>
          </div>

        </div>
        
        {/* Status Bar */}
        <div className="max-w-7xl mx-auto mt-8 p-4 rounded-xl border border-white/5 bg-white/5 backdrop-blur-sm flex flex-wrap items-center justify-between gap-4 text-[10px] md:text-xs font-mono text-gray-500 uppercase tracking-wider">
           <div className="flex items-center gap-2 text-green-500">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
              All Systems Operational
           </div>
           <div className="flex items-center gap-6">
              <span className="flex items-center gap-2"><Wifi size={12} /> Latency: 14ms</span>
              <span className="flex items-center gap-2"><Globe2 size={12} /> Global CDN: Active (128 PoPs)</span>
           </div>
        </div>

      </div>
    </section>
  );
};

export default ValueStack;