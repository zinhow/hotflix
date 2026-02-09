import React from 'react';
import { Coins, Ghost, Zap, CheckCircle2 } from 'lucide-react';

const PainPoints: React.FC = () => {
  return (
    <section className="py-24 bg-black relative overflow-hidden">
      
      {/* Background Ambience */}
      <div className="absolute top-0 left-0 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] pointer-events-none"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-black via-[#050505] to-black pointer-events-none"></div>

      <div className="container mx-auto px-4 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tighter mb-6">
            Por que a <span className="text-brand-red">Hotflix</span> é Incomparável?
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-sm md:text-base font-medium leading-relaxed">
            Não somos apenas um "grupo de vazamento". Somos uma plataforma de tecnologia robusta construída sobre 3 pilares obsessivos:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
           
           {/* CARD 1: ECONOMIA (Gold) */}
           <div className="group relative bg-[#080808] border border-white/5 hover:border-yellow-500/50 rounded-2xl p-8 transition-all duration-500 hover:-translate-y-2 overflow-hidden shadow-2xl hover:shadow-yellow-900/10">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-yellow-500 to-transparent opacity-20 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="flex items-center gap-4 mb-6">
                 <div className="w-12 h-12 rounded-xl bg-yellow-500/10 flex items-center justify-center text-yellow-500 group-hover:scale-110 transition-transform duration-500 border border-yellow-500/20">
                    <Coins size={24} />
                 </div>
                 <h3 className="text-xl font-bold text-white uppercase tracking-wide">O Fim das Assinaturas</h3>
              </div>

              <p className="text-gray-400 text-sm leading-relaxed mb-8 border-b border-white/5 pb-8 min-h-[80px]">
                 Se você assinasse apenas as Top 10 modelos do Brasil hoje, gastaria mais de <b className="text-white">R$ 490,00 todo mês</b>. Aqui, você tem acesso a elas (e mais 50.000 outras) pelo valor de um lanche.
              </p>

              <ul className="space-y-4">
                 <li className="flex items-start gap-3 text-sm text-gray-300">
                    <CheckCircle2 size={16} className="text-yellow-500 mt-0.5 shrink-0" />
                    <span>Economia anual de <b>R$ 5.000+</b></span>
                 </li>
                 <li className="flex items-start gap-3 text-sm text-gray-300">
                    <CheckCircle2 size={16} className="text-yellow-500 mt-0.5 shrink-0" />
                    <span>Acesso a conteúdos já deletados/banidos</span>
                 </li>
                 <li className="flex items-start gap-3 text-sm text-gray-300">
                    <CheckCircle2 size={16} className="text-yellow-500 mt-0.5 shrink-0" />
                    <span>Sem renovação automática no cartão</span>
                 </li>
              </ul>
           </div>
           
           {/* CARD 2: PRIVACIDADE (Cyan/Blue) */}
           <div className="group relative bg-[#080808] border border-white/5 hover:border-cyan-500/50 rounded-2xl p-8 transition-all duration-500 hover:-translate-y-2 overflow-hidden shadow-2xl hover:shadow-cyan-900/10">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-20 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="flex items-center gap-4 mb-6">
                 <div className="w-12 h-12 rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-400 group-hover:scale-110 transition-transform duration-500 border border-cyan-500/20">
                    <Ghost size={24} />
                 </div>
                 <h3 className="text-xl font-bold text-white uppercase tracking-wide">Anonimato Militar</h3>
              </div>

              <p className="text-gray-400 text-sm leading-relaxed mb-8 border-b border-white/5 pb-8 min-h-[80px]">
                 Sua esposa, namorada ou gerente do banco <b>nunca saberão</b>. Utilizamos gateways de pagamento internacionais que mascaram a compra na fatura como "PLT Digital" ou "Eduzz".
              </p>

              <ul className="space-y-4">
                 <li className="flex items-start gap-3 text-sm text-gray-300">
                    <CheckCircle2 size={16} className="text-cyan-400 mt-0.5 shrink-0" />
                    <span>Fatura 100% Genérica e Discreta</span>
                 </li>
                 <li className="flex items-start gap-3 text-sm text-gray-300">
                    <CheckCircle2 size={16} className="text-cyan-400 mt-0.5 shrink-0" />
                    <span>Zero logs de acesso (No-Log Policy)</span>
                 </li>
                 <li className="flex items-start gap-3 text-sm text-gray-300">
                    <CheckCircle2 size={16} className="text-cyan-400 mt-0.5 shrink-0" />
                    <span>Ambiente criptografado (SSL 256-bit)</span>
                 </li>
              </ul>
           </div>

           {/* CARD 3: USABILIDADE (Red) */}
           <div className="group relative bg-[#080808] border border-white/5 hover:border-brand-red/50 rounded-2xl p-8 transition-all duration-500 hover:-translate-y-2 overflow-hidden shadow-2xl hover:shadow-red-900/10">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-brand-red to-transparent opacity-20 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="flex items-center gap-4 mb-6">
                 <div className="w-12 h-12 rounded-xl bg-brand-red/10 flex items-center justify-center text-brand-red group-hover:scale-110 transition-transform duration-500 border border-brand-red/20">
                    <Zap size={24} fill="currentColor" />
                 </div>
                 <h3 className="text-xl font-bold text-white uppercase tracking-wide">Experiência Premium</h3>
              </div>

              <p className="text-gray-400 text-sm leading-relaxed mb-8 border-b border-white/5 pb-8 min-h-[80px]">
                 Cansado de sites gratuitos cheios de pop-ups, vírus e vídeos que travam? A Hotflix foi feita para homens exigentes. Clique, assista e baixe com a velocidade de um foguete.
              </p>

              <ul className="space-y-4">
                 <li className="flex items-start gap-3 text-sm text-gray-300">
                    <CheckCircle2 size={16} className="text-brand-red mt-0.5 shrink-0" />
                    <span>Zero Anúncios (Ad-Free Experience)</span>
                 </li>
                 <li className="flex items-start gap-3 text-sm text-gray-300">
                    <CheckCircle2 size={16} className="text-brand-red mt-0.5 shrink-0" />
                    <span>Player 4K Nativo (Sem travamentos)</span>
                 </li>
                 <li className="flex items-start gap-3 text-sm text-gray-300">
                    <CheckCircle2 size={16} className="text-brand-red mt-0.5 shrink-0" />
                    <span>Download Liberado de Tudo</span>
                 </li>
              </ul>
           </div>

        </div>
      </div>
    </section>
  );
};

export default PainPoints;