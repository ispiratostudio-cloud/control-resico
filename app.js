(function(){
  var cfg = window.FACTORY_CONFIG || {};
  function $(id){ return document.getElementById(id); }

  // Datos del vendedor (aviso de privacidad, términos y pie de página)
  document.querySelectorAll('[data-cfg]').forEach(function(el){
    var v = cfg[el.dataset.cfg];
    el.textContent = v ? v : '[pendiente]';
  });
  document.querySelectorAll('[data-correo]').forEach(function(el){
    if (cfg.correoSoporte) { el.href = 'mailto:' + cfg.correoSoporte; el.textContent = cfg.correoSoporte; }
    else { el.removeAttribute('href'); el.textContent = 'el correo de soporte (pendiente)'; }
  });

  // Precio y enlaces de compra
  document.querySelectorAll('[data-precio]').forEach(function(el){ if (cfg.precio) el.textContent = cfg.precio; });
  document.querySelectorAll('[data-link]').forEach(function(a){
    var url = a.dataset.link === 'compra' ? cfg.linkCompra : cfg.linkGratis;
    if (url && /^https:\/\//.test(url)) { a.href = url; a.target = '_blank'; a.rel = 'noopener'; }
    else if (a.dataset.link === 'compra' && a.getAttribute('href') === '#') {
      a.textContent = 'Próximamente'; a.setAttribute('aria-disabled', 'true');
      a.addEventListener('click', function(e){ e.preventDefault(); });
    } else if (a.dataset.link === 'gratis') {
      a.textContent = 'Usar la calculadora gratis';
    }
  });

  // Calculadora (solo en la página principal)
  if (!$('ing')) return;
  // [límite inferior, tasa] Art. 113-E LISR
  var T = [[0, 0.01], [25000.01, 0.011], [50000.01, 0.015], [83333.34, 0.02], [208333.34, 0.025]];
  var fmt = new Intl.NumberFormat('es-MX', {style: 'currency', currency: 'MXN'});
  function tasa(x){ var t = 0; if (x <= 0) return 0; T.forEach(function(r){ if (x >= r[0]) t = r[1]; }); return t; }
  function calc(){
    var ing = Math.max(0, parseFloat($('ing').value) || 0);
    var pm = Math.min(ing, Math.max(0, parseFloat($('pm').value) || 0));
    var t = tasa(ing), isr = Math.round(ing * t * 100) / 100, ret = Math.round(pm * 0.0125 * 100) / 100;
    var pagar = Math.max(0, isr - ret);
    $('r-tasa').textContent = (t * 100).toFixed(2) + '%';
    $('r-isr').textContent = fmt.format(isr);
    $('r-ret').textContent = '−' + fmt.format(ret);
    $('r-pagar').textContent = fmt.format(pagar);
    var notas = [ret > isr ? 'Tus retenciones superan el ISR del mes; no pagas ISR este mes.' : 'Fecha límite: día 17 del mes siguiente.'];
    if (ing > 3500000 / 12) notas.push('Ojo: a este ritmo podrías superar el tope anual de $3,500,000.');
    $('r-nota').textContent = notas.join(' ');
  }
  ['ing', 'pm'].forEach(function(id){ $(id).addEventListener('input', calc); });
  calc();
})();
