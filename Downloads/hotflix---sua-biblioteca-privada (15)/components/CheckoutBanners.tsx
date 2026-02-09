import React, { useRef, useState } from 'react';
import { Download, Loader2, CreditCard, Crown, Zap, Image as ImageIcon } from 'lucide-react';

const CheckoutBanners: React.FC = () => {
  const [isGenerating, setIsGenerating] = useState<string | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // --- ENGINE GRÁFICA V5 (TITANIUM UPDATE) ---
  const drawBanner = async (type: 'silver' | 'gold' | 'black') => {
    setIsGenerating(type);
    
    // Pequeno delay para a UI atualizar o loading state
    await new Promise(resolve => setTimeout(resolve, 50));

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Resolução 4K Nativa
    const w = 1920;
    const h = 1080;
    canvas.width = w;
    canvas.height = h;

    // --- FUNÇÕES AUXILIARES AVANÇADAS ---

    const roundedRect = (x: number, y: number, width: number, height: number, radius: number) => {
      ctx.beginPath();
      ctx.moveTo(x + radius, y);
      ctx.lineTo(x + width - radius, y);
      ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
      ctx.lineTo(x + width, y + height - radius);
      ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
      ctx.lineTo(x + radius, y + height);
      ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
      ctx.lineTo(x, y + radius);
      ctx.quadraticCurveTo(x, y, x + radius, y);
      ctx.closePath();
    };

    // Desenha texto com kerning ajustado e sombra opcional
    const drawText = (text: string, x: number, y: number, fontSize: number, weight: string, color: string, align: CanvasTextAlign = 'left', shadow: boolean = false) => {
      ctx.save();
      ctx.font = `${weight} ${fontSize}px 'Inter', sans-serif`;
      ctx.fillStyle = color;
      ctx.textAlign = align;
      ctx.textBaseline = 'middle';
      
      if (shadow) {
        ctx.shadowColor = "rgba(0,0,0,0.5)";
        ctx.shadowBlur = 20;
        ctx.shadowOffsetY = 10;
      }
      
      ctx.fillText(text, x, y);
      ctx.restore();
    };

    // Função de Ruído (Film Grain) para evitar aspecto "digital barato"
    const addNoise = (amount: number, width: number, height: number) => {
        const imageData = ctx.getImageData(0, 0, width, height);
        const data = imageData.data;
        for (let i = 0; i < data.length; i += 4) {
            const noise = (Math.random() - 0.5) * amount;
            data[i] += noise;
            data[i + 1] += noise;
            data[i + 2] += noise;
        }
        ctx.putImageData(imageData, 0, 0);
    };

    // --- CONFIGURAÇÃO VISUAL POR PLANO ---
    const config = {
        silver: {
            // CORRIGIDO: Agora é 100% Prata/Titânio (Grayscale)
            bgGradients: ['#334155', '#020617'], // Slate Metallic to Dark
            accent: '#e2e8f0', // Metallic White/Silver
            textPrimary: '#ffffff',
            textSecondary: '#cbd5e1', // Light Silver
            title: "PLANO MENSAL",
            badge: "POPULAR",
            priceBig: "11",
            priceSmall: ",90",
            oldPrice: "R$ 29,90",
            features: ["Acesso Ilimitado", "Qualidade Full HD", "Cancelamento Grátis"],
            glowColor: "rgba(226, 232, 240, 0.15)" // White Glow
        },
        gold: {
            bgGradients: ['#1c1917', '#000000'], // Warm Black
            accent: '#fbbf24', // Amber Gold
            textPrimary: '#fffbeb',
            textSecondary: '#a8a29e',
            title: "PLANO GOLD",
            badge: "BEST SELLER",
            priceBig: "19",
            priceSmall: ",90",
            oldPrice: "R$ 69,90",
            features: ["3 Meses de Acesso", "Downloads Liberados", "Qualidade 4K Ultra"],
            glowColor: "rgba(251, 191, 36, 0.15)"
        },
        black: {
            bgGradients: ['#09090b', '#000000'], // True Black
            accent: '#ef4444', // Red Neon
            textPrimary: '#ffffff',
            textSecondary: '#a1a1aa',
            title: "VITALÍCIO VIP",
            badge: "OFERTA LIMITADA",
            priceBig: "27",
            priceSmall: ",90",
            oldPrice: "R$ 297,00",
            features: ["Acesso Eterno", "4 Telas Simultâneas", "Acervo Oculto VIP"],
            glowColor: "rgba(220, 38, 38, 0.25)"
        }
    }[type];

    // --- RENDERIZAÇÃO ---

    // 1. FUNDO CINEMÁTICO
    const bg = ctx.createRadialGradient(w/2, h/2, 0, w/2, h/2, w);
    bg.addColorStop(0, config.bgGradients[0]);
    bg.addColorStop(1, config.bgGradients[1]);
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Efeito de luz ambiente (Spotlight)
    ctx.globalAlpha = 0.4;
    const spot = ctx.createRadialGradient(w * 0.8, h * 0.2, 0, w * 0.8, h * 0.2, 800);
    spot.addColorStop(0, config.glowColor);
    spot.addColorStop(1, "transparent");
    ctx.fillStyle = spot;
    ctx.fillRect(0,0,w,h);
    ctx.globalAlpha = 1.0;

    // Pattern Sutil (Grid)
    ctx.strokeStyle = "rgba(255,255,255,0.03)";
    ctx.lineWidth = 1;
    for(let i=0; i<w; i+=100) { ctx.beginPath(); ctx.moveTo(i,0); ctx.lineTo(i,h); ctx.stroke(); }
    
    // 2. LOGO HOTFLIX (Header) - CORRIGIDO
    const logoX = 100;
    const logoY = 100;
    const logoSize = 64;
    
    ctx.save();
    // Define fonte explicitamente para garantir medição correta
    ctx.font = `900 ${logoSize}px 'Inter', sans-serif`;
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';
    
    // Sombra da Logo
    ctx.shadowColor = "rgba(0,0,0,0.8)";
    ctx.shadowBlur = 30;
    ctx.shadowOffsetY = 10;

    // Desenha "HOT"
    ctx.fillStyle = "#FFFFFF";
    ctx.fillText("HOT", logoX, logoY);
    
    // Mede "HOT" com a fonte correta para posicionar "FLIX"
    const hotWidth = ctx.measureText("HOT").width;

    // Desenha "FLIX"
    ctx.fillStyle = "#ef4444"; // Brand Red
    // Pequeno ajuste negativo (-2) para kerning mais profissional
    ctx.fillText("FLIX", logoX + hotWidth - 4, logoY);
    
    ctx.restore();

    // 3. LAYOUT ESQUERDO (Info)
    const leftX = 100;
    const centerY = h/2;

    // Badge
    const badgeW = 220;
    roundedRect(leftX, centerY - 160, badgeW, 44, 22);
    ctx.fillStyle = config.accent;
    ctx.fill();
    drawText(config.badge, leftX + badgeW/2, centerY - 138, 18, "800", type === 'silver' ? '#000' : '#000', "center");

    // Título Principal
    drawText(config.title, leftX, centerY - 50, 110, "900", config.textPrimary, "left", true);

    // Features com Checkmarks
    let fy = centerY + 60;
    config.features.forEach(feat => {
        // Check circle background
        ctx.beginPath();
        ctx.arc(leftX + 20, fy, 16, 0, Math.PI*2);
        ctx.fillStyle = "rgba(255,255,255,0.1)";
        ctx.fill();
        
        // Check mark
        ctx.beginPath();
        ctx.strokeStyle = config.accent;
        ctx.lineWidth = 3;
        ctx.moveTo(leftX + 12, fy);
        ctx.lineTo(leftX + 18, fy + 6);
        ctx.lineTo(leftX + 28, fy - 6);
        ctx.stroke();

        // Texto
        drawText(feat, leftX + 60, fy, 32, "500", config.textSecondary);
        fy += 60;
    });

    // 4. CARD DE PREÇO (DIREITA) - CENTRALIZAÇÃO MATEMÁTICA PERFEITA
    const cardW = 600;
    const cardH = 650;
    const cardX = w - cardW - 150; // Margem direita 150px
    const cardY = (h - cardH) / 2;

    // Sombra profunda do card
    ctx.shadowColor = "rgba(0,0,0,0.6)";
    ctx.shadowBlur = 80;
    ctx.shadowOffsetY = 40;

    // Background do Card (Glass Dark)
    roundedRect(cardX, cardY, cardW, cardH, 40);
    ctx.fillStyle = "#0c0c0c";
    ctx.fill();

    // Borda Sutil
    ctx.shadowBlur = 0;
    ctx.shadowOffsetY = 0;
    ctx.lineWidth = 2;
    const borderGrad = ctx.createLinearGradient(cardX, cardY, cardX + cardW, cardY + cardH);
    borderGrad.addColorStop(0, "rgba(255,255,255,0.15)");
    borderGrad.addColorStop(1, "rgba(255,255,255,0.02)");
    ctx.strokeStyle = borderGrad;
    ctx.stroke();

    // -- CONTEÚDO DO CARD --
    const cx = cardX + cardW/2;
    
    // Label "Oferta Exclusiva"
    drawText("OFERTA EXCLUSIVA", cx, cardY + 80, 20, "700", "#525252", "center");

    // Preço Antigo (Riscado)
    const oldPriceY = cardY + 140;
    ctx.font = "600 30px 'Inter', sans-serif";
    const oldPriceW = ctx.measureText(config.oldPrice).width;
    drawText(config.oldPrice, cx, oldPriceY, 30, "600", "#525252", "center");
    // Linha de risco
    ctx.beginPath();
    ctx.strokeStyle = "#ef4444";
    ctx.lineWidth = 3;
    ctx.moveTo(cx - oldPriceW/2 - 10, oldPriceY);
    ctx.lineTo(cx + oldPriceW/2 + 10, oldPriceY - 10);
    ctx.stroke();

    // --- CÁLCULO DE ALINHAMENTO DO PREÇO ---
    const priceCenterY = cardY + 280;
    
    ctx.font = "600 60px 'Inter', sans-serif";
    const symbolW = ctx.measureText("R$").width;
    
    ctx.font = "900 220px 'Inter', sans-serif";
    const bigW = ctx.measureText(config.priceBig).width;
    
    ctx.font = "700 60px 'Inter', sans-serif";
    const smallW = ctx.measureText(config.priceSmall).width;

    const gap = 15;
    const totalPriceWidth = symbolW + gap + bigW + smallW;
    
    // Ponto de início (Esquerda) para que o bloco fique centralizado
    let currentX = cx - (totalPriceWidth / 2);

    // Desenha R$
    drawText("R$", currentX, priceCenterY - 60, 60, "600", "#525252", "left");
    currentX += symbolW + gap;

    // Desenha Valor Grande (Com Gradiente se for Gold)
    ctx.save();
    ctx.font = "900 220px 'Inter', sans-serif";
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    if (type === 'gold') {
        const pGrad = ctx.createLinearGradient(currentX, priceCenterY - 100, currentX, priceCenterY + 100);
        pGrad.addColorStop(0, "#fbbf24");
        pGrad.addColorStop(1, "#d97706");
        ctx.fillStyle = pGrad;
    } else if (type === 'silver') {
        // Gradiente Metálico para o Silver
        const sGrad = ctx.createLinearGradient(currentX, priceCenterY - 100, currentX, priceCenterY + 100);
        sGrad.addColorStop(0, "#ffffff");
        sGrad.addColorStop(0.5, "#cbd5e1");
        sGrad.addColorStop(1, "#94a3b8");
        ctx.fillStyle = sGrad;
    } else {
        ctx.fillStyle = config.textPrimary;
    }
    // Sombra suave no número
    ctx.shadowColor = config.glowColor;
    ctx.shadowBlur = 30;
    ctx.fillText(config.priceBig, currentX, priceCenterY);
    ctx.restore();
    
    currentX += bigW;

    // Desenha Centavos
    drawText(config.priceSmall, currentX, priceCenterY - 60, 60, "700", config.textSecondary, "left");

    // Botão Simulado
    const btnY = cardY + 500;
    const btnH = 90;
    const btnW = 400;
    roundedRect(cx - btnW/2, btnY, btnW, btnH, 16);
    ctx.fillStyle = config.accent;
    ctx.fill();

    // Texto do botão: Silver agora usa preto para contraste com o botão claro
    drawText("LIBERAR AGORA", cx, btnY + btnH/2, 32, "800", type === 'silver' ? '#0f172a' : '#000', "center");

    // Disclaimer
    drawText("Pagamento único e seguro", cx, btnY + btnH + 35, 18, "500", "#525252", "center");

    // 5. TEXTURA FINAL (High Quality Polish)
    addNoise(12, w, h);

    // 6. BARRA DE PROGRESSO (Decorativo inferior)
    ctx.fillStyle = config.accent;
    ctx.fillRect(0, h-10, w, 10);

    // --- DOWNLOAD ---
    const link = document.createElement('a');
    link.download = `HOTFLIX_BANNER_${type.toUpperCase()}_4K.jpg`;
    link.href = canvas.toDataURL('image/jpeg', 0.95);
    link.click();
    
    setIsGenerating(null);
  };

  // --- NOVA FUNÇÃO: GERAR LOGO 500x500 (PROFISSIONAL) ---
  const drawLogo = async () => {
    setIsGenerating('logo');
    await new Promise(resolve => setTimeout(resolve, 50));

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = 500;
    const h = 500;
    canvas.width = w;
    canvas.height = h;

    // Função de Ruído (Film Grain) definida localmente para drawLogo
    const addNoise = (amount: number, width: number, height: number) => {
        const imageData = ctx.getImageData(0, 0, width, height);
        const data = imageData.data;
        for (let i = 0; i < data.length; i += 4) {
            const noise = (Math.random() - 0.5) * amount;
            data[i] += noise;
            data[i + 1] += noise;
            data[i + 2] += noise;
        }
        ctx.putImageData(imageData, 0, 0);
    };

    // 1. FUNDO PROFISSIONAL (Dark Matte com Vignette)
    const bg = ctx.createRadialGradient(w/2, h/2, 0, w/2, h/2, w*0.8);
    bg.addColorStop(0, '#1a1a1a'); // Centro Grafite Escuro
    bg.addColorStop(1, '#000000'); // Bordas Preto Absoluto
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // 2. TEXTURA "CARBON FIBER" SUTIL
    ctx.fillStyle = "rgba(255,255,255,0.03)";
    for (let i = 0; i < h; i += 4) {
        ctx.fillRect(0, i, w, 1);
    }
    
    // 3. GLOW DE FUNDO (Vermelho Marca sutil na parte inferior)
    const underGlow = ctx.createRadialGradient(w/2, h, 0, w/2, h, 200);
    underGlow.addColorStop(0, "rgba(220, 38, 38, 0.3)");
    underGlow.addColorStop(1, "transparent");
    ctx.fillStyle = underGlow;
    ctx.fillRect(0, 0, w, h);

    // 4. TIPOGRAFIA HOTFLIX (Premium Glossy)
    const fontSize = 80; // Levemente menor para respiro
    ctx.font = `900 ${fontSize}px 'Inter', sans-serif`;
    ctx.textBaseline = 'middle';
    
    const hotWidth = ctx.measureText("HOT").width;
    const flixWidth = ctx.measureText("FLIX").width;
    const kerning = -2;
    const totalWidth = hotWidth + flixWidth + kerning;
    
    const startX = (w - totalWidth) / 2;
    const centerY = h / 2;

    // Sombra Projetada (Drop Shadow Profunda)
    ctx.shadowColor = "rgba(0,0,0,0.9)";
    ctx.shadowBlur = 20;
    ctx.shadowOffsetY = 15;

    // --- PALAVRA: HOT (Metálico Branco) ---
    const gradHot = ctx.createLinearGradient(startX, centerY - 40, startX, centerY + 40);
    gradHot.addColorStop(0, "#ffffff");
    gradHot.addColorStop(1, "#d4d4d8");
    ctx.fillStyle = gradHot;
    ctx.fillText("HOT", startX, centerY);

    // --- PALAVRA: FLIX (Vermelho Neon Premium) ---
    const gradFlix = ctx.createLinearGradient(startX + hotWidth, centerY - 40, startX + hotWidth, centerY + 40);
    gradFlix.addColorStop(0, "#ff4d4d"); // Vermelho Claro
    gradFlix.addColorStop(1, "#b91c1c"); // Vermelho Escuro
    ctx.fillStyle = gradFlix;
    
    // Glow específico no FLIX
    ctx.shadowColor = "rgba(220, 38, 38, 0.6)";
    ctx.shadowBlur = 40;
    ctx.shadowOffsetY = 0;
    ctx.fillText("FLIX", startX + hotWidth + kerning, centerY);

    // Reset Shadow
    ctx.shadowColor = "transparent";
    ctx.shadowBlur = 0;
    ctx.shadowOffsetY = 0;

    // 5. REFLEXO SUPERIOR (Glossy Effect)
    // Simula um brilho de vidro na metade superior
    const gloss = ctx.createLinearGradient(0, 0, 0, h/2);
    gloss.addColorStop(0, "rgba(255,255,255,0.05)");
    gloss.addColorStop(1, "transparent");
    ctx.fillStyle = gloss;
    ctx.beginPath();
    ctx.ellipse(w/2, 0, w*0.8, h*0.4, 0, 0, Math.PI * 2);
    ctx.fill();

    // 6. BORDA METÁLICA FINA
    ctx.strokeStyle = "rgba(255,255,255,0.15)";
    ctx.lineWidth = 2;
    ctx.strokeRect(1, 1, w-2, h-2);
    
    // Borda interna vermelha sutil
    ctx.strokeStyle = "rgba(220,38,38,0.2)";
    ctx.lineWidth = 1;
    ctx.strokeRect(10, 10, w-20, h-20);

    // 7. RUÍDO FINAL (Granulação de filme)
    addNoise(8, w, h);

    // Download
    const link = document.createElement('a');
    link.download = `HOTFLIX_LOGO_CHECKOUT_500x500.jpg`;
    link.href = canvas.toDataURL('image/jpeg', 0.95);
    link.click();
    
    setIsGenerating(null);
  };

  return (
    <section id="admin-banners" className="py-24 bg-[#050505] border-t border-white/5 relative overflow-hidden">
      
      <div className="container mx-auto px-4 relative z-10 text-center">
        
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full mb-6">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
            <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Engine V5 (Titanium)</span>
        </div>

        <h2 className="text-3xl md:text-5xl font-black text-white mb-4 tracking-tighter">
            Gerador de Banners <span className="text-brand-red">Checkout PRO</span>
        </h2>
        <p className="text-gray-400 mb-12 max-w-xl mx-auto">
            Gera artes 4K com alinhamento matemático corrigido e design cinematográfico.
        </p>

        <div className="flex flex-wrap justify-center gap-6">
            
            <button 
                onClick={() => drawBanner('silver')}
                disabled={!!isGenerating}
                className="group w-64 p-6 bg-[#0f172a] border border-blue-500/20 rounded-2xl hover:border-gray-400 transition-all hover:-translate-y-1"
            >
                <div className="w-12 h-12 bg-gray-500/10 rounded-lg flex items-center justify-center text-gray-300 mx-auto mb-4 border border-gray-500/20">
                    <CreditCard size={24} />
                </div>
                <h3 className="text-white font-bold mb-1">Mensal Silver</h3>
                <p className="text-gray-400/50 text-xs font-mono mb-4">DESIGN TITANIUM</p>
                {isGenerating === 'silver' ? <Loader2 className="animate-spin mx-auto text-white"/> : <span className="text-sm font-bold text-white flex items-center justify-center gap-2"><Download size={16}/> Baixar JPG</span>}
            </button>

            <button 
                onClick={() => drawBanner('gold')}
                disabled={!!isGenerating}
                className="group w-64 p-6 bg-[#1c1917] border border-yellow-500/20 rounded-2xl hover:border-yellow-500 transition-all hover:-translate-y-1"
            >
                <div className="w-12 h-12 bg-yellow-500/10 rounded-lg flex items-center justify-center text-yellow-500 mx-auto mb-4 border border-yellow-500/20">
                    <Crown size={24} />
                </div>
                <h3 className="text-white font-bold mb-1">Trimestral Gold</h3>
                <p className="text-yellow-500/50 text-xs font-mono mb-4">DESIGN LUXURY</p>
                {isGenerating === 'gold' ? <Loader2 className="animate-spin mx-auto text-white"/> : <span className="text-sm font-bold text-white flex items-center justify-center gap-2"><Download size={16}/> Baixar JPG</span>}
            </button>

            <button 
                onClick={() => drawBanner('black')}
                disabled={!!isGenerating}
                className="group w-64 p-6 bg-[#09090b] border border-red-500/20 rounded-2xl hover:border-red-500 transition-all hover:-translate-y-1"
            >
                <div className="w-12 h-12 bg-red-500/10 rounded-lg flex items-center justify-center text-red-500 mx-auto mb-4 border border-red-500/20">
                    <Zap size={24} />
                </div>
                <h3 className="text-white font-bold mb-1">Vitalício Black</h3>
                <p className="text-red-500/50 text-xs font-mono mb-4">DESIGN STEALTH</p>
                {isGenerating === 'black' ? <Loader2 className="animate-spin mx-auto text-white"/> : <span className="text-sm font-bold text-white flex items-center justify-center gap-2"><Download size={16}/> Baixar JPG</span>}
            </button>
            
             <button 
                onClick={drawLogo}
                disabled={!!isGenerating}
                className="group w-64 p-6 bg-[#151515] border border-white/20 rounded-2xl hover:border-white transition-all hover:-translate-y-1"
            >
                <div className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center text-white mx-auto mb-4 border border-white/20">
                    <ImageIcon size={24} />
                </div>
                <h3 className="text-white font-bold mb-1">Logo Checkout</h3>
                <p className="text-gray-500 text-xs font-mono mb-4">500x500 PREMIUM</p>
                {isGenerating === 'logo' ? <Loader2 className="animate-spin mx-auto text-white"/> : <span className="text-sm font-bold text-white flex items-center justify-center gap-2"><Download size={16}/> Baixar JPG</span>}
            </button>

        </div>

        <canvas ref={canvasRef} className="hidden" />
      </div>
    </section>
  );
};

export default CheckoutBanners;