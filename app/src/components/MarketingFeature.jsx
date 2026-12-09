import { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Heart, Play } from 'lucide-react';
import videoMkt from '../assets/videomkt_web.mp4';
import videoPoster from '../assets/videomkt-poster.webp';
import WhatsAppIcon from './WhatsAppIcon';

// Capa do vídeo: degradê suave embaixo, play dourado com pulso discreto e convite para assistir
function CapaPlay({ onPlay }) {
  return (
    <button
      type="button"
      onClick={onPlay}
      aria-label="Assistir ao vídeo da Dra. Kamille"
      className="absolute inset-0 z-10 flex flex-col items-center justify-center cursor-pointer bg-gradient-to-t from-[#1D0509]/80 via-[#1D0509]/10 to-transparent group/play"
    >
      <span className="relative flex items-center justify-center">
        <span className="absolute w-24 h-24 rounded-full bg-rose-gold/40 animate-ping [animation-duration:2.2s]" />
        <span className="relative w-20 h-20 md:w-24 md:h-24 rounded-full btn-gold !p-0 !gap-0 flex items-center justify-center shadow-[0_18px_45px_-10px_rgba(218,167,140,0.9)] ring-4 ring-white/70 transition-transform duration-300 group-hover/play:scale-110 group-active/play:scale-95">
          <Play className="w-8 h-8 md:w-9 md:h-9 text-vinho fill-vinho translate-x-[3px]" />
        </span>
      </span>
      <span className="absolute bottom-6 inset-x-0 text-center">
        <span className="block text-[11px] font-semibold uppercase tracking-[0.25em] text-rose-gold-light">Assista ao vídeo</span>
        <span className="block mt-1 font-heading text-[22px] text-white">Conheça a Dra. Kamille</span>
      </span>
    </button>
  );
}

export default function MarketingFeature() {
  const [isMobile, setIsMobile] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef(null);

  useEffect(() => {
    // Detect mobile viewport (lg breakpoint is 1024px)
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handlePlay = () => {
    if (videoRef.current) {
      videoRef.current.play().catch(err => {
        console.error("Error playing video:", err);
      });
      setIsPlaying(true);
    }
  };

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting && !video.paused) {
          video.pause();
          setIsPlaying(false);
        }
      },
      { threshold: 0.45 }
    );

    observer.observe(video);

    return () => {
      observer.unobserve(video);
      observer.disconnect();
    };
  }, [isMobile]); // Re-bind observer if active element changes due to resize

  return (
    <section id="diferenciais" className="pt-12 md:pt-16 lg:pt-20 pb-6 md:pb-8 bg-transparent overflow-hidden">
      <div className="max-w-[1500px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-14 xl:gap-16">

          {/* Left Column: Vertical Video (Reel Style) - HIDDEN ON MOBILE, VISIBLE ON DESKTOP */}
          <div className="hidden lg:block lg:w-auto lg:shrink-0 relative w-full">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative rounded-[3rem] overflow-hidden shadow-2xl bg-slate-900 aspect-[9/16] w-[340px] xl:w-[380px] mx-auto lg:mx-0 group ring-1 ring-black/5"
            >
              {!isMobile && (
                <>
                  <video
                    ref={videoRef}
                    src={videoMkt}
                    poster={videoPoster}
                    loop
                    playsInline
                    controls={isPlaying}
                    onPlay={() => setIsPlaying(true)}
                    onPause={() => setIsPlaying(false)}
                    preload="metadata"
                    className="w-full h-full object-cover"
                  />
                  {!isPlaying && <CapaPlay onPlay={handlePlay} />}
                </>
              )}
            </motion.div>
          </div>

          {/* Right Column: Content */}
          <div className="w-full lg:flex-1 lg:min-w-0 text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="eyebrow mb-6"
            >
              Diferenciais
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-[42px] lg:text-[56px] xl:text-[64px] font-semibold text-vinho leading-[1.02] mb-6 md:mb-8"
            >
              Naturalidade, <br />
              tecnologia e <span className="italic font-medium text-rose-gold-dark">harmonia.</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-[16px] md:text-lg text-slate-500 leading-relaxed mb-8 md:mb-12 max-w-2xl"
            >
              Unimos tecnologia, estética e planejamento personalizado para proporcionar tratamentos realizados com precisão, naturalidade e atenção em cada detalhe.
            </motion.p>

            {/* Feature Cards Grid */}
            <div className="grid md:grid-cols-2 gap-6 mb-8 md:mb-10">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="p-6 md:p-8 lg:p-6 xl:p-8 bg-slate-50 rounded-[28px] md:rounded-[2rem] border border-slate-100 hover:bg-white hover:shadow-premium transition-all duration-500"
              >
                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm mb-6">
                  <Sparkles className="w-6 h-6 text-brand-base" />
                </div>
                <h3 className="text-lg font-semibold text-vinho mb-3 leading-snug">Tecnologia pensada para resultados naturais</h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  Utilizamos recursos modernos para proporcionar mais precisão, conforto e eficiência em cada etapa do tratamento.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="p-6 md:p-8 lg:p-6 xl:p-8 bg-slate-50 rounded-[28px] md:rounded-[2rem] border border-slate-100 hover:bg-white hover:shadow-premium transition-all duration-500"
              >
                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm mb-6">
                  <Heart className="w-6 h-6 text-brand-base" />
                </div>
                <h3 className="text-lg font-semibold text-vinho mb-3 leading-snug">Atendimento realizado de forma individualizada</h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  Cada procedimento é conduzido com atenção aos detalhes e planejamento personalizado para cada necessidade.
                </p>
              </motion.div>
            </div>

            {/* Mobile Video Container - ONLY VISIBLE ON MOBILE */}
            <div className="block lg:hidden w-full relative mb-10">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="relative rounded-[28px] md:rounded-[3rem] overflow-hidden shadow-2xl bg-slate-900 aspect-[9/16] max-w-[300px] sm:max-w-[360px] mx-auto group"
              >
                {isMobile && (
                  <>
                    <video
                      ref={videoRef}
                      src={videoMkt}
                      poster={videoPoster}
                      loop
                      playsInline
                      controls={isPlaying}
                      onPlay={() => setIsPlaying(true)}
                      onPause={() => setIsPlaying(false)}
                      preload="metadata"
                      className="w-full h-full object-cover"
                    />
                    {!isPlaying && <CapaPlay onPlay={handlePlay} />}
                  </>
                )}
              </motion.div>
            </div>

            {/* CTA Button centered on mobile, left-aligned on desktop */}
            <div className="flex justify-center lg:justify-start w-full">
              <motion.a
                href="#secao-agendamento"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
                className="btn-gold w-full sm:w-auto max-w-[320px] sm:max-w-none mx-auto lg:mx-0 px-10 py-5 group"
              >
                <WhatsAppIcon className="w-5 h-5 group-hover:scale-110 transition-transform" />
                Agendar avaliação
              </motion.a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
