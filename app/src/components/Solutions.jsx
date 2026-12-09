import { motion } from 'framer-motion';
import { ArrowRight, MoveHorizontal } from 'lucide-react';
import useCarrossel from '../hooks/useCarrossel';
import { SetasCarrossel, ProgressoCarrossel } from './CarrosselControles';
import imgFaceta from '../assets/lente_1.webp';
import imgClareamento from '../assets/clareamentoz1.webp';
import imgLimpeza from '../assets/limpeza3s.webp';
import imgCanal from '../assets/endodontia.webp';
import imgRestauracao from '../assets/restauracao.webp';
import imgCirurgia from '../assets/cirurgia_dentista.webp';
import imgEmergencia from '../assets/ft2.webp';

// Ordem dos cards no carrossel: os primeiros aparecem sem a pessoa precisar rolar.
const servicos = [
  {
    title: 'Lentes em Resina',
    pagina: '/servicos/lentes-em-resina/',
    description: 'Procedimento estético realizado com resinas de alta qualidade para proporcionar harmonia, naturalidade e equilíbrio ao sorriso.',
    image: imgFaceta,
    resultados: true,
    prefill: {
      servico: 'Lentes em Resina',
      mensagem: 'Olá! Gostaria de saber como funciona o procedimento de lentes em resina e tenho interesse em agendar uma avaliação para transformar meu sorriso.'
    }
  },
  {
    title: 'Clareamento Dental',
    pagina: '/servicos/clareamento-dental/',
    description: 'Protocolos personalizados de consultório e caseiro para proporcionar mais luminosidade, naturalidade e harmonia estética aos dentes.',
    image: imgClareamento,
    prefill: {
      servico: 'Clareamento',
      mensagem: 'Olá! Gostaria de entender como funciona o clareamento dental aqui na clínica e tenho interesse em agendar uma avaliação.'
    }
  },
  {
    title: 'Emergências',
    pagina: '/servicos/urgencia-odontologica/',
    description: 'Atendimento ágil para alívio imediato da dor e resolução de imprevistos dentais.',
    image: imgEmergencia,
    prefill: {
      servico: 'Emergência',
      mensagem: 'Olá! Estou com uma emergência odontológica. Gostaria de saber sobre a disponibilidade imediata e desejo agendar um horário o quanto antes.'
    }
  },
  {
    title: 'Limpeza Profissional',
    pagina: '/servicos/limpeza-dental/',
    description: 'Higienização completa e preventiva para remoção de placa e tártaro, garantindo a saúde duradoura da sua boca.',
    image: imgLimpeza,
    prefill: {
      servico: 'Limpeza',
      mensagem: 'Olá! Gostaria de saber mais detalhes sobre como funciona a limpeza profissional (profilaxia) pois tenho interesse em agendar um horário.'
    }
  },
  {
    title: 'Tratamento de Canal',
    pagina: '/servicos/tratamento-de-canal/',
    description: 'Tratamento realizado com técnicas modernas e precisão para preservar a estrutura dental de forma segura e eficiente.',
    image: imgCanal,
    prefill: {
      servico: 'Canal (Endodontia)',
      mensagem: 'Olá! Gostaria de saber mais detalhes de como funciona o tratamento endodôntico (canal) e gostaria de agendar uma avaliação.'
    }
  },
  {
    title: 'Restauração',
    pagina: '/servicos/restauracao-dental/',
    description: 'Restaurações planejadas para recuperar a integridade dental com precisão, resistência e qualidade funcional.',
    image: imgRestauracao,
    prefill: {
      servico: 'Restauração',
      mensagem: 'Olá! Gostaria de entender melhor como funciona o procedimento de restauração e desejo agendar uma avaliação.'
    }
  },
  {
    title: 'Cirurgia Oral',
    pagina: '/servicos/cirurgia-oral/',
    description: 'Procedimentos cirúrgicos, como extrações, realizados com planejamento, técnica e segurança.',
    image: imgCirurgia,
    prefill: {
      servico: 'Cirurgia',
      mensagem: 'Olá! Gostaria de agendar uma avaliação para cirurgia odontológica.'
    }
  },
];

const handleAgendar = (prefill) => {
  window.dispatchEvent(new CustomEvent('prefillForm', { detail: prefill }));
  const el = document.getElementById('secao-agendamento');
  if (!el) return;
  const focarNome = () => document.getElementById('input-nome-agendamento')?.focus();
  if (window.lenis) {
    window.lenis.scrollTo(el, {
      offset: -80, // altura do cabeçalho fixo
      duration: 1.4,
      easing: (t) => 1 - Math.pow(1 - t, 4),
      onComplete: focarNome
    });
  } else {
    el.scrollIntoView({ behavior: 'smooth' });
    setTimeout(focarNome, 800);
  }
};

// Degradê nas bordas da galeria: some suavemente o card cortado.
// Como os cards encaixam pela esquerda, o corte fica à direita; só no fim da galeria ele passa para a esquerda.
// É uma máscara (transparência), então funciona sobre qualquer fundo.
const FADE = 'clamp(48px, 12%, 160px)';
function mascaraBordas(progresso) {
  const noFim = progresso >= 0.99;
  const esquerda = noFim ? FADE : '0px';
  const direita = noFim ? '0px' : FADE;
  const mascara = `linear-gradient(to right, transparent 0, #000 ${esquerda}, #000 calc(100% - ${direita}), transparent 100%)`;
  return { maskImage: mascara, WebkitMaskImage: mascara };
}

function CardServico({ item, numero }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: Math.min(numero - 1, 3) * 0.08 }}
      className={`group snap-start shrink-0 w-[80%] sm:w-[48%] md:w-[calc((100%-40px)/2.5)] lg:w-[calc((100%-60px)/3.5)] flex flex-col bg-white rounded-[28px] border border-[#EFE4DE] shadow-[0_24px_50px_-32px_rgba(42,10,16,0.45)] overflow-hidden transition-all duration-500 md:hover:shadow-[0_34px_60px_-30px_rgba(42,10,16,0.5)]`}
    >
      <div className="relative overflow-hidden aspect-[4/3]">
        <img
          src={item.image}
          alt={item.title}
          loading="lazy"
          decoding="async"
          draggable="false"
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.05]"
        />
        <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/85 backdrop-blur-md text-vinho text-[10px] font-semibold tracking-[0.25em] tabular-nums">
          {String(numero).padStart(2, '0')}
        </span>
        {item.resultados && (
          <a
            href="#lentes"
            className="absolute top-4 right-4 px-3 py-1 rounded-full bg-vinho/75 backdrop-blur-md text-white text-[10px] font-semibold uppercase tracking-[0.2em] hover:bg-vinho transition-colors"
          >
            Ver antes e depois
          </a>
        )}
      </div>

      <div className="flex flex-col flex-grow p-6">
        <h3 className="font-heading font-semibold text-vinho leading-[1.1] tracking-normal mb-3 text-[26px] xl:text-[28px]">
          {item.title}
        </h3>
        <p className="text-[15px] text-slate-500 leading-relaxed flex-grow">{item.description}</p>
        <div className="mt-6 pt-5 border-t border-[#F1E8E3] flex flex-col gap-3">
          <button
            type="button"
            onClick={() => handleAgendar(item.prefill)}
            className="btn-gold w-full py-3.5 !text-[11px]"
          >
            Agendar avaliação
            <ArrowRight className="w-4 h-4" />
          </button>
          <a
            href={item.pagina}
            draggable="false"
            aria-label={`Ver mais detalhes sobre ${item.title.toLowerCase()}`}
            className="w-full py-3 rounded-[6px] border border-rose-gold/60 text-center text-[11px] font-semibold uppercase tracking-[0.18em] text-vinho hover:bg-vinho hover:border-vinho hover:text-white transition-colors"
          >
            Ver mais detalhes
          </a>
        </div>
      </div>
    </motion.article>
  );
}

export default function Solutions() {
  const { trilhoRef, progresso, ativo, mover, handlers } = useCarrossel(servicos.length);

  return (
    <section id="servicos" className="pt-8 md:pt-14 pb-12 md:pb-24 lg:pb-20 xl:pb-24 bg-transparent relative overflow-hidden">
      <div className="max-w-7xl lg:max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        <div className="text-center max-w-3xl mx-auto mb-10 md:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="eyebrow eyebrow-center mb-5"
          >
            Nossos Serviços
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[42px] lg:text-[56px] xl:text-[64px] font-semibold text-vinho leading-[1.02] mb-4"
          >
            Soluções <span className="italic font-medium text-rose-gold-dark">odontológicas</span>
          </motion.h2>
          <p className="flex items-center justify-center gap-2 text-[13px] text-slate-500">
            <MoveHorizontal className="w-4 h-4 text-rose-gold-dark" />
            <span className="md:hidden">Arraste para o lado e conheça cada tratamento</span>
            <span className="hidden md:inline">Use as setas ou arraste para conhecer cada tratamento</span>
          </p>
        </div>

        {/* Galeria de arrastar com setas: no celular e no computador */}
        <div className="relative">
          <div
            ref={trilhoRef}
            {...handlers}
            className="carrossel-casos flex gap-5 overflow-x-auto snap-x snap-mandatory -mx-4 px-4 sm:mx-0 sm:px-0 pt-2 pb-8 md:pb-10 md:cursor-grab md:active:cursor-grabbing select-none"
            style={{ scrollPaddingLeft: '1rem', ...mascaraBordas(progresso) }}
          >
            {servicos.map((item, i) => (
              <CardServico key={item.title} item={item} numero={i + 1} />
            ))}
          </div>

          <SetasCarrossel progresso={progresso} mover={mover} tema="claro" topo="top-[24%]" />
        </div>

        <ProgressoCarrossel progresso={progresso} ativo={ativo} total={servicos.length} tema="claro" className="!mt-2" />
      </div>
    </section>
  );
}
