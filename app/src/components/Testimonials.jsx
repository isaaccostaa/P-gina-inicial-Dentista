import { useRef, useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { googleReviews } from '../data/reviews';
import logoverification from '../assets/selo-verificado.webp';
import logoGoogle from '../assets/logo-google.webp';

export default function Testimonials() {
  const scrollRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoplayActive, setIsAutoplayActive] = useState(true);
  const isHoveredRef = useRef(false);
  const retomarEmRef = useRef(0); // depois do toque, espera a rolagem do dedo terminar
  const itemWidthRef = useRef(0);
  const scrollSpeed = 0.6; // Speed in pixels per frame

  const updateItemWidth = useCallback(() => {
    if (scrollRef.current) {
      const child = scrollRef.current.children[0];
      if (child) {
        itemWidthRef.current = child.offsetWidth + (window.innerWidth >= 768 ? 32 : 24);
      }
    }
  }, []);

  const handleScroll = useCallback(() => {
    if (scrollRef.current) {
      const scrollPosition = scrollRef.current.scrollLeft;
      if (itemWidthRef.current === 0) {
        updateItemWidth();
      }
      const itemWidth = itemWidthRef.current || 400;
      const totalItems = googleReviews.length;
      const newIndex = Math.round(scrollPosition / itemWidth) % totalItems;
      setActiveIndex(newIndex);
    }
  }, [updateItemWidth]);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) {
      el.addEventListener('scroll', handleScroll, { passive: true });
      updateItemWidth();
      handleScroll();
      return () => el.removeEventListener('scroll', handleScroll);
    }
  }, [handleScroll, updateItemWidth]);

  // Update item width on window resize
  useEffect(() => {
    window.addEventListener('resize', updateItemWidth);
    return () => window.removeEventListener('resize', updateItemWidth);
  }, [updateItemWidth]);

  // Global scroll listener to detect when user moves to another part of the page and resume autoplay
  useEffect(() => {
    let lastScrollTop = window.scrollY;

    const handleWindowScroll = () => {
      const currentScrollTop = window.scrollY;
      if (!isAutoplayActive && Math.abs(currentScrollTop - lastScrollTop) > 30) {
        setIsAutoplayActive(true);
      }
      lastScrollTop = currentScrollTop;
    };

    window.addEventListener('scroll', handleWindowScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleWindowScroll);
  }, [isAutoplayActive]);

  // Autoplay functionality using requestAnimationFrame for continuous, ultra-smooth scrolling
  useEffect(() => {
    if (!isAutoplayActive) return;

    let animationFrameId;
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const animate = () => {
      if (!isAutoplayActive) return;

      if (!isHoveredRef.current && performance.now() > retomarEmRef.current) {
        if (itemWidthRef.current === 0) {
          updateItemWidth();
        }
        const itemWidth = itemWidthRef.current || 400;
        const firstSetWidth = itemWidth * googleReviews.length;

        let nextScrollLeft = scrollContainer.scrollLeft + scrollSpeed;

        // Wrap around seamlessly when reaching the end of the first duplicate set
        if (nextScrollLeft >= firstSetWidth) {
          nextScrollLeft -= firstSetWidth;
        }

        scrollContainer.scrollLeft = nextScrollLeft;
      }
      animationFrameId = requestAnimationFrame(animate);
    };

    // Só anda enquanto a seção está na tela: fora dela gastava bateria e travava a rolagem do celular
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(animationFrameId);
      if (entry.isIntersecting) animationFrameId = requestAnimationFrame(animate);
    });
    observer.observe(scrollContainer);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(animationFrameId);
    };
  }, [isAutoplayActive, updateItemWidth]);

  // Dynamic pause on hover/touch
  useEffect(() => {
    const handleMouseEnter = () => {
      isHoveredRef.current = true;
    };
    const handleMouseLeave = () => {
      isHoveredRef.current = false;
    };

    const handleTouchEnd = () => {
      isHoveredRef.current = false;
      retomarEmRef.current = performance.now() + 2500;
    };

    const el = scrollRef.current;
    if (el) {
      el.addEventListener('mouseenter', handleMouseEnter);
      el.addEventListener('mouseleave', handleMouseLeave);
      el.addEventListener('touchstart', handleMouseEnter, { passive: true });
      el.addEventListener('touchend', handleTouchEnd, { passive: true });
      el.addEventListener('touchcancel', handleTouchEnd, { passive: true });
    }

    return () => {
      if (el) {
        el.removeEventListener('mouseenter', handleMouseEnter);
        el.removeEventListener('mouseleave', handleMouseLeave);
        el.removeEventListener('touchstart', handleMouseEnter);
        el.removeEventListener('touchend', handleTouchEnd);
        el.removeEventListener('touchcancel', handleTouchEnd);
      }
    };
  }, []);

  const scrollLeft = () => {
    setIsAutoplayActive(false);

    if (scrollRef.current) {
      if (itemWidthRef.current === 0) {
        updateItemWidth();
      }
      const itemWidth = itemWidthRef.current || 400;
      const currentScroll = scrollRef.current.scrollLeft;
      const targetScroll = Math.round(currentScroll / itemWidth) * itemWidth - itemWidth;
      
      scrollRef.current.scrollTo({ left: targetScroll, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    setIsAutoplayActive(false);

    if (scrollRef.current) {
      if (itemWidthRef.current === 0) {
        updateItemWidth();
      }
      const itemWidth = itemWidthRef.current || 400;
      const currentScroll = scrollRef.current.scrollLeft;
      const targetScroll = Math.round(currentScroll / itemWidth) * itemWidth + itemWidth;
      
      scrollRef.current.scrollTo({ left: targetScroll, behavior: 'smooth' });
    }
  };

  const reviewsToRender = [...googleReviews, ...googleReviews, ...googleReviews];

  return (
    <section id="depoimentos" className="py-14 md:py-16 lg:py-20 bg-background-soft relative overflow-hidden">
      <style>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>
      
      <div className="max-w-[1500px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 mb-10 md:mb-12 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="text-center md:text-left md:flex-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="eyebrow mb-5"
            >
              Avaliações no Google
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-[33px] md:text-[40px] lg:text-[48px] xl:text-[54px] font-semibold text-vinho mb-4 md:mb-5 leading-[1.02]"
            >
              O que dizem sobre <br />
              <span className="italic font-medium text-rose-gold-dark">nosso atendimento</span>
            </motion.h2>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-white p-6 rounded-[2rem] shadow-premium border border-slate-100 flex flex-col items-center text-center w-full max-w-[260px] md:max-w-[280px] mx-auto md:mx-0 shrink-0"
          >
            <div className="flex items-center gap-1 text-yellow-400 mb-2">
              <span className="font-heading text-4xl font-semibold text-vinho mr-2">5.0</span>
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-current" />
                ))}
              </div>
              <img src={logoverification} alt="Verificado" loading="lazy" decoding="async" className="w-7 h-7 object-contain ml-2" />
            </div>
            <img src={logoGoogle} width={171} height={96} alt="Google Reviews" loading="lazy" decoding="async" className="h-8 md:h-9 object-contain mt-4 opacity-80" />
          </motion.div>
        </div>
      </div>
 
      {/* Slider Interativo */}
      <div className="relative max-w-[1600px] mx-auto group">
        
        {/* Seta Esquerda */}
        <button 
          onClick={scrollLeft}
          className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 flex items-center justify-center bg-white/80 backdrop-blur-md text-slate-600 hover:text-white hover:bg-[#B5526C] active:bg-[#8B3B4B] rounded-full shadow-xl border border-slate-200 transition-all active:scale-95 md:opacity-0 md:group-hover:opacity-100"
          aria-label="Anterior"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        
        {/* Seta Direita */}
        <button 
          onClick={scrollRight}
          className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 flex items-center justify-center bg-white/80 backdrop-blur-md text-slate-600 hover:text-white hover:bg-[#B5526C] active:bg-[#8B3B4B] rounded-full shadow-xl border border-slate-200 transition-all active:scale-95 md:opacity-0 md:group-hover:opacity-100"
          aria-label="Próximo"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
 
        {/* Container Scrollável */}
        <div 
          ref={scrollRef}
          className={`flex gap-6 md:gap-8 carrossel-casos overflow-x-auto py-10 px-6 md:px-16 hide-scrollbar ${
            isAutoplayActive ? '' : 'snap-x snap-mandatory scroll-smooth'
          }`}
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none', WebkitOverflowScrolling: 'touch' }}
        >
          {reviewsToRender.map((review, index) => (
            <div 
              key={index}
              className="w-[74vw] sm:w-[360px] md:w-[380px] lg:w-[320px] xl:w-[340px] flex-shrink-0 snap-center bg-white p-6 md:p-7 rounded-[28px] md:rounded-[2rem] border border-slate-100 shadow-premium hover:shadow-2xl transition-all duration-500 group flex flex-col"
            >
              <div className="flex items-center gap-1 mb-4 text-yellow-400">
                <div className="flex items-center gap-1">
                  {[...Array(review.stars)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <img src={logoverification} alt="Verificado" loading="lazy" decoding="async" className="w-5 h-5 md:w-6 md:h-6 object-contain ml-2" />
              </div>
              
              <p className="text-[14px] md:text-[15px] text-slate-600 mb-6 leading-relaxed flex-grow">
                "{review.text}"
              </p>
 
              <div className="flex items-center gap-4 mt-auto">
                <div className="w-10 h-10 rounded-full bg-marfim flex items-center justify-center font-semibold text-rose-gold-dark text-lg overflow-hidden border border-slate-200 shrink-0">
                  {review.avatar ? (
                    <img src={review.avatar} alt={review.author} loading="lazy" className="w-full h-full object-cover" />
                  ) : (
                    review.author.charAt(0)
                  )}
                </div>
                <div>
                  <p className="font-semibold text-vinho leading-tight">{review.author}</p>
                  <p className="text-xs text-slate-500 font-medium">Avaliação no Google</p>
                </div>
                <img src={logoGoogle} width={171} height={96} alt="Google" loading="lazy" decoding="async" className="h-4 w-auto ml-auto opacity-30 shrink-0" />
              </div>
            </div>
          ))}
        </div>

        {/* Gradientes laterais (Apenas visuais) */}
        <div className="absolute inset-y-0 left-0 w-8 md:w-24 bg-gradient-to-r from-slate-50 to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-8 md:w-24 bg-gradient-to-l from-slate-50 to-transparent z-10 pointer-events-none" />
      </div>

      {/* Indicadores (Dots) */}
      <div className="flex justify-center items-center gap-2 mt-4 flex-wrap px-4">
        {googleReviews.map((_, index) => (
          <button 
            key={index}
            onClick={() => {
              setIsAutoplayActive(false);
              if (scrollRef.current) {
                if (itemWidthRef.current === 0) {
                  updateItemWidth();
                }
                const itemWidth = itemWidthRef.current || 400;
                const scrollPos = (index * itemWidth) - (scrollRef.current.clientWidth / 2) + (itemWidth / 2);
                scrollRef.current.scrollTo({ left: scrollPos, behavior: 'smooth' });
              }
            }}
            aria-label={`Ir para depoimento ${index + 1}`}
            className="group/ponto min-w-[24px] h-6 px-1 flex items-center justify-center"
          >
            <span className={`block transition-all duration-300 rounded-full ${
              activeIndex === index ? 'w-8 h-2 bg-vinho' : 'w-2 h-2 bg-slate-300 group-hover/ponto:bg-slate-400'
            }`} />
          </button>
        ))}
      </div>

      <div className="text-center mt-16 px-4">
        <a 
          href="https://www.google.com/search?q=Dra.+Kamille+Vieira+São+Carlos+avaliações" 
          target="_blank" 
          rel="noopener noreferrer"
          className="w-full max-w-[320px] mx-auto inline-flex items-center justify-center gap-3 px-8 py-4 bg-white text-slate-900 border border-slate-200 rounded-2xl font-bold text-sm uppercase tracking-widest hover:bg-slate-50 hover:shadow-lg hover:border-[#B5526C]/30 transition-all duration-500 ease-out hover:-translate-y-1 hover:scale-[1.02] active:scale-[0.98]"
        >
          Ver todas no Google Maps
        </a>
      </div>
    </section>
  );
}
