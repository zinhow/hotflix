import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, User, Lock, ArrowRight, Loader2, AlertCircle } from 'lucide-react';

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [loginError, setLoginError] = useState('');
  
  // Ref para controlar timeouts e evitar memory leaks
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      // Usando requestAnimationFrame para não travar a thread principal durante o scroll
      requestAnimationFrame(() => {
        setScrolled(window.scrollY > 20);
      });
    };
    
    // { passive: true } é CRUCIAL para performance em mobile
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Limpeza de timers ao desmontar
  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  // Tipagem genérica para aceitar eventos de qualquer elemento HTML
  const scrollToSection = (e: React.MouseEvent<HTMLElement>, targetId: string) => {
    e.preventDefault();
    e.stopPropagation(); // Previne erro de serialização em scripts externos
    if (e.nativeEvent) e.nativeEvent.stopImmediatePropagation();
    
    const element = document.querySelector(targetId);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setMobileMenuOpen(false);
    }
  };

  const handleOpenLogin = (e: React.MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();
      if (e.nativeEvent) e.nativeEvent.stopImmediatePropagation();
      setIsLoginOpen(true);
  };

  const handleToggleMenu = (e: React.MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();
      if (e.nativeEvent) e.nativeEvent.stopImmediatePropagation();
      setMobileMenuOpen(!mobileMenuOpen);
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    e.stopPropagation(); 
    if (e.nativeEvent) e.nativeEvent.stopImmediatePropagation();

    setIsLoading(true);
    setLoginError('');

    if (timerRef.current) window.clearTimeout(timerRef.current);

    timerRef.current = window.setTimeout(() => {
      setIsLoading(false);
      setLoginError("Credenciais inválidas. Acesso negado.");
    }, 1500);
  };

  const closeLogin = (e?: React.MouseEvent) => {
      if (e) {
          e.preventDefault();
          e.stopPropagation();
          if (e.nativeEvent) e.nativeEvent.stopImmediatePropagation();
      }
      setIsLoginOpen(false);
      setLoginError('');
      setIsLoading(false);
      if (timerRef.current) window.clearTimeout(timerRef.current);
  };

  const navItems = [
    { name: 'Início', target: '#hero' },
    { name: 'Acervo', target: '#preview' },
    { name: 'Vantagens', target: '#features' },
    { name: 'Depoimentos', target: '#reviews' },
  ];

  return (
    <>
      <header 
        className={`fixed top-0 left-0 w-full z-[999] transition-all duration-300 border-b ${
          scrolled || mobileMenuOpen
            ? 'bg-[#020202]/95 backdrop-blur-xl border-white/5 py-3 shadow-2xl' 
            : 'bg-transparent border-transparent py-5'
        }`}
      >
        <div className="container mx-auto px-4 md:px-8 flex justify-between items-center">
          
          <div className="flex items-center gap-8 md:gap-12 relative z-50">
            <a 
              href="#hero" 
              onClick={(e) => scrollToSection(e, '#hero')}
              className="text-2xl md:text-3xl font-black tracking-tighter cursor-pointer text-white relative group select-none"
            >
              HOT<span className="text-brand-red">FLIX</span>
              <div className="absolute -inset-4 bg-brand-red/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
            </a>
            
            <nav className="hidden md:flex items-center gap-8">
              {navItems.map((item) => (
                <a 
                  key={item.name} 
                  href={item.target}
                  onClick={(e) => scrollToSection(e, item.target)} 
                  className="text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-white transition-colors relative group py-2"
                >
                  {item.name}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-brand-red transition-all duration-300 group-hover:w-full"></span>
                </a>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-4 md:gap-6 relative z-50">
            <button 
              onClick={handleOpenLogin}
              className="hidden md:block text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-white transition-colors hover:underline decoration-brand-red decoration-2 underline-offset-4"
            >
              Login
            </button>
            
            <a 
              href="#pricing"
              onClick={(e) => scrollToSection(e, '#pricing')} 
              className="hidden md:block bg-white text-black hover:bg-gray-200 px-6 py-2.5 rounded-full text-xs font-black uppercase tracking-widest transition-all duration-300 shadow-[0_0_20px_rgba(255,255,255,0.15)] hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] hover:scale-105 active:scale-95"
            >
              Entrar Agora
            </a>

            <button 
              onClick={handleToggleMenu}
              className="md:hidden text-white p-2 focus:outline-none hover:bg-white/10 rounded-full transition-colors"
              aria-label="Menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      <div className={`fixed inset-0 z-[990] bg-[#020202] md:hidden transition-transform duration-500 cubic-bezier(0.4, 0, 0.2, 1) ${mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col items-center justify-center h-full space-y-8 p-8 relative">
            <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-brand-red/10 blur-[100px] pointer-events-none"></div>

            {navItems.map((item) => (
              <a 
                key={item.name} 
                href={item.target} 
                onClick={(e) => scrollToSection(e, item.target)}
                className="text-3xl font-black text-white uppercase tracking-tighter hover:text-brand-red transition-colors"
              >
                {item.name}
              </a>
            ))}
            
            <div className="w-16 h-1 bg-white/10 rounded-full my-6"></div>
            
            <button 
              onClick={(e) => { 
                  e.preventDefault(); 
                  e.stopPropagation(); 
                  if (e.nativeEvent) e.nativeEvent.stopImmediatePropagation();
                  setMobileMenuOpen(false); 
                  setIsLoginOpen(true); 
              }}
              className="text-sm font-bold text-gray-400 uppercase tracking-widest hover:text-white transition-colors"
            >
              Login de Membro
            </button>
            
            <a 
              href="#pricing" 
              onClick={(e) => scrollToSection(e, '#pricing')}
              className="bg-brand-red text-white px-10 py-4 rounded-full text-sm font-black uppercase tracking-widest shadow-[0_0_30px_rgba(220,38,38,0.5)] active:scale-95 transition-transform"
            >
              Garantir Acesso
            </a>
        </div>
      </div>

      {isLoginOpen && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-black/90 backdrop-blur-sm animate-[fadeIn_0.3s_ease-out]"
            onClick={closeLogin}
          ></div>

          <div 
            onClick={(e) => e.stopPropagation()}
            className="relative bg-[#0a0a0a] border border-white/10 w-full max-w-md rounded-2xl shadow-2xl overflow-hidden animate-[slideUp_0.4s_cubic-bezier(0.16,1,0.3,1)]"
          >
             <div className="p-8 pb-0 text-center">
                <h3 className="text-2xl font-black text-white uppercase tracking-tighter mb-2">Área de Membros</h3>
                <p className="text-gray-400 text-sm">Digite suas credenciais para acessar a plataforma.</p>
             </div>

             <form onSubmit={handleLoginSubmit} className="p-8 space-y-4">
                {loginError && (
                    <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-3 flex items-center gap-3 animate-[pulse_0.5s_ease-in-out]">
                        <div className="bg-red-500/20 p-1.5 rounded-full shrink-0">
                            <AlertCircle size={16} className="text-red-500" />
                        </div>
                        <span className="text-xs font-bold text-red-400 leading-tight">
                            {loginError}
                        </span>
                    </div>
                )}

                <div className="space-y-2">
                   <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">E-mail</label>
                   <div className="relative group">
                      <User className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors ${loginError ? 'text-red-500' : 'text-gray-500 group-focus-within:text-brand-red'}`} size={18} />
                      <input 
                        type="email" 
                        placeholder="seu@email.com" 
                        className={`w-full bg-[#050505] border rounded-xl py-3.5 pl-12 pr-4 text-white placeholder-gray-600 focus:outline-none transition-all ${
                            loginError 
                            ? 'border-red-500/50 focus:border-red-500 focus:ring-1 focus:ring-red-500' 
                            : 'border-white/10 focus:border-brand-red/50 focus:ring-1 focus:ring-brand-red/50'
                        }`}
                        required
                        onChange={() => setLoginError('')}
                      />
                   </div>
                </div>

                <div className="space-y-2">
                   <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">Senha</label>
                   <div className="relative group">
                      <Lock className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors ${loginError ? 'text-red-500' : 'text-gray-500 group-focus-within:text-brand-red'}`} size={18} />
                      <input 
                        type="password" 
                        placeholder="••••••••" 
                        className={`w-full bg-[#050505] border rounded-xl py-3.5 pl-12 pr-4 text-white placeholder-gray-600 focus:outline-none transition-all ${
                            loginError 
                            ? 'border-red-500/50 focus:border-red-500 focus:ring-1 focus:ring-red-500' 
                            : 'border-white/10 focus:border-brand-red/50 focus:ring-1 focus:ring-brand-red/50'
                        }`}
                        required
                        onChange={() => setLoginError('')}
                      />
                   </div>
                </div>

                <div className="flex justify-end">
                   <a href="#" className="text-[10px] text-gray-500 hover:text-white transition-colors">Esqueceu a senha?</a>
                </div>

                <button 
                  type="submit" 
                  disabled={isLoading}
                  onClick={(e) => { e.preventDefault(); e.stopPropagation(); if (e.nativeEvent) e.nativeEvent.stopImmediatePropagation(); }} 
                  className="w-full bg-white text-black font-black uppercase tracking-widest py-4 rounded-xl hover:bg-gray-200 active:scale-[0.98] transition-all flex items-center justify-center gap-2 mt-4 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isLoading ? <Loader2 size={18} className="animate-spin" /> : <>Entrar <ArrowRight size={18} /></>}
                </button>
             </form>

             <div className="p-4 bg-white/5 border-t border-white/5 text-center">
                <p className="text-xs text-gray-400">
                   Ainda não é membro? <a href="#pricing" onClick={(e) => { setIsLoginOpen(false); scrollToSection(e, '#pricing'); }} className="text-white font-bold hover:underline decoration-brand-red decoration-2 underline-offset-2">Garanta seu acesso aqui</a>
                </p>
             </div>

             <button 
               onClick={closeLogin}
               className="absolute top-4 right-4 p-2 text-gray-500 hover:text-white transition-colors"
             >
               <X size={20} />
             </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;