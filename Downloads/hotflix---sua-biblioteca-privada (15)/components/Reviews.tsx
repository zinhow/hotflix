import React from 'react';
import { Star, CheckCircle2, MessageCircle, Shield, Smartphone, Monitor, Tv, Lock } from 'lucide-react';

const reviews = [
  {
    name: "Ricardo Mendes",
    role: "Membro Vitalício",
    device: "iPhone 14 Pro",
    text: "Cara, a qualidade é absurda. Eu assinava o Privacy de umas 3 modelos, gastava uns 200 conto por mês. Aqui paguei uma vez só e tem tudo delas e muito mais. O player roda liso no 4G.",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    platform: "Telegram VIP",
    verified: true
  },
  {
    name: "Felipe K.",
    role: "Assinante Mensal",
    device: "Samsung S23",
    text: "O que eu mais gostei foi a discrição. Na fatura veio um nome nada a ver, minha esposa nem sonha. E o app disfarçado de calculadora é genial kkkk parabéns pela tecnologia.",
    avatar: "https://randomuser.me/api/portraits/men/45.jpg",
    platform: "WhatsApp Suporte",
    verified: true
  },
  {
    name: "Gustavo S.",
    role: "Membro Vitalício",
    device: "Smart TV LG",
    text: "Tava com medo de ser golpe, mas o suporte me respondeu na hora. O acervo é gigante mesmo, achei uns vídeos antigos da ***** que tinham sumido da internet. Valeu cada centavo.",
    avatar: "https://randomuser.me/api/portraits/men/22.jpg",
    platform: "Telegram VIP",
    verified: true
  },
  {
    name: "André Luis",
    role: "Membro Vitalício",
    device: "PC Gamer",
    text: "Melhor investimento do ano. Só de não ter aqueles anúncios chatos de site porno grátis já vale. É tipo uma Netflix mesmo, tudo organizado por pastinha. Top demais.",
    avatar: "https://randomuser.me/api/portraits/men/11.jpg",
    platform: "Email Feedback",
    verified: true
  },
  {
    name: "Marcos V.",
    role: "Membro Vitalício",
    device: "iPad Air",
    text: "Achei que era mentira a parte dos 2 bilhões de arquivos, mas é real. Tem coisa de 2020 até os vazados de ontem. A busca por IA funciona muito bem.",
    avatar: "https://randomuser.me/api/portraits/men/64.jpg",
    platform: "Comunidade Discord",
    verified: true
  },
  {
    name: "Lucas P.",
    role: "Assinante Mensal",
    device: "Android",
    text: "Já assinei vários grupos de telegram que caíram. Esse sistema de site blindado de vocês é outro nível. Me sinto seguro navegando.",
    avatar: "https://randomuser.me/api/portraits/men/86.jpg",
    platform: "WhatsApp Suporte",
    verified: true
  }
];

const DeviceIcon = ({ device }: { device: string }) => {
  if (device.includes('iPhone') || device.includes('Android') || device.includes('Samsung')) return <Smartphone size={10} className="text-gray-500" />;
  if (device.includes('PC')) return <Monitor size={10} className="text-gray-500" />;
  if (device.includes('TV')) return <Tv size={10} className="text-gray-500" />;
  return <Smartphone size={10} className="text-gray-500" />;
};

const Reviews: React.FC = () => {
  return (
    <section id="reviews" className="py-24 bg-[#020202] relative overflow-hidden border-t border-white/5 scroll-mt-28">
      
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-[300px] bg-gradient-to-b from-brand-red/5 to-transparent pointer-events-none"></div>
      
      <div className="container mx-auto px-4 md:px-8 relative z-10 mb-12 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20 text-[10px] font-bold uppercase tracking-widest text-green-500 mb-6">
             <CheckCircle2 size={12} fill="currentColor" className="text-green-500/20" /> Comunidade Verificada
          </div>
          <h2 className="text-3xl md:text-5xl font-black text-white mb-6 tracking-tighter">
            Junte-se à <span className="text-brand-red">Elite</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-sm md:text-base font-medium">
            Veja o que os membros que já estão lucrando com o acesso vitalício têm a dizer.
          </p>
      </div>

      {/* CAROUSEL WRAPPER */}
      <div className="relative w-full overflow-hidden">
        
        {/* Gradient Masks for Smooth Fade Effect */}
        <div className="absolute top-0 left-0 h-full w-12 md:w-32 bg-gradient-to-r from-[#020202] to-transparent z-20 pointer-events-none"></div>
        <div className="absolute top-0 right-0 h-full w-12 md:w-32 bg-gradient-to-l from-[#020202] to-transparent z-20 pointer-events-none"></div>

        {/* Moving Track */}
        {/* We duplicate the array to create a seamless infinite loop */}
        <div className="flex gap-6 animate-scroll hover:[animation-play-state:paused] w-max px-4">
          {[...reviews, ...reviews, ...reviews].map((review, index) => (
            <div 
                key={index} 
                className="w-[300px] md:w-[400px] bg-[#080808]/80 backdrop-blur-sm border border-white/5 rounded-2xl p-6 md:p-8 hover:border-brand-red/30 transition-all duration-300 group flex flex-col justify-between shrink-0 shadow-lg hover:shadow-brand-red/10"
            >
              <div>
                <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                        <div className="relative">
                            <img 
                                src={review.avatar} 
                                alt={review.name} 
                                className="w-10 h-10 rounded-full object-cover border border-white/10"
                                loading="lazy"
                                decoding="async"
                            />
                            {review.verified && (
                                <div className="absolute -bottom-1 -right-1 bg-blue-500 text-white p-0.5 rounded-full border-2 border-[#080808]" title="Identidade Verificada">
                                    <CheckCircle2 size={8} strokeWidth={4} />
                                </div>
                            )}
                        </div>
                        <div>
                            <h4 className="text-white font-bold text-sm leading-tight">
                                {review.name}
                            </h4>
                            <span className="text-[10px] font-medium text-brand-red uppercase tracking-wider flex items-center gap-1">
                                {review.role}
                            </span>
                        </div>
                    </div>
                    
                    <div className="flex flex-col items-end">
                         <div className="flex text-yellow-500 mb-1">
                            <Star size={10} fill="currentColor" />
                            <Star size={10} fill="currentColor" />
                            <Star size={10} fill="currentColor" />
                            <Star size={10} fill="currentColor" />
                            <Star size={10} fill="currentColor" />
                        </div>
                        <div className="flex items-center gap-1 text-[9px] text-gray-600 bg-white/5 px-1.5 py-0.5 rounded border border-white/5">
                            <DeviceIcon device={review.device} /> {review.device}
                        </div>
                    </div>
                </div>

                <div className="relative mb-6">
                    <span className="absolute -top-2 -left-1 text-4xl text-white/5 font-serif leading-none">“</span>
                    <p className="text-gray-300 text-xs md:text-sm leading-relaxed relative z-10 pl-2">
                        {review.text}
                    </p>
                </div>
              </div>

              <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                 <div className="flex items-center gap-1.5 text-[10px] text-gray-500">
                    <Shield size={10} className="text-green-500" />
                    <span>Compra Verificada</span>
                 </div>
                 <div className="text-[9px] text-gray-600 font-mono uppercase tracking-widest">
                    via {review.platform}
                 </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Trust Indicators Footer */}
      <div className="container mx-auto px-4 mt-12">
         <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 text-xs text-gray-500 font-medium">
             <span className="flex items-center gap-2">
                <Lock size={12} className="text-brand-red" /> Dados 100% Criptografados
             </span>
             <span className="hidden md:inline w-1 h-1 bg-gray-700 rounded-full"></span>
             <span>+15.420 Membros Ativos</span>
             <span className="hidden md:inline w-1 h-1 bg-gray-700 rounded-full"></span>
             <span className="text-yellow-500 flex items-center gap-1">
                <Star size={10} fill="currentColor" /> 4.9/5.0 de Satisfação
             </span>
         </div>
      </div>

      <style>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-scroll {
          animation: scroll 40s linear infinite;
        }
      `}</style>
    </section>
  );
};

export default Reviews;