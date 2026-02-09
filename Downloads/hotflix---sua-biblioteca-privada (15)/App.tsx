import React, { Suspense } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import SocialProof from './components/SocialProof';
import Pixel from './components/Pixel'; 
import ContentProtection from './components/ContentProtection'; // Importação do sistema anti-roubo

// --- OTIMIZAÇÃO EXTREMA: CODE SPLITTING ---
// Componentes pesados são carregados apenas quando necessários.
// Isso libera o processador de celulares fracos para renderizar o topo instantaneamente.
const PlatformPreview = React.lazy(() => import('./components/PlatformPreview'));
const VideoTeaser = React.lazy(() => import('./components/VideoTeaser'));
const BeforeAfter = React.lazy(() => import('./components/BeforeAfter'));
const PainPoints = React.lazy(() => import('./components/PainPoints'));
const ValueStack = React.lazy(() => import('./components/ValueStack'));
const Reviews = React.lazy(() => import('./components/Reviews'));
const Pricing = React.lazy(() => import('./components/Pricing'));
const Scarcity = React.lazy(() => import('./components/Scarcity'));
const Guarantee = React.lazy(() => import('./components/Guarantee'));
const Faq = React.lazy(() => import('./components/Faq'));
const Footer = React.lazy(() => import('./components/Footer'));
const StickyCTA = React.lazy(() => import('./components/StickyCTA'));
const SalesNotifier = React.lazy(() => import('./components/SalesNotifier'));

// Fallback ultraleve para não piscar a tela
const SectionLoader = () => <div className="w-full h-24 bg-[#020202]"></div>;

function App() {
  return (
    <div className="bg-brand-black text-white min-h-screen font-sans selection:bg-brand-red selection:text-white">
      {/* Ativação da Blindagem de Conteúdo */}
      <ContentProtection />
      
      {/* Pixel Carregado no topo da árvore para garantir execução, mas não bloqueia render */}
      <Pixel />
      
      <Header />
      
      <main>
        {/* Carregamento prioritário (Eager) - Esses não podem ter content-visibility */}
        <Hero />
        <SocialProof />
        
        {/* Carregamento diferido (Lazy) com ISOLAMENTO DE RENDERIZAÇÃO 
            A classe 'render-optimize' aplica 'content-visibility: auto', 
            fazendo o browser IGNORAR o cálculo de layout até que a seção esteja perto de aparecer.
        */}
        <div className="render-optimize">
          <Suspense fallback={<SectionLoader />}>
            <PlatformPreview />
          </Suspense>

          <Suspense fallback={<SectionLoader />}>
            <VideoTeaser />
          </Suspense>

          <Suspense fallback={<SectionLoader />}>
            <BeforeAfter />
          </Suspense>

          <Suspense fallback={<SectionLoader />}>
            <PainPoints />
          </Suspense>

          <Suspense fallback={<SectionLoader />}>
            <ValueStack />
          </Suspense>

          <Suspense fallback={<SectionLoader />}>
            <Reviews />
          </Suspense>

          <Suspense fallback={<SectionLoader />}>
            <Pricing />
          </Suspense>

          <Suspense fallback={<SectionLoader />}>
            <Guarantee />
          </Suspense>

          <Suspense fallback={<SectionLoader />}>
            <Faq />
          </Suspense>

          <Suspense fallback={<SectionLoader />}>
            <Scarcity />
          </Suspense>
        </div>
      </main>
      
      {/* Rodapé também isolado */}
      <div className="render-optimize">
        <Suspense fallback={null}>
          <Footer />
        </Suspense>
      </div>

      <Suspense fallback={null}>
        <StickyCTA />
        <SalesNotifier />
      </Suspense>
    </div>
  );
}

export default App;