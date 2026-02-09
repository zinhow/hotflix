import React from 'react';
import { AlertTriangle, Server } from 'lucide-react';

const Scarcity: React.FC = () => {
  return (
    <section className="py-8 bg-[#0a0a0a] border-t border-brand-red/20">
      <div className="container mx-auto px-4">
        <div className="bg-brand-red/5 border border-brand-red/20 rounded-lg p-4 md:p-6 flex flex-col md:flex-row items-center justify-between gap-4 max-w-4xl mx-auto">
            <div className="flex items-center gap-4">
                <div className="bg-brand-red/10 p-3 rounded-full animate-pulse">
                    <AlertTriangle className="text-brand-red" size={24} />
                </div>
                <div>
                    <h4 className="text-white font-bold text-lg">Alerta de Capacidade</h4>
                    <p className="text-gray-400 text-sm">Devido à alta demanda nos servidores, as vagas vitalícias serão encerradas em breve.</p>
                </div>
            </div>
            
            <div className="flex items-center gap-4 bg-black/40 px-4 py-2 rounded border border-white/5">
                <Server size={16} className="text-green-500" />
                <div className="text-right">
                    <div className="text-[10px] text-gray-500 uppercase font-bold">Slots Restantes</div>
                    <div className="text-white font-mono font-bold text-lg leading-none">0042 / 5000</div>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Scarcity;