import { useEffect, useState } from 'react';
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
import { ArrowRight } from 'lucide-react';
import Lenis from 'lenis';

// Monta as seções de baixo uma por vez, quando o navegador está livre, para o topo aparecer
// rápido e o celular não travar. Qualquer toque/tecla/rolagem monta tudo na hora,
// e links com âncora (ex.: /#servicos) já abrem com a página inteira.
const TOTAL_SECOES = 12;
function useMontagemGradual(total) {
  const [montadas, setMontadas] = useState(() => (window.location.hash.length > 1 ? total : 0));

  useEffect(() => {
    if (montadas >= total) return undefined;
    const ocioso = window.requestIdleCallback || ((cb) => setTimeout(cb, 60));
    const cancelar = window.cancelIdleCallback || clearTimeout;
    const id = ocioso(() => setMontadas((n) => Math.min(total, n + 1)), { timeout: 1200 });
    const tudo = () => setMontadas(total);
    const eventos = ['pointerdown', 'keydown', 'wheel', 'touchstart'];
    eventos.forEach((ev) => window.addEventListener(ev, tudo, { passive: true, once: true }));
    return () => {
      cancelar(id);
      eventos.forEach((ev) => window.removeEventListener(ev, tudo));
    };
  }, [montadas, total]);

  return montadas;
}

function App() {
  const montadas = useMontagemGradual(TOTAL_SECOES);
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
      className="min-h-screen bg-cover bg-center md:bg-fixed relative z-0"
      style={{ backgroundImage: `url('${mainBg}')` }}
    >
      {montadas >= 12 && <FloatingDecorations />}
      {/* Faixa do topo: leva quem está com dor direto para a página de urgência */}
      <a
        href="/servicos/urgencia-odontologica/"
        className="relative z-10 flex items-center justify-center gap-2 min-h-[44px] px-4 bg-rose-gold text-vinho text-[12px] font-bold uppercase tracking-[0.18em] hover:bg-rose-gold-light transition-colors"
      >
        Urgência 24 horas
        <ArrowRight className="w-4 h-4" aria-hidden="true" />
      </a>
      <Header />
      <main className="relative z-10">
        <Hero />
        
        {/* Fundo neutro e liso, o mesmo tom claro dos Depoimentos: deixa fotos e textos em destaque */}
        {montadas >= 1 && (
          <div className="relative overflow-hidden bg-background-soft">
            <div className="relative z-10">
              <MarketingFeature />
              {montadas >= 2 && <Solutions />}
              {montadas >= 3 && <LentesResultados />}
              {montadas >= 4 && <HowItWorks />}
            </div>
          </div>
        )}

        {montadas >= 5 && <AboutDoctor />}

        {montadas >= 6 && <Testimonials />}
        {montadas >= 7 && <Location />}
        {montadas >= 8 && <Transformations />}
        {montadas >= 9 && <FAQ />}
        {montadas >= 10 && <Scheduling />}
      </main>
      {montadas >= 11 && <Footer />}
      <FloatingWhatsApp />
    </div>
  );
}

export default App;
