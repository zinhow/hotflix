import React from 'react';
import { X, Check, ShieldAlert, ShieldCheck, Banknote, VenetianMask, SearchX, Search, AlertOctagon, MonitorPlay, HardDrive, FileWarning } from 'lucide-react';

const BeforeAfter: React.FC = () => {
  return (
    <section id="comparison" className="py-24 bg-[#050505] relative overflow-hidden border-t border-white/5 scroll-mt-20">
      
      {/* Dynamic Background */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
          <div className="absolute top-[20%] left-[10%] w-[30vw] h-[30vw] bg-red-900/5 rounded-full blur-[100px] animate-pulse-slow"></div>
          <div className="absolute bottom-[20%] right-[10%] w-[40vw] h-[40vw] bg-purple-900/5 rounded-full blur-[120px] animate-pulse-slow"></div>
      </div>

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-20">
            <div className="inline-block px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-xs font-bold tracking-widest uppercase text-gray-400 mb-6">
                Relatório de Inteligência
            </div>
            <h2 className="text-3xl md:text-5xl font-black text-white mb-6 uppercase tracking-tighter leading-none">
                Não jogue seu <br className="md:hidden" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-purple-600">Dinheiro no Lixo</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-sm md:text-lg leading-relaxed">
                A internet está cheia de amadores cobrando caro por conteúdo que deletam na semana seguinte. 
                <span className="text-white font-bold block mt-2">Veja a diferença brutal de nível:</span>
            </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16 max-w-6xl mx-auto relative items-stretch">
          
          {/* Central 'VS' Connector */}
          <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-30 w-16 h-16 bg-[#050505] border border-white/10 rounded-full items-center justify-center shadow-[0_0_30px_rgba(0,0,0,0.8)] ring-1 ring-white/5">
            <span className="text-xl font-black text-gray-700 italic pr-1">VS</span>
          </div>

          {/* LEFT SIDE: THE OLD WAY (Warning/Danger Theme) */}
          <div className="relative rounded-2xl bg-[#0a0505] border border-red-900/30 p-8 pt-12 overflow-hidden hover:border-red-900/50 transition-colors duration-500 group h-full">
            {/* Warning Tape Effect */}
            <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-red-900/50 via-red-600/50 to-red-900/50"></div>
            <div className="absolute -right-12 top-8 rotate-45 bg-red-900/20 text-red-700 text-[10px] font-bold py-1 px-12 border border-red-900/30 uppercase tracking-widest shadow-sm backdrop-blur-sm z-20">
                Alto Risco
            </div>

            <div className="mb-10 text-center relative z-10">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-900/10 text-red-600 mb-4 ring-1 ring-red-900/30 shadow-[0_0_20px_rgba(153,27,27,0.2)]">
                    <AlertOctagon size={32} />
                </div>
                <h3 className="text-2xl font-bold text-gray-300 uppercase tracking-wide">Método Amador</h3>
                <p className="text-xs text-red-500/80 font-mono mt-2 uppercase tracking-widest">Protocolo: Inseguro</p>
            </div>

            <div className="space-y-6 relative z-10">
                <BadPoint 
                    icon={<Banknote size={18} />}
                    title="Custo Insustentável"
                    desc="Assinar 5 modelos custa +R$ 300/mês. Em um ano você gasta o preço de uma moto em conteúdo que expira."
                />
                <BadPoint 
                    icon={<VenetianMask size={18} />}
                    title="Exposição Total"
                    desc="O nome 'OnlyFans' ou 'Privacy' aparece na fatura do cartão. Se sua esposa ou banco virem, acabou."
                />
                <BadPoint 
                    icon={<FileWarning size={18} />}
                    title="Links Quebrados"
                    desc="Você paga pelo Drive/Telegram e uma semana depois: 'Link indisponível'. O dono sumiu com seu dinheiro."
                />
                <BadPoint 
                    icon={<SearchX size={18} />}
                    title="Bagunça Absoluta"
                    desc="Milhares de arquivos soltos sem nome. Você perde horas procurando aquele vídeo específico e desiste."
                />
                 <BadPoint 
                    icon={<HardDrive size={18} />}
                    title="Armazenamento Local"
                    desc="Precisa baixar tudo pro seu PC/Celular. Ocupa espaço e se alguém pegar seu celular desbloqueado..."
                />
            </div>
          </div>

          {/* RIGHT SIDE: HOTFLIX (Premium/Safe Theme) */}
          <div className="relative rounded-2xl bg-[#080808] border border-brand-red/40 p-8 pt-12 overflow-visible hover:border-brand-red transition-colors duration-500 group h-full shadow-[0_0_50px_-20px_rgba(255,0,0,0.15)]">
            {/* Tech Header Effect */}
            <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-brand-red via-purple-600 to-brand-red animate-gradient-x rounded-t-2xl"></div>
            
            {/* Verified Badge */}
             <div className="absolute -right-12 top-8 rotate-45 bg-brand-red text-white text-[10px] font-bold py-1 px-12 uppercase tracking-widest shadow-[0_0_15px_rgba(255,0,0,0.4)] z-20">
                Aprovado
            </div>

            <div className="mb-10 text-center relative z-10">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-brand-red to-purple-700 text-white mb-4 shadow-[0_0_30px_rgba(255,0,0,0.3)] ring-1 ring-white/20">
                    <ShieldCheck size={32} />
                </div>
                <h3 className="text-2xl font-black text-white uppercase tracking-wide">Padrão Hotflix</h3>
                <p className="text-xs text-green-400 font-mono mt-2 uppercase tracking-widest flex items-center justify-center gap-2">
                    <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></span> Sistema Online
                </p>
            </div>

            <div className="space-y-4 relative z-10 perspective-1000">
                <GoodPoint 
                    index={0}
                    icon={<Check size={20} strokeWidth={4} />}
                    title="Economia Inteligente"
                    desc="Pague uma vez (valor de pizza) e tenha acesso vitalício a R$ 500.000 em conteúdo validado."
                />
                <GoodPoint 
                    index={1}
                    icon={<ShieldCheck size={20} strokeWidth={3} />}
                    title="Anonimato Fantasma"
                    desc="Fatura genérica (ex: 'PLT Digital'). Zero menção a conteúdo adulto. Privacidade blindada."
                />
                <GoodPoint 
                    index={2}
                    icon={<MonitorPlay size={20} strokeWidth={3} />}
                    title="Plataforma de Streaming"
                    desc="Player estilo Netflix. Navegue por capas, categorias e atrizes. Tudo roda liso em servidor privado."
                />
                <GoodPoint 
                    index={3}
                    icon={<Search size={20} strokeWidth={3} />}
                    title="Busca & Tags IA"
                    desc="Encontre exatamente o fetiche ou atriz que você quer em segundos. Tudo catalogado."
                />
                <GoodPoint 
                    index={4}
                    icon={<ShieldAlert size={20} strokeWidth={3} />}
                    title="Cloud Segura"
                    desc="Nada fica no seu dispositivo. Assista na nuvem. Fechou a aba? O histórico some."
                />
            </div>

            {/* Subtle Tech Overlay */}
            <div className="absolute bottom-4 right-4 text-[10px] font-mono text-white/10 pointer-events-none">
                SECURE_ENCLAVE_V.2.5
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

// Sub-components
const BadPoint = ({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) => (
    <div className="flex gap-4 opacity-50 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-300 p-2 rounded-lg hover:bg-red-900/10 border border-transparent hover:border-red-900/20">
        <div className="mt-1 text-red-800 shrink-0">
            {icon}
        </div>
        <div>
            <h4 className="text-red-900/70 font-bold text-sm uppercase tracking-wide line-through decoration-red-900/50 decoration-2">{title}</h4>
            <p className="text-xs text-gray-500 leading-relaxed mt-1 font-medium">{desc}</p>
        </div>
    </div>
);

// High-End Animated Component
const GoodPoint = ({ icon, title, desc, index }: { icon: React.ReactNode, title: string, desc: string, index: number }) => (
    <div 
        className="group relative flex gap-4 p-4 rounded-xl bg-gradient-to-b from-[#151515] to-[#0a0a0a] border border-white/5 hover:border-brand-red/40 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_10px_30px_-10px_rgba(220,38,38,0.3)] hover:bg-[#1a1a1a]"
        style={{
            animation: 'slideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards',
            animationDelay: `${index * 150}ms`,
            opacity: 0,
            transform: 'translateY(20px)'
        }}
    >
        {/* Glow Effect on Hover */}
        <div className="absolute inset-0 bg-brand-red/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl pointer-events-none"></div>
        
        {/* Icon Container with Pop Effect */}
        <div className="relative mt-0.5 shrink-0">
            <div className="absolute inset-0 bg-brand-red blur-lg opacity-0 group-hover:opacity-60 transition-opacity duration-300"></div>
            <div className="relative w-10 h-10 rounded-full bg-brand-red/10 flex items-center justify-center text-brand-red group-hover:scale-110 group-hover:rotate-12 transition-transform duration-300 border border-brand-red/20 group-hover:bg-brand-red group-hover:text-white">
                {icon}
            </div>
        </div>
        
        <div className="relative z-10">
            <h4 className="text-white font-black text-sm uppercase tracking-wide group-hover:text-brand-red transition-colors duration-300 flex items-center gap-2">
                {title}
            </h4>
            <p className="text-xs text-gray-400 leading-relaxed mt-1.5 group-hover:text-gray-300 transition-colors">
                {desc}
            </p>
        </div>

        {/* Shine Effect */}
        <div className="absolute top-0 -inset-full h-full w-1/2 z-5 block transform -skew-x-12 bg-gradient-to-r from-transparent to-white opacity-10 group-hover:animate-shine" />
    </div>
);

export default BeforeAfter;