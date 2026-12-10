import { useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import AboutDoctor from './components/AboutDoctor';
import MarketingFeature from './components/MarketingFeature';
import Solutions from './components/Solutions';
import LentesResultados from './components/LentesResultados';
import HowItWorks from './components/HowItWorks';
import Testimonials from './components/Testimonials';
import Transformations from './components/Transformations';
import FAQ from './components/FAQ';
import Scheduling from './components/Scheduling';
import Location from './components/Location';
import Footer from './components/Footer';
import FloatingDecorations from './components/FloatingDecorations';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import mainBg from './assets/fundo_vinho.webp';
import Lenis from 'lenis';

function App() {
  useEffect(() => {
    // Initialise Lenis smooth scroll
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => 1 - Math.pow(1 - t, 4), // Easing curve for a gorgeous, smooth easeOutQuart deceleration
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 1.0,
      smoothTouch: false, // Maintain native touch inertia scroll for best mobile physics
      touchMultiplier: 1.5,
    });

    window.lenis = lenis;

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    // Sync all anchor link clicks to Lenis smooth scrollTo method
    const handleAnchorClick = (e) => {
      const target = e.target.closest('a[href^="#"]');
      if (target) {
        const targetId = target.getAttribute('href');
        if (targetId && targetId !== '#') {
          const element = document.querySelector(targetId);
          if (element) {
            e.preventDefault();
            lenis.scrollTo(element, {
              offset: -80, // Accounts for sticky header height
              duration: 1.4,
              easing: (t) => 1 - Math.pow(1 - t, 4)
            });
          }
        }
      }
    };
    document.addEventListener('click', handleAnchorClick);

    // Links de fora com âncora (ex.: drakamillevieira.com/#servicos no Perfil da Empresa):
    // o navegador procura a seção antes do React montar a página, então rolamos aqui.
    let hashTimer;
    const hash = window.location.hash;
    if (hash && hash.length > 1 && hash !== '#privacidade') {
      const irParaHash = () => {
        let alvo = null;
        try { alvo = document.querySelector(hash); } catch { /* hash inválido */ }
        if (alvo) lenis.scrollTo(alvo, { offset: -80, immediate: true });
      };
      hashTimer = setTimeout(irParaHash, 150);
      window.addEventListener('load', irParaHash, { once: true });
    }

    return () => {
      clearTimeout(hashTimer);
      cancelAnimationFrame(rafId);
      lenis.destroy();
      window.lenis = null;
      document.removeEventListener('click', handleAnchorClick);
    };
  }, []);

  return (
    <div 
      className="min-h-screen bg-cover bg-center bg-fixed relative z-0"
      style={{ backgroundImage: `url('${mainBg}')` }}
    >
      <FloatingDecorations />
      <Header />
      <main className="relative z-10">
        <Hero />
        
        {/* Fundo neutro e liso, o mesmo tom claro dos Depoimentos: deixa fotos e textos em destaque */}
        <div className="relative overflow-hidden bg-background-soft">
          <div className="relative z-10">
            <MarketingFeature />
            <Solutions />
            <LentesResultados />
            <HowItWorks />
          </div>
        </div>

        <AboutDoctor />

        <Testimonials />
        <Location />
        <Transformations />
        <FAQ />
        <Scheduling />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export default App;
