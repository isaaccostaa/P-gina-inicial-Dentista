import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { User, MessageSquare, ChevronDown, CheckCircle2 } from 'lucide-react';
import photoBg from '../assets/photo.webp';
import PrivacyModal from './PrivacyModal';
import { clinica } from '../data/clinica';

import WhatsAppIcon from './WhatsAppIcon';

// O formulário não envia dados para nenhum servidor: ele só monta a mensagem e abre o
// WhatsApp da clínica. O paciente revisa o texto e decide se envia.
const formularioVazio = {
  nome: '',
  servico: 'Consulta Inicial',
  mensagem: ''
};

export default function Scheduling() {
  const [isSuccess, setIsSuccess] = useState(false);
  const [aceitouPolitica, setAceitouPolitica] = useState(false);
  const [modalAberto, setModalAberto] = useState(null);
  const fecharModal = useCallback(() => setModalAberto(null), []);
  const [formData, setFormData] = useState(formularioVazio);

  const servicios = [
    'Consulta Inicial',
    'Clareamento',
    'Limpeza',
    'Lentes em Resina',
    'Canal (Endodontia)',
    'Restauração',
    'Cirurgia',
    'Emergência',
    'Outros'
  ];

  const campos = { Nome: 'nome', Servico: 'servico', Mensagem: 'mensagem' };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    const campo = campos[name];
    if (campo) setFormData(prev => ({ ...prev, [campo]: value }));
  };

  // Recebe o serviço e a mensagem dos botões "Agendar" das outras seções
  useEffect(() => {
    const handlePrefill = (e) => {
      if (e.detail) {
        setFormData(prev => ({
          ...prev,
          servico: e.detail.servico || prev.servico,
          mensagem: e.detail.mensagem || prev.mensagem
        }));
      }
    };

    window.addEventListener('prefillForm', handlePrefill);
    return () => window.removeEventListener('prefillForm', handlePrefill);
  }, []);

  const buildWhatsAppUrl = () => {
    const texto = [
      `Olá, Dra. Kamille! Meu nome é ${formData.nome.trim()}.`,
      `Tenho interesse em: ${formData.servico}.`,
      // As mensagens prontas dos botões começam com "Olá!"; a saudação já está na primeira linha
      formData.mensagem.trim().replace(/^ol[áa]\s*[!,.]?\s*/i, '')
    ].filter(Boolean).join('\n');
    return `https://wa.me/${clinica.whatsapp}?text=${encodeURIComponent(texto)}`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const waUrl = buildWhatsAppUrl();
    // Conta como contato no Analytics/Google Ads (public/rastreio.js)
    window.registrarWhatsapp?.(`formulario: ${formData.servico}`);
    // Abre ainda dentro do clique para o navegador não bloquear; se bloquear, abre na mesma aba
    const waWindow = window.open(waUrl, '_blank');
    if (waWindow) waWindow.opener = null;
    else window.location.href = waUrl;

    setIsSuccess(true);
    setFormData(formularioVazio);
    setAceitouPolitica(false);
    setTimeout(() => setIsSuccess(false), 4000);
  };

  return (
    <section id="secao-agendamento" className="relative bg-[#1D0509] overflow-hidden">
      <div className="flex flex-col lg:flex-row lg:min-h-[720px]">
        
        {/* Coluna da Imagem (Esquerda) */}
        <div className="w-full lg:w-1/2 absolute inset-y-0 left-0">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#1D0509] z-10 hidden lg:block" />
          <div className="absolute inset-0 bg-[#1D0509]/85 z-10 lg:hidden" />
          <img 
            src={photoBg} 
            alt="Atendimento Dra. Kamille Gallego Vieira"
            loading="lazy" decoding="async"
            className="w-full h-full object-cover grayscale-[20%] opacity-80"
          />
        </div>

        {/* Coluna do Formulário (Direita) */}
        <div className="w-full lg:w-1/2 lg:ml-auto relative z-20 flex items-center px-4 sm:px-6 lg:px-12 xl:px-16 py-8 md:py-24 lg:py-16 xl:py-20">
          <div className="max-w-xl w-full mx-auto lg:mx-0">
            <div className="mb-6 md:mb-12">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="eyebrow eyebrow-dark mb-5"
              >
                Agendamento
              </motion.div>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-[34px] md:text-[42px] lg:text-[56px] xl:text-[64px] font-semibold text-white mb-4 md:mb-6 leading-[1.02]"
              >
                Pronto para o <br />
                <span className="italic font-medium text-rose-gold">seu novo sorriso?</span>
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-[14px] md:text-lg text-slate-400 font-medium"
              >
                Preencha os dados abaixo e continue a conversa direto no WhatsApp.
              </motion.p>
            </div>

            <motion.form
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              onSubmit={handleSubmit}
              className="space-y-4"
            >
              {/* Campo Nome */}
              <div className="group relative">
                <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                  <User className="h-5 w-5 text-slate-500 group-focus-within:text-brand-light transition-colors" />
                </div>
                <input 
                  type="text" 
                  name="Nome" aria-label="Nome completo" 
                  id="input-nome-agendamento"
                  required 
                  value={formData.nome} 
                  onChange={handleInputChange} 
                  className="block w-full pl-14 pr-4 py-3.5 lg:py-4 bg-white/5 border border-white/10 rounded-2xl text-base text-white placeholder:text-[#8a99ad] outline-none focus:border-brand-light/50 focus:bg-white/[0.08] transition-all" 
                  placeholder="Seu Nome Completo" 
                />
              </div>

              {/* Dropdown Serviço */}
              <div className="group relative">
                <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none z-10">
                  <MessageSquare className="h-5 w-5 text-slate-500 group-focus-within:text-brand-light transition-colors" />
                </div>
                <select 
                  name="Servico" 
                  aria-label="Serviço desejado"
                  value={formData.servico} 
                  onChange={handleInputChange}
                  className="block w-full pl-14 pr-10 py-3.5 lg:py-4 bg-white/5 border border-white/10 rounded-2xl text-base text-white outline-none focus:border-brand-light/50 appearance-none cursor-pointer relative z-0"
                >
                  {servicios.map((s) => (
                    <option key={s} value={s} className="bg-[#1D0509] text-white py-2">{s}</option>
                  ))}
                </select>
                <div className="absolute inset-y-0 right-0 pr-5 flex items-center pointer-events-none z-10">
                  <ChevronDown className="h-5 w-5 text-slate-500" />
                </div>
              </div>
 
              {/* Campo Mensagem */}
              <div className="group relative">
                <textarea 
                  name="Mensagem" aria-label="Mensagem (opcional)" 
                  rows="3"
                  value={formData.mensagem} 
                  onChange={handleInputChange} 
                  className="block w-full p-4 lg:p-5 bg-white/5 border border-white/10 rounded-[20px] md:rounded-3xl text-base text-white placeholder:text-[#8a99ad] outline-none focus:border-brand-light/50 focus:bg-white/[0.08] transition-all resize-none" 
                  placeholder="Como podemos te ajudar? (opcional)" 
                />
              </div>

              {/* Consentimento LGPD */}
              <label className="flex items-start gap-3 px-1 text-[13px] text-slate-300 leading-relaxed cursor-pointer">
                <input
                  type="checkbox"
                  required
                  checked={aceitouPolitica}
                  onChange={(e) => setAceitouPolitica(e.target.checked)}
                  className="mt-1 w-4 h-4 shrink-0 accent-[#DAA78C] cursor-pointer"
                />
                <span>
                  Li e concordo com a{' '}
                  <button type="button" onClick={() => setModalAberto('privacidade')} className="underline hover:text-white">Política de Privacidade</button>
                  {' '}e autorizo o uso dos meus dados para contato sobre o atendimento pelo WhatsApp.
                </span>
              </label>

              {/* Botão de Envio com Estados */}
              <motion.button 
                whileHover={!isSuccess ? { scale: 1.02 } : {}}
                whileTap={!isSuccess ? { scale: 0.98 } : {}}
                type="submit" 
                disabled={isSuccess}
                className="btn-gold w-full py-5 group disabled:opacity-90"
              >
                {isSuccess ? (
                  <>Abrindo o WhatsApp <CheckCircle2 className="w-5 h-5" /></>
                ) : (
                  <>SOLICITAR AGENDAMENTO <WhatsAppIcon className="w-5 h-5 group-hover:scale-110 transition-transform" /></>
                )}
              </motion.button>

              <p className="text-[11px] text-center text-slate-500 mt-6 px-8">
                O horário é confirmado pela equipe no WhatsApp. Veja também os{' '}
                <button type="button" onClick={() => setModalAberto('termos')} className="underline hover:text-slate-300">Termos de Uso</button>.
              </p>
            </motion.form>
            <PrivacyModal aberto={modalAberto} onFechar={fecharModal} />
          </div>
        </div>
      </div>
    </section>
  );
}
