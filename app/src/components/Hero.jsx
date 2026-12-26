import { useState, useEffect, useRef } from 'react';
import { motion, useInView, animate } from 'framer-motion';
import perfilImg from '../assets/perfil-hero.webp';
import perfilImg720 from '../assets/perfil-hero-720.webp';
import WhatsAppIcon from './WhatsAppIcon';
import logo from '../assets/logo-kv.webp';

function AnimatedCounter({ from, to, duration = 2 }) {
  const [count, setCount] = useState(from);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (isInView) {
      const controls = animate(from, to, {
        duration: duration,
        onUpdate: (value) => {
          setCount(Math.round(value));
        }
      });
      return () => controls.stop();
    }
  }, [isInView, from, to, duration]);

  return <span ref={ref}>{count.toLocaleString('pt-BR')}</span>;
}

// As duas versões da foto (celular e computador) usam a mesma lista, para o navegador baixar um arquivo só
const fotoResponsiva = {
  src: perfilImg,
  srcSet: `${perfilImg720} 720w, ${perfilImg} 1100w`,
  sizes: '(max-width: 767px) 92vw, 42vw',
};

export default function Hero() {
  return (
    <>
      {/* MOBILE HERO (Visible only on screens < 768px - Clean, Elegant & Institutional) */}
      <section 
        className="md:hidden pt-12 pb-8 flex flex-col w-full relative overflow-hidden"
        style={{
          background: 'linear-gradient(180deg, #1D0509 0%, #24060B 45%, #2B0810 100%)'
        }}
      >
        {/* Atmosfera de Luz Premium */}
        <div className="absolute top-[10%] left-[-20%] w-[60%] h-[40%] pointer-events-none" style={{ background: 'radial-gradient(closest-side, rgba(181,82,108,0.10), rgba(181,82,108,0.050) 45%, transparent)' }} />
        <div className="absolute bottom-[20%] right-[-25%] w-[70%] h-[40%] pointer-events-none" style={{ background: 'radial-gradient(closest-side, rgba(139,59,75,0.15), rgba(139,59,75,0.075) 45%, transparent)' }} />

        <div className="max-w-md mx-auto px-6 w-full flex flex-col items-center z-10">
          {/* 1. Logo no topo - Premium, centralizado e com destaque */}
          <motion.div 
            initial={{ scale: 0.95 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full flex justify-center mb-7"
          >
            <img
              src={logo}
              width={600}
              height={210}
              alt="Dra. Kamille Gallego Vieira"
              className="w-[200px] max-w-[70%] mx-auto object-contain"
            />
          </motion.div>

          {/* 2. Título grande centralizado com destaque serifado/itálico em Dourado/Bege */}
          <motion.h1
            initial={{ y: 20 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="font-heading text-[38px] font-semibold text-white leading-[1.02] text-center mb-6"
          >
            Transformando <br />
            sorrisos <br />
            <span className="italic font-medium text-rose-gold">em São Carlos</span>
            {/* Faz parte do título para o Google ler "dentista" e "lentes/facetas em resina" no H1 */}
            <span className="eyebrow eyebrow-dark eyebrow-center !text-[10px] !tracking-[0.16em] !gap-2 font-sans not-italic mt-5 !flex justify-center flex-wrap text-center leading-normal">Dentista · Lentes em resina (facetas)</span>
          </motion.h1>

          {/* 3. Texto de apoio (Subtexto menor e elegante) */}
          <motion.p
            initial={{ y: 20 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-[14px] text-white/75 text-center leading-relaxed mb-8 max-w-[340px]"
          >
            Seu sorriso merece <strong>cuidado, atenção e confiança.</strong> Mais do que transformar sorrisos, meu propósito é devolver <strong>autoestima e segurança</strong> através de tratamentos odontológicos completos e humanizados.
          </motion.p>

          {/* 4. Botão principal */}
          <motion.div
            initial={{ y: 20 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="w-full flex justify-center mb-10"
          >
            <a
              href="#secao-agendamento"
              className="btn-gold w-full max-w-[280px] px-6 py-4"
            >
              <WhatsAppIcon className="w-5 h-5" />
              Agendar avaliação
            </a>
          </motion.div>

          {/* 5. Foto da Dra. Kamille integrada */}
          <motion.div
            initial={{ y: 30 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="w-full relative px-2 mt-4"
          >
            <div className="relative w-full rounded-[2.5rem] overflow-hidden">
              <img
                {...fotoResponsiva}
              width={1100}
              height={1451}
                alt="Dra. Kamille Gallego Vieira, dentista em São Carlos"
                fetchPriority="high"
                className="w-full h-auto object-cover border border-white/5 object-center"
                style={{ maxHeight: '420px', objectPosition: 'center 20%' }}
              />
              {/* Gradiente escuro para integrar a foto ao fundo da página (termina em #2B0810) */}
              <div 
                className="absolute inset-x-0 bottom-0 h-28 pointer-events-none"
                style={{
                  background: 'linear-gradient(to top, #2B0810 0%, transparent 100%)'
                }}
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* DESKTOP/TABLET HERO (Visible only on screens >= 768px - Kept exactly identical to original structure) */}
      <section 
        className="hidden md:flex relative min-h-[72vh] lg:min-h-[78vh] items-center overflow-hidden pt-16 md:pt-20 lg:pt-16 pb-16 md:pb-20 lg:pb-16 w-full"
        style={{
          background: 'linear-gradient(135deg, #1D0509 0%, #2B0810 50%, #130306 100%)'
        }}
      >
        {/* Textura de seda no fundo, para o vinho não ficar liso */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none" aria-hidden="true">
          <div className="hero-seda" />
          <div className="hero-seda-faixa top-[48%]" />
          <div className="hero-seda-brilho top-[56%]" />
          <div className="hero-seda-brilho top-[70%] opacity-60" />
          <div className="hero-seda-faixa top-[82%] opacity-80" />
          <div className="hero-seda-brilho top-[88%] opacity-40" />
        </div>

        {/* Foto da doutora em painel à direita, com borda reta e fio claro (sem esfumado lateral) */}
        <div className="hidden md:block absolute right-0 top-0 bottom-0 md:w-[42%] lg:w-[36%] z-0 overflow-hidden border-l border-white/10">
          <img
            {...fotoResponsiva}
              width={1100}
              height={1451}
            alt="Dra. Kamille Gallego Vieira, dentista em São Carlos"
            fetchPriority="high"
            className="w-full h-full object-cover select-none pointer-events-none"
            style={{ objectPosition: 'center 22%' }}
          />
          {/* Leve escurecimento na base para a foto assentar no fundo vinho */}
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#1D0509]/70 to-transparent pointer-events-none" />
        </div>

        <div className="max-w-[1500px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 w-full relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">

            {/* Left Content */}
            <div className="flex-1 text-left z-10 px-0 md:px-0 w-full">

              {/* Text restricted to 70% on mobile to keep Dra. Kamille's face clear while giving titles more space */}
              {/* Tablet e notebook pequeno: texto à esquerda, foto em painel à direita, sem texto por cima do rosto */}
              <div className="md:max-w-[54%] lg:max-w-none">
                <motion.div
                  initial={{ y: 20 }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.6 }}
                  className="eyebrow eyebrow-dark mb-4 md:mb-7"
                >
                  <span>
                    Dentista em São Carlos · <span className="text-rose-gold-light">
                      +<AnimatedCounter from={0} to={1000} duration={2.5} />
                    </span>{" "}
                    pacientes
                  </span>
                </motion.div>

                <motion.p
                  aria-hidden="true"
                  initial={{ y: 30 }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className="font-heading text-[50px] lg:text-[80px] xl:text-[92px] font-semibold text-white leading-[1.02] lg:leading-[0.98] mb-5 lg:mb-8"
                >
                  Transformando <br />
                  sorrisos <br />
                  <span className="italic font-medium text-rose-gold">em São Carlos</span>
                </motion.p>

                <motion.p
                  initial={{ y: 20 }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.7, delay: 0.2 }}
                  className="text-[14px] md:text-[15px] lg:text-base xl:text-lg text-white/75 lg:text-white/70 max-w-lg mb-8 lg:mb-10 leading-relaxed"
                >
                  Seu sorriso merece <strong>cuidado, atenção e confiança.</strong> Mais do que transformar sorrisos, meu propósito é devolver <strong>autoestima e segurança</strong> através de tratamentos odontológicos completos e humanizados.
                </motion.p>
              </div>

              <motion.div
                initial={{ y: 20 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.7, delay: 0.3 }}
                className="flex flex-col md:items-start lg:flex-row lg:items-center gap-3 lg:gap-4 md:max-w-[54%] lg:max-w-none w-full"
              >
                <a
                  href="#secao-agendamento"
                  className="btn-gold w-full md:w-[300px] lg:w-auto px-6 py-5 md:px-9 group"
                >
                  <WhatsAppIcon className="w-5 h-5 group-hover:scale-110 transition-transform duration-500 ease-out" />
                  Agendar avaliação
                </a>
                <a
                  href="#sobre"
                  className="btn-outline-light w-full md:w-[300px] lg:w-auto px-8 py-5 md:px-9"
                >
                  Conhecer a doutora
                </a>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
