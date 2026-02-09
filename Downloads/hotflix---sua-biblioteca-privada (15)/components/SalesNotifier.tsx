import React, { useState, useEffect, useRef } from 'react';
import { CheckCircle2, MapPin, ShieldCheck, Crown, Star, Layers } from 'lucide-react';

const names = ["Gustavo", "Felipe", "Ricardo", "Eduardo", "Lucas", "Matheus", "Rafael", "Bruno", "André", "Thiago", "Pedro", "Gabriel", "Leonardo", "João", "Guilherme", "Roberto", "Marcelo"];
const locations = ["São Paulo, SP", "Rio de Janeiro, RJ", "Curitiba, PR", "Belo Horizonte, MG", "Brasília, DF", "Salvador, BA", "Porto Alegre, RS", "Campinas, SP", "Recife, PE", "Florianópolis, SC", "Goiânia, GO"];

const plans = [
  { name: "Plano Mensal", icon: <Layers size={10} className="text-gray-400" />, color: "text-gray-300" },
  { name: "Plano Gold", icon: <Star size={10} className="text-yellow-500" fill="currentColor" />, color: "text-yellow-500" },
  { name: "Vitalício Black", icon: <Crown size={10} className="text-brand-red" fill="currentColor" />, color: "text-brand-red" },
  { name: "Vitalício Black", icon: <Crown size={10} className="text-brand-red" fill="currentColor" />, color: "text-brand-red" },
  { name: "Vitalício Black", icon: <Crown size={10} className="text-brand-red" fill="currentColor" />, color: "text-brand-red" },
  { name: "Vitalício Black", icon: <Crown size={10} className="text-brand-red" fill="currentColor" />, color: "text-brand-red" },
  { name: "Vitalício Black", icon: <Crown size={10} className="text-brand-red" fill="currentColor" />, color: "text-brand-red" },
  { name: "Vitalício Black", icon: <Crown size={10} className="text-brand-red" fill="currentColor" />, color: "text-brand-red" },
  { name: "Vitalício Black", icon: <Crown size={10} className="text-brand-red" fill="currentColor" />, color: "text-brand-red" },
  { name: "Vitalício Black", icon: <Crown size={10} className="text-brand-red" fill="currentColor" />, color: "text-brand-red" },
];

const times = ["há alguns segundos", "agora mesmo", "há 1 minuto"];

interface NotificationData {
  name: string;
  location: string;
  plan: typeof plans[0];
  time: string;
  avatarId: number;
}

const SalesNotifier: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [data, setData] = useState<NotificationData | null>(null);
  const timeoutRef = useRef<number | null>(null);

  const generateData = () => ({
    name: names[Math.floor(Math.random() * names.length)],
    location: locations[Math.floor(Math.random() * locations.length)],
    plan: plans[Math.floor(Math.random() * plans.length)],
    time: times[Math.floor(Math.random() * times.length)],
    avatarId: Math.floor(Math.random() * 70) + 1,
  });

  useEffect(() => {
    // Loop de notificação mais lento para J2 Core
    const scheduleNext = (delay: number) => {
      timeoutRef.current = window.setTimeout(() => {
        setData(generateData());
        setIsVisible(true);

        // Ocultar após 4s
        timeoutRef.current = window.setTimeout(() => {
          setIsVisible(false);
          // Agendar próxima com intervalo MUITO maior (15s a 25s)
          const nextDelay = Math.floor(Math.random() * 10000) + 15000;
          scheduleNext(nextDelay);
        }, 4000);

      }, delay);
    };

    // Início
    scheduleNext(6000);

    // Limpeza TOTAL ao desmontar o componente
    return () => {
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    };
  }, []);

  if (!data) return null;

  return (
    <div 
      className={`fixed z-[9990] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]
        bottom-20 left-3 md:bottom-6 md:left-6 will-change-transform
        ${isVisible ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-8 opacity-0 scale-95 pointer-events-none'}
      `}
    >
      <div className="relative bg-[#050505] border border-white/10 p-3 rounded-lg shadow-xl flex items-center gap-3 max-w-[300px] overflow-hidden group">
        
        {/* Barra de progresso removida animação JS para CSS simples ou estático */}
        <div className={`absolute bottom-0 left-0 h-[1px] bg-brand-red transition-all duration-[4000ms] linear ${isVisible ? 'w-full' : 'w-0'}`}></div>

        <div className="relative shrink-0">
            <div className="w-9 h-9 rounded-full p-[1px] bg-white/10">
                <img 
                    src={`https://randomuser.me/api/portraits/men/${data.avatarId}.jpg`} 
                    alt="User" 
                    className="w-full h-full rounded-full object-cover border border-[#050505]"
                    loading="lazy"
                    decoding="async"
                />
            </div>
            <div className="absolute -bottom-0.5 -right-0.5 bg-green-500 text-black p-[1px] rounded-full border-2 border-[#050505]">
                <CheckCircle2 size={7} strokeWidth={4} />
            </div>
        </div>

        <div className="flex flex-col min-w-0 w-full gap-0.5">
            <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-white truncate">{data.name}</span>
                <span className="text-[8px] text-gray-500 font-medium flex items-center gap-1 shrink-0 bg-white/5 px-1 py-[1px] rounded">
                    <MapPin size={7} /> {data.location.split('-')[0].trim()}
                </span>
            </div>
            
            <div className="flex items-center gap-1">
                <span className="text-[9px] text-gray-400">Assinou:</span>
                <span className={`text-[9px] font-bold ${data.plan.color} uppercase tracking-wide flex items-center gap-1`}>
                    {data.plan.icon}
                    {data.plan.name}
                </span>
            </div>

            <div className="flex items-center gap-2 mt-0.5">
                <span className="text-[8px] text-gray-600 font-mono leading-none">{data.time}</span>
            </div>
        </div>

        <button 
            onClick={(e) => { 
                e.preventDefault();
                e.stopPropagation(); 
                if (e.nativeEvent) e.nativeEvent.stopImmediatePropagation();
                setIsVisible(false); 
            }} 
            className="absolute inset-0 w-full h-full cursor-default z-10" 
            aria-label="Fechar"
        />
      </div>
    </div>
  );
};

export default SalesNotifier;