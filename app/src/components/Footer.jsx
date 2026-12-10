import { useState, useCallback, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import PrivacyModal from './PrivacyModal';
import { clinica } from '../data/clinica';
import logo from '../assets/logo-kv.webp';
import logowhats from '../assets/whatsapp-icone.webp';
import logoinsta from '../assets/logoinsta.webp';
import WhatsAppIcon from './WhatsAppIcon';

const tratamentos = [
  ['Urgência odontológica', 'urgencia-odontologica'],
  ['Lentes em resina', 'lentes-em-resina'],
  ['Clareamento dental', 'clareamento-dental'],
  ['Limpeza dental', 'limpeza-dental'],
  ['Tratamento de canal', 'tratamento-de-canal'],
  ['Restauração dental', 'restauracao-dental'],
  ['Cirurgia oral', 'cirurgia-oral'],
];

export default function Footer() {
  const [modalAberto, setModalAberto] = useState(null);
  const fecharModal = useCallback(() => setModalAberto(null), []);

  // O aviso de cookies (public/rastreio.js) abre a política por evento ou pelo endereço /#privacidade
  useEffect(() => {
    const abrir = () => { window.privacidadePendente = false; setModalAberto('privacidade'); };
    if (window.location.hash === '#privacidade' || window.privacidadePendente) abrir();
    window.addEventListener('abrir-privacidade', abrir);
    return () => window.removeEventListener('abrir-privacidade', abrir);
  }, []);
  const whatsappLink = `https://wa.me/${clinica.whatsapp}`;
  const instagramLink = clinica.instagram;
  const address = clinica.enderecoCompleto;

  return (
    <footer id="contato" className="bg-[#1D0509] text-white pt-12 md:pt-20 pb-24 md:pb-12 relative overflow-hidden border-t border-white/10">
      {/* Efeitos de iluminação de fundo */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] translate-x-1/3 -translate-y-1/2 pointer-events-none" style={{ background: 'radial-gradient(closest-side, rgba(107,45,58,0.10), rgba(107,45,58,0.050) 45%, transparent)' }} />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] -translate-x-1/3 translate-y-1/2 pointer-events-none" style={{ background: 'radial-gradient(closest-side, rgba(107,45,58,0.05), rgba(107,45,58,0.025) 45%, transparent)' }} />

      <div className="max-w-[1500px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 relative z-10">

        {/* Seção Principal: Fale Conosco */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20 items-start">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="eyebrow eyebrow-dark mb-5"
            >
              Canais de Atendimento
            </motion.div>
            <h2 className="text-[42px] md:text-[64px] font-semibold mb-6 md:mb-8 leading-[1.05]">
              Fale <span className="italic font-medium text-rose-gold">conosco</span>
            </h2>
            <p className="text-[16px] md:text-lg text-white/70 mb-8 md:mb-10 max-w-xl leading-relaxed">
              Estamos prontos para tirar suas dúvidas e agendar sua transformação. Escolha o canal de sua preferência.
            </p>
            {/* No desktop preenche a coluna ao lado dos cartões; no celular o cartão do WhatsApp já fica logo abaixo */}
            <div className="hidden lg:block">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold px-8 py-5 group"
              >
                <WhatsAppIcon className="w-5 h-5 group-hover:scale-110 transition-transform" />
                Conversar no WhatsApp
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Card WhatsApp */}
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-6 md:p-8 rounded-[24px] md:rounded-[2rem] bg-white/[0.04] border border-white/10 hover:border-rose-gold/50 hover:bg-white/[0.07] transition-all duration-500"
            >
              <div className="w-14 h-14 rounded-2xl border border-white/10 bg-white/[0.04] flex items-center justify-center mb-6 group-hover:scale-105 transition-transform">
                <img src={logowhats} alt="" loading="lazy" decoding="async" className="w-8 h-8 object-contain" />
              </div>
              <h3 className="text-lg md:text-xl font-semibold mb-1">WhatsApp</h3>
              <p className="text-white/60 text-[15px] md:text-base">{clinica.telefoneExibicao}</p>
            </a>

            {/* Card Instagram */}
            <a
              href={instagramLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-6 md:p-8 rounded-[24px] md:rounded-[2rem] bg-white/[0.04] border border-white/10 hover:border-rose-gold/50 hover:bg-white/[0.07] transition-all duration-500"
            >
              <div className="w-14 h-14 rounded-2xl border border-white/10 bg-white/[0.04] flex items-center justify-center mb-6 group-hover:scale-105 transition-transform">
                <img src={logoinsta} alt="" loading="lazy" decoding="async" className="w-9 h-9 object-contain" />
              </div>
              <h3 className="text-lg md:text-xl font-semibold mb-1">Instagram</h3>
              <p className="text-white/60 text-[15px] md:text-base">{clinica.instagramUsuario}</p>
            </a>

            {/* Card Endereço */}
            <a
              href={clinica.mapaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="col-span-1 sm:col-span-2 group p-6 md:p-8 rounded-[24px] md:rounded-[2rem] bg-white/[0.04] border border-white/10 hover:border-rose-gold/50 hover:bg-white/[0.07] transition-all duration-500"
            >
              <div className="flex flex-col md:flex-row gap-6 items-start md:items-center">
                <div className="w-14 h-14 rounded-2xl border border-white/10 bg-white/[0.04] flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6 text-rose-gold" />
                </div>
                <address className="not-italic">
                  <h3 className="text-lg md:text-xl font-semibold mb-1">Onde estamos</h3>
                  <p className="text-white/60 leading-relaxed">
                    {address}
                  </p>
                </address>
              </div>
            </a>
          </div>
        </div>

        {/* Links para as páginas de cada tratamento (também ajudam o Google a encontrá-las) */}
        <nav aria-label="Tratamentos" className="mb-12">
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-rose-gold mb-4">Tratamentos em São Carlos</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-3 text-[14px] text-white/70">
            {tratamentos.map(([nome, slug]) => (
              <li key={slug}>
                <a href={`/servicos/${slug}/`} className="hover:text-rose-gold-light transition-colors">{nome}</a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Rodapé Inferior */}
        <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-3">
            <img
              src={logo}
              width={600}
              height={210}
              alt="Dra. Kamille Gallego Vieira"
              loading="lazy" decoding="async"
              className="h-12 md:h-14 w-auto opacity-90 hover:opacity-100 transition-opacity"
            />
          </div>

          <div className="text-white/60 font-medium text-[10px] md:text-[11px] uppercase tracking-[0.2em] text-center md:text-right">
            <div>&copy; {new Date().getFullYear()} {clinica.nome} · {clinica.cro}</div>
            <div className="mt-1 opacity-80">Todos os direitos reservados.</div>
            <div className="mt-3 flex gap-4 justify-center md:justify-end">
              <button type="button" onClick={() => setModalAberto('privacidade')} className="uppercase tracking-widest hover:text-white transition-colors">Política de Privacidade</button>
              <button type="button" onClick={() => setModalAberto('termos')} className="uppercase tracking-widest hover:text-white transition-colors">Termos de Uso</button>
            </div>
          </div>
        </div>
      </div>
      <PrivacyModal aberto={modalAberto} onFechar={fecharModal} />
    </footer>
  );
}
