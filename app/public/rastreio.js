// Medição do site: Google Analytics 4 e, quando houver, conversão do Google Ads.
// Usado pela página inicial (index.html) e pelas páginas de serviço (scripts/paginas-servicos.mjs).
(function () {
  var GA4 = 'G-3E8EQEC751';
  // Preencher quando a ação de conversão "Clique no WhatsApp" for criada no Google Ads:
  var ADS = 'AW-18579221181'; // conta Google Ads da Dra. Kamille
  var ADS_WHATSAPP = 'AW-18579221181/7RAACPatyskdEL3VoZtF'; // conversão "Clique no WhatsApp"

  var CHAVE = 'cookies-escolha';
  function lerEscolha() {
    try { return localStorage.getItem(CHAVE); } catch (e) { return null; }
  }
  function gravarEscolha(valor) {
    try { localStorage.setItem(CHAVE, valor); } catch (e) { /* navegação privada */ }
  }

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;

  var recusou = lerEscolha() === 'recusado';
  var estado = recusou ? 'denied' : 'granted';
  gtag('consent', 'default', {
    analytics_storage: estado,
    ad_storage: estado,
    ad_user_data: estado,
    ad_personalization: estado
  });
  gtag('js', new Date());
  gtag('config', GA4);
  if (ADS) gtag('config', ADS);

  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA4;
  document.head.appendChild(s);

  // Cada clique que leva ao WhatsApp conta como contato (GA4) e conversão (Google Ads).
  window.registrarWhatsapp = function (origem) {
    gtag('event', 'clique_whatsapp', { origem: origem || 'link', pagina: location.pathname });
    if (ADS_WHATSAPP) gtag('event', 'conversion', { send_to: ADS_WHATSAPP });
  };
  document.addEventListener('click', function (e) {
    var alvo = e.target;
    var link = alvo && alvo.closest ? alvo.closest('a[href*="wa.me/"]') : null;
    if (!link) return;
    var texto = (link.getAttribute('aria-label') || link.textContent || '').replace(/\s+/g, ' ').trim();
    window.registrarWhatsapp(texto.slice(0, 60) || 'link');
  }, true);

  // Aviso de cookies (LGPD): a medição fica ligada, e quem recusar desliga.
  function mostrarAviso() {
    if (lerEscolha()) return;
    var naInicial = location.pathname === '/';
    var aviso = document.createElement('div');
    aviso.setAttribute('role', 'region');
    aviso.setAttribute('aria-label', 'Aviso de cookies');
    aviso.style.cssText = [
      'position:fixed', 'left:16px', 'bottom:16px', 'right:84px', 'max-width:420px',
      'z-index:2147483646', 'background:#1D0509', 'color:#FBF7F4',
      'border:1px solid rgba(218,167,140,.35)', 'border-radius:20px',
      'padding:16px 18px', 'box-shadow:0 12px 40px rgba(0,0,0,.35)',
      'font:400 14px/1.5 Inter,system-ui,sans-serif'
    ].join(';');
    aviso.innerHTML =
      '<p style="margin:0 0 12px">Usamos cookies do Google para medir as visitas e melhorar nossos anúncios. ' +
      '<a href="/#privacidade" style="color:#EBC9B2;text-decoration:underline">Política de Privacidade</a></p>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
      '<button type="button" data-escolha="aceito" style="cursor:pointer;border:0;border-radius:999px;padding:9px 18px;background:#DAA78C;color:#2A0A10;font:600 14px Inter,system-ui,sans-serif">Aceitar</button>' +
      '<button type="button" data-escolha="recusado" style="cursor:pointer;border:1px solid rgba(251,247,244,.4);border-radius:999px;padding:9px 18px;background:transparent;color:#FBF7F4;font:500 14px Inter,system-ui,sans-serif">Recusar</button>' +
      '</div>';
    aviso.addEventListener('click', function (e) {
      var link = e.target.closest('a');
      if (link && naInicial) {
        e.preventDefault();
        window.dispatchEvent(new Event('abrir-privacidade'));
        return;
      }
      var botao = e.target.closest('button[data-escolha]');
      if (!botao) return;
      var escolha = botao.getAttribute('data-escolha');
      gravarEscolha(escolha);
      if (escolha === 'recusado') {
        gtag('consent', 'update', {
          analytics_storage: 'denied',
          ad_storage: 'denied',
          ad_user_data: 'denied',
          ad_personalization: 'denied'
        });
      }
      aviso.remove();
    });
    document.body.appendChild(aviso);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mostrarAviso);
  else mostrarAviso();
})();
