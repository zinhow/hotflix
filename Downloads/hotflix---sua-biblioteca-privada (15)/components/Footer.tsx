import React, { useState } from 'react';
import { Shield, Lock, CreditCard, X, Server, Globe2, AlertCircle, CheckCircle2 } from 'lucide-react';

const Footer: React.FC = () => {
  const [activeModal, setActiveModal] = useState<string | null>(null);

  const openModal = (e: React.MouseEvent, policy: string) => {
    e.preventDefault();
    e.stopPropagation(); // Stop propagation to avoid JSON circular error from external trackers
    if (e.nativeEvent) e.nativeEvent.stopImmediatePropagation();
    setActiveModal(policy);
  };
  
  const closeModal = (e?: React.MouseEvent) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
      if (e.nativeEvent) e.nativeEvent.stopImmediatePropagation();
    }
    setActiveModal(null);
  };

  return (
    <>
      <footer className="bg-[#020202] border-t border-white/5 pt-20 pb-10 text-sm font-sans relative overflow-hidden">
        
        {/* Background Elements */}
        <div className="absolute bottom-0 left-0 w-full h-[500px] bg-gradient-to-t from-brand-red/5 to-transparent pointer-events-none"></div>

        <div className="container mx-auto px-6 md:px-12 relative z-10">
          
          {/* Top Row: Brand & Value Prop */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16 border-b border-white/5 pb-12">
            
            {/* Brand Column */}
            <div className="md:col-span-5 space-y-6">
              <h1 className="text-4xl font-black text-white tracking-tighter cursor-default">
                HOT<span className="text-brand-red">FLIX</span>
                <span className="text-[10px] align-top ml-1 text-gray-600 font-mono">CORP v2.5</span>
              </h1>
              <p className="text-gray-400 leading-relaxed max-w-md">
                A maior infraestrutura de arquivamento digital privado da América Latina. 
                Utilizamos tecnologia de ponta para preservar, catalogar e distribuir conteúdo 
                exclusivo com total anonimato e segurança para nossos membros.
              </p>
              
              <div className="flex items-center gap-4 text-xs font-bold uppercase tracking-widest text-gray-500">
                <div className="flex items-center gap-2">
                   <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                   Sistemas Operantes
                </div>
                <div className="w-px h-4 bg-white/10"></div>
                <div className="flex items-center gap-2">
                   <Server size={12} />
                   Server: Reykjavik/IS
                </div>
              </div>
            </div>

            {/* Links Columns */}
            <div className="md:col-span-2 space-y-6">
              <h4 className="text-white font-bold uppercase tracking-wider text-xs">Navegação</h4>
              <ul className="space-y-3 text-gray-500">
                <li><a href="#hero" className="hover:text-brand-red transition-colors">Início</a></li>
                <li><a href="#preview" className="hover:text-brand-red transition-colors">Catálogo</a></li>
                <li><a href="#pricing" className="hover:text-brand-red transition-colors">Planos</a></li>
                <li><a href="#pricing" className="hover:text-brand-red transition-colors">Login Membros</a></li>
              </ul>
            </div>

            <div className="md:col-span-2 space-y-6">
              <h4 className="text-white font-bold uppercase tracking-wider text-xs">Legal & Compliance</h4>
              <ul className="space-y-3 text-gray-500 cursor-pointer">
                <li><button onClick={(e) => openModal(e, 'terms')} className="hover:text-brand-red transition-colors text-left">Termos de Uso</button></li>
                <li><button onClick={(e) => openModal(e, 'privacy')} className="hover:text-brand-red transition-colors text-left">Política de Privacidade</button></li>
                <li><button onClick={(e) => openModal(e, 'dmca')} className="hover:text-brand-red transition-colors text-left">DMCA / Remoção</button></li>
                <li><button onClick={(e) => openModal(e, 'refund')} className="hover:text-brand-red transition-colors text-left">Política de Reembolso</button></li>
              </ul>
            </div>

            <div className="md:col-span-3 space-y-6">
              <h4 className="text-white font-bold uppercase tracking-wider text-xs">Segurança Financeira</h4>
              <p className="text-gray-500 text-xs leading-relaxed mb-4">
                Transações processadas por gateways internacionais criptografados. 
                Sua fatura nunca mostrará o nome do site.
              </p>
              <div className="flex flex-wrap gap-2 opacity-60">
                 <div className="h-8 w-12 bg-white/10 rounded flex items-center justify-center border border-white/5"><CreditCard size={18} /></div>
                 <div className="h-8 w-12 bg-white/10 rounded flex items-center justify-center border border-white/5"><Globe2 size={18} /></div>
                 <div className="h-8 w-12 bg-white/10 rounded flex items-center justify-center border border-white/5"><Lock size={18} /></div>
                 <div className="h-8 w-12 bg-white/10 rounded flex items-center justify-center border border-white/5"><Shield size={18} /></div>
              </div>
            </div>
          </div>

          {/* Bottom Row: Disclaimer & Copy */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-xs text-gray-600">
             <div className="max-w-2xl text-center md:text-left">
                <p className="mb-2">
                   <AlertCircle size={10} className="inline mr-1" />
                   <strong>Aviso Legal:</strong> Este site contém material adulto destinado apenas a maiores de 18 anos. 
                   Ao entrar, você confirma que tem 18 anos ou mais. Todo o conteúdo é meramente ilustrativo e fictício.
                </p>
                <p>© 2025 HOTFLIX Inc. Todos os direitos reservados. Dublin, Ireland.</p>
             </div>

             <div className="flex items-center gap-4">
                <span className="flex items-center gap-1.5 px-3 py-1 bg-white/5 rounded-full border border-white/5">
                   <Lock size={10} /> SSL Seguro
                </span>
                <span className="flex items-center gap-1.5 px-3 py-1 bg-white/5 rounded-full border border-white/5">
                   <Shield size={10} /> Virus-Free
                </span>
             </div>
          </div>
        </div>
      </footer>

      {/* Modal System */}
      {activeModal && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={closeModal}></div>
          
          <div 
            onClick={(e) => e.stopPropagation()}
            className="relative bg-[#0a0a0a] border border-white/10 w-full max-w-2xl max-h-[80vh] overflow-y-auto rounded-2xl shadow-2xl animate-[fadeIn_0.3s_ease-out]"
          >
            <button 
              onClick={closeModal}
              className="absolute top-4 right-4 p-2 bg-white/5 hover:bg-white/10 rounded-full text-white transition-colors z-20"
            >
              <X size={20} />
            </button>

            <div className="p-8 md:p-10">
              <PolicyContent type={activeModal} />
            </div>
            
            <div className="p-6 border-t border-white/5 bg-[#050505] sticky bottom-0 flex justify-end">
              <button 
                onClick={closeModal}
                className="px-6 py-2 bg-brand-red text-white font-bold text-sm rounded hover:bg-red-700 transition-colors"
              >
                Entendido
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

// Internal Component to render dynamic content
const PolicyContent = ({ type }: { type: string }) => {
  switch (type) {
    case 'privacy':
      return (
        <div className="space-y-4 text-gray-300">
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2"><Lock className="text-brand-red"/> Política de Privacidade & Zero Logs</h2>
          <p><strong>1. Coleta de Dados:</strong> A HOTFLIX opera sob uma política estrita de "No-Logs". Não armazenamos endereços IP, históricos de navegação ou timestamps de acesso dos nossos usuários.</p>
          <p><strong>2. Dados Financeiros:</strong> Não temos acesso aos seus dados bancários. Todas as transações são tokenizadas por gateways de pagamento terceirizados (PCI-DSS Compliance).</p>
          <p><strong>3. Discrição:</strong> Utilizamos descritores genéricos em faturas de cartão de crédito para garantir sua privacidade doméstica e profissional.</p>
          <p><strong>4. Exclusão:</strong> Você tem o direito de solicitar a exclusão total da sua conta e dados associados a qualquer momento através do nosso suporte.</p>
        </div>
      );
    case 'terms':
      return (
        <div className="space-y-4 text-gray-300">
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2"><Globe2 className="text-brand-red"/> Termos de Uso</h2>
          <p><strong>1. Maioridade:</strong> O acesso é estritamente proibido para menores de 18 anos.</p>
          <p><strong>2. Uso Pessoal:</strong> O conteúdo disponibilizado é licenciado apenas para uso pessoal e privado. É estritamente proibida a redistribuição, venda ou compartilhamento público dos arquivos.</p>
          <p><strong>3. Compartilhamento de Conta:</strong> O Plano Mensal permite 1 tela simultânea. O Plano Vitalício permite até 4 telas. O sistema detecta e banirá automaticamente contas compartilhadas publicamente.</p>
          <p><strong>4. Disponibilidade:</strong> Nos reservamos o direito de alterar a biblioteca de conteúdo a qualquer momento sem aviso prévio.</p>
        </div>
      );
    case 'dmca':
      return (
        <div className="space-y-4 text-gray-300">
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2"><Shield className="text-brand-red"/> DMCA & Copyright</h2>
          <p>A HOTFLIX respeita os direitos de propriedade intelectual.</p>
          <p>Atuamos como um provedor de serviços online indexador. Não hospedamos arquivos em nossos servidores principais. Todo o conteúdo é indexado de fontes públicas de terceiros (Telegram, Twitter, Web).</p>
          <p>Se você é detentor de direitos autorais e deseja solicitar a remoção de um link indexado, envie um e-mail para <strong>dmca@hotflix.secure</strong> com a prova de titularidade. O prazo de resposta é de até 48h úteis.</p>
        </div>
      );
    case 'refund':
      return (
        <div className="space-y-4 text-gray-300">
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2"><CheckCircle2 className="text-brand-red"/> Garantia e Reembolso</h2>
          <p>Oferecemos uma garantia incondicional de 7 dias para todos os novos assinantes, conforme o Art. 49 do Código de Defesa do Consumidor.</p>
          <p>Se dentro de 7 dias você não estiver satisfeito com o conteúdo, a velocidade ou a plataforma, basta enviar um único e-mail para o suporte.</p>
          <p>O reembolso é processado automaticamente pelo gateway de pagamento e o estorno aparecerá na sua fatura em até 2 ciclos de cobrança.</p>
        </div>
      );
    default:
      return <p>Conteúdo não encontrado.</p>;
  }
};

export default Footer;