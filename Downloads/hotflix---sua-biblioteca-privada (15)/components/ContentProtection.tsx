import React, { useEffect } from 'react';

const ContentProtection: React.FC = () => {
  useEffect(() => {
    // 1. Bloqueia o Menu de Contexto (Clique Direito)
    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
      return false;
    };

    // 2. Bloqueia Atalhos de Teclado (F12, Ctrl+U, Ctrl+S, PrintScreen logic tentativa)
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === 'F12' ||
        (e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'J' || e.key === 'C')) || // DevTools
        (e.ctrlKey && e.key === 'u') || // View Source
        (e.ctrlKey && e.key === 's') || // Save Page
        (e.ctrlKey && e.key === 'p')    // Print
      ) {
        e.preventDefault();
        e.stopPropagation();
        return false;
      }
    };

    // 3. Bloqueia o "Arrastar" de imagens (Drag & Drop)
    const handleDragStart = (e: DragEvent) => {
      e.preventDefault();
      return false;
    };

    // Adiciona os listeners ao documento inteiro
    document.addEventListener('contextmenu', handleContextMenu);
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('dragstart', handleDragStart);

    // Limpeza ao desmontar (embora esse componente deva ficar sempre ativo)
    return () => {
      document.removeEventListener('contextmenu', handleContextMenu);
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('dragstart', handleDragStart);
    };
  }, []);

  return null; // Componente lógico, não renderiza nada visual
};

export default ContentProtection;