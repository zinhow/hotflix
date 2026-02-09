import React, { useState } from 'react';
import { Download, Play, Unlock, FileWarning } from 'lucide-react';

// --- CONFIGURAÇÃO DE DADOS FAKE ULTRA-REALISTAS ---
const firstNames = ["Marcos", "João", "Felipe", "Guilherme", "Rafael", "Bruno", "André", "Matheus", "Gabriel", "Rodrigo", "Lucas", "Pedro", "Thiago", "Eduardo", "Caio", "Renan", "Vitor", "Leonardo", "Daniel"];
const lastNames = ["S.", "P.", "M.", "R.", "L.", "C.", "D.", "V.", "T.", "B.", "A.", "F.", "G."];
const locations = ["São Paulo", "Rio de Janeiro", "Belo Horizonte", "Curitiba", "Brasília", "Salvador", "Porto Alegre", "Florianópolis", "Recife", "Goiânia"];

// Lista de Conteúdos de "Alto Valor" para gerar desejo
const contentTypes = [
  "Pack Privacy (Completo)",
  "Conteúdo Deletado do Insta",
  "Vazado do Telegram VIP",
  "Stories Privados (Melhores Amigos)",
  "Arquivo Oculto #049",
  "Vídeo Exclusivo 4K",
  "Álbum 'Proibido' (Removido)",
  "Pack OnlyFans (Acervo Antigo)",
  "Live Privada Gravada"
];

const generateActivity = () => {
  const activities = [];
  // Gera 25 itens para garantir fluxo contínuo
  for (let i = 0; i < 25; i++) {
    const name = `${firstNames[Math.floor(Math.random() * firstNames.length)]} ${lastNames[Math.floor(Math.random() * lastNames.length)]}`;
    const location = locations[Math.floor(Math.random() * locations.length)];
    const contentName = contentTypes[Math.floor(Math.random() * contentTypes.length)];
    
    // Tipos de ações focadas APENAS em consumo/acesso
    const rand = Math.random();
    let text, icon, colorClass, time;
    
    if (rand < 0.4) {
      // DOWNLOAD (Ação de posse - muito forte)
      text = `baixou ${contentName}`;
      icon = <Download size={14} />;
      colorClass = 'text-brand-red bg-brand-red/10 border-brand-red/20'; // Vermelho marca
      time = `há ${Math.floor(Math.random() * 15) + 2}s`;
    } else if (rand < 0.7) {
      // WATCHING (Prova social de entretenimento)
      text = `está assistindo Vazado 4K`;
      icon = <Play size={14} fill="currentColor" />;
      colorClass = 'text-green-500 bg-green-500/10 border-green-500/20'; // Verde = Online
      time = 'agora mesmo';
    } else if (rand < 0.9) {
      // UNLOCKED (Mistério/Exclusividade)
      text = `desbloqueou Pasta Secreta`;
      icon = <Unlock size={14} />;
      colorClass = 'text-purple-500 bg-purple-500/10 border-purple-500/20'; // Roxo = Premium/Misterioso
      time = `há ${Math.floor(Math.random() * 40) + 5}s`;
    } else {
      // ACCESS (Acesso a algo raro)
      text = `acessou Acervo Oculto`;
      icon = <FileWarning size={14} />;
      colorClass = 'text-yellow-500 bg-yellow-500/10 border-yellow-500/20'; // Amarelo = Alerta/Raro
      time = `há ${Math.floor(Math.random() * 10) + 1}s`;
    }

    activities.push({ 
        id: i, 
        name, 
        location, 
        text, 
        icon, 
        colorClass, 
        time, 
        avatarId: Math.floor(Math.random() * 70) 
    });
  }
  return activities;
};

const SocialProof: React.FC = () => {
  const [items] = useState(generateActivity());

  return (
    <section className="relative z-20 bg-[#050505] border-y border-white/5 h-16 flex items-center overflow-hidden w-full select-none shadow-2xl">
      
      {/* --- LIVE STATUS LABEL (Fixo à esquerda) --- */}
      <div className="absolute left-0 top-0 bottom-0 z-30 flex items-center pl-4 pr-10 bg-gradient-to-r from-[#050505] via-[#050505] to-transparent">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded bg-brand-red/10 border border-brand-red/20 backdrop-blur-md shadow-[0_0_15px_rgba(220,38,38,0.2)]">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-red opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-red"></span>
            </span>
            <span className="text-[10px] md:text-xs font-black text-brand-red uppercase tracking-widest leading-none">
                Atividade
            </span>
        </div>
      </div>

      {/* --- MÁSCARA DE GRADIENTE (Direita) --- */}
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#050505] to-transparent z-30 pointer-events-none"></div>

      {/* --- TRACK DO MARQUEE --- */}
      <div className="w-full overflow-hidden flex items-center mask-image-linear">
         
         {/* CONTAINER ANIMADO (Duplicado para loop infinito) - Otimizado com will-change-transform */}
         <div className="flex items-center gap-6 animate-marquee whitespace-nowrap pl-[160px] will-change-transform">
            
            {/* Renderização do Conjunto 1 */}
            {items.map((item) => (
               <ActivityItem key={`a-${item.id}`} item={item} />
            ))}

            {/* Renderização do Conjunto 2 (Para o loop não ter buraco) */}
            {items.map((item) => (
               <ActivityItem key={`b-${item.id}`} item={item} />
            ))}
         </div>

      </div>

      {/* --- ESTILOS INLINE PARA GARANTIR ANIMAÇÃO --- */}
      <style>{`
        .animate-marquee {
          animation: marquee 80s linear infinite; /* Mais lento para dar tempo de ler o conteúdo */
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); } 
        }
      `}</style>
    </section>
  );
};

// Componente Individual do Card
const ActivityItem: React.FC<{ item: any }> = ({ item }) => (
  <div className="flex items-center gap-3 bg-white/[0.02] border border-white/5 py-1.5 px-4 rounded-full hover:bg-white/[0.06] hover:border-white/10 transition-colors shrink-0 group cursor-default transform-gpu">
    
    {/* Avatar / Icon */}
    <div className="relative">
        <img 
            src={`https://randomuser.me/api/portraits/men/${item.avatarId}.jpg`} 
            alt="User" 
            className="w-9 h-9 rounded-full border border-white/10 grayscale group-hover:grayscale-0 transition-all duration-300"
            loading="lazy"
            decoding="async"
        />
        {/* Ícone de Status Sobreposto */}
        <div className="absolute -bottom-1 -right-1 bg-[#050505] rounded-full p-0.5">
            <div className={`w-4 h-4 rounded-full flex items-center justify-center ${item.colorClass} border-none shadow-sm`}>
                {React.cloneElement(item.icon, { size: 9 })} 
            </div>
        </div>
    </div>

    {/* Text Info */}
    <div className="flex flex-col justify-center">
        <div className="flex items-center gap-2 text-xs leading-none">
            <span className="font-bold text-gray-300 group-hover:text-white transition-colors">{item.name}</span>
            <span className="w-0.5 h-0.5 rounded-full bg-gray-600"></span>
            <span className="text-[9px] text-gray-500 uppercase tracking-wide">
                {item.location}
            </span>
        </div>
        <div className="flex items-center gap-2 mt-1.5 leading-none">
             {/* Texto da ação com cor dinâmica para destacar o conteúdo */}
            <span className="text-[11px] text-gray-400 font-medium flex items-center gap-1">
                {item.text.split(' ').slice(0, 1)} {/* Verbo (ex: baixou) */}
                <span className={`font-bold ${
                    item.text.includes('Pack') ? 'text-brand-red' : 
                    item.text.includes('Secreta') ? 'text-purple-400' :
                    item.text.includes('Oculto') ? 'text-yellow-500' :
                    'text-white'
                }`}>
                    {item.text.split(' ').slice(1).join(' ')} {/* Nome do conteúdo */}
                </span>
            </span>
            <span className="text-[9px] font-mono text-gray-600 pl-2 border-l border-white/10">
                {item.time}
            </span>
        </div>
    </div>
  </div>
);

export default SocialProof;