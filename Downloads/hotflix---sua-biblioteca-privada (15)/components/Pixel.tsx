import React from 'react';

// Variável volátil para proteção contra cliques duplos rápidos (Debounce)
let lastCheckoutFireTime = 0;

// --- FUNÇÃO EXPORTADA PARA DISPARO MANUAL (INITIATE CHECKOUT) ---
export const trackInitiateCheckout = () => {
  if (typeof window === 'undefined') return;

  const now = Date.now();
  
  // TRAVA DE SEGURANÇA (DEBOUNCE): 2 Segundos
  if (now - lastCheckoutFireTime < 2000) return;

  try {
    // Uso de (window as any) para evitar erros de build do TypeScript
    const win = window as any;

    // 1. Dispara Facebook Pixel
    if (win.fbq) {
      win.fbq('track', 'InitiateCheckout');
    }

    // 2. Dispara "Tag" no Clarity (Novo)
    if (win.clarity) {
      win.clarity('event', 'InitiateCheckout');
    }

    // Atualiza o timestamp
    lastCheckoutFireTime = now;
    
  } catch (error) {
    // Silencioso em produção
  }
};

// Componente Placeholder
const Pixel: React.FC = () => {
  return null;
};

export default Pixel;