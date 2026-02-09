export interface PlanProps {
  title: string;
  price: string;
  installment: string;
  features: string[];
  isBestSeller?: boolean;
  link: string;
}

export interface ThumbnailProps {
  title: string;
  image: string;
  tag?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

// Extensão global para window
declare global {
  interface Window {
    fbq: any;
    _fbq: any;
    pixelId: any;
    clarity: any; // Adicionado suporte ao Clarity
  }
}