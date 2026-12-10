/* ═══════════════════════════════════════════════
   CONFIGURACIÓN — edita SOLO este bloque
═══════════════════════════════════════════════ */
var CONFIG = {
  GA4_ID: 'G-FHQ6J0P64H', // ej. 'G-XXXXXXXXXX'  (Google Analytics 4)
  CLARITY_ID: '',        // ej. 'abcd1234ef'    (Microsoft Clarity, mapas de calor)
  WHATSAPP: '528180879866', // ej. '5218112345678' (52 + 1 + 10 dígitos, sin espacios)
  EMAIL: 'ferconsultor360@gmail.com',
  BOOKING_URL: 'https://appt.link/fernando-rodriguez',
  WEB3FORMS_KEY: 'eed2ba00-4dff-4cfb-9b5d-f4db8a382e2a' // clave pública de Web3Forms (los leads llegan a EMAIL)
};

/* ── Analítica (solo se carga si pones los IDs) ── */
window.dataLayer = window.dataLayer || [];
function gtag(){ dataLayer.push(arguments); }
if (CONFIG.GA4_ID) {
  var s = document.createElement('script'); s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + CONFIG.GA4_ID;
  document.head.appendChild(s);
  gtag('js', new Date()); gtag('config', CONFIG.GA4_ID);
}
if (CONFIG.CLARITY_ID) {
  (function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
  t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
  y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script",CONFIG.CLARITY_ID);
}
function track(name, params){ try { gtag('event', name, params || {}); } catch(e){} }

/* ── Eventos: cualquier elemento con data-ev="nombre" y data-loc="ubicación" ── */
document.addEventListener('click', function(e){
  var el = e.target.closest('[data-ev]');
  if (el) track(el.getAttribute('data-ev'), { location: el.getAttribute('data-loc') || '', label: (el.textContent||'').trim().slice(0,60) });
});

/* ── Envío de leads con Web3Forms (tiempo límite y verificación real) ── */
function sendLead(data){
  var payload = { access_key: CONFIG.WEB3FORMS_KEY, from_name: 'Sitio Consultoría 360' };
  Object.keys(data).forEach(function(k){
    if (k === '_subject') payload.subject = data[k];
    else if (k.charAt(0) !== '_') payload[k] = data[k];
  });
  if (payload.email) payload.replyto = payload.email;
  var ctrl = ('AbortController' in window) ? new AbortController() : null;
  var t = ctrl ? setTimeout(function(){ ctrl.abort(); }, 20000) : null;
  return fetch('https://api.web3forms.com/submit', {
    method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
    body: JSON.stringify(payload), signal: ctrl ? ctrl.signal : undefined
  }).then(function(r){ return r.json().then(function(j){ if (!r.ok || !j || j.success !== true) throw new Error((j && j.message) || r.status); return j; }); })
  .finally(function(){ if (t) clearTimeout(t); });
}

/* ── WhatsApp y correo ── */
var WA_MSG = 'Hola Fernando, vi tu sitio y me interesa el diagnóstico estratégico.';
function waUrl(msg){ return 'https://wa.me/' + CONFIG.WHATSAPP + '?text=' + encodeURIComponent(msg || WA_MSG); }
document.querySelectorAll('[data-wa]').forEach(function(el){
  if (!CONFIG.WHATSAPP) { el.style.display = 'none'; return; }
  el.href = waUrl(); el.target = '_blank'; el.rel = 'noopener';
});
document.querySelectorAll('[data-wa-text]').forEach(function(el){
  if (CONFIG.WHATSAPP) { el.innerHTML = '<a href="' + waUrl() + '" target="_blank" rel="noopener" data-ev="click_whatsapp" data-loc="contacto">Enviar mensaje por WhatsApp →</a>'; }
});
document.querySelectorAll('[data-email]').forEach(function(el){
  el.href = 'mailto:' + CONFIG.EMAIL; el.textContent = CONFIG.EMAIL;
});

/* ── Formulario de diagnóstico: guarda los datos y luego ofrece agendar ── */
var form = document.getElementById('lead-form');
if (form) {
  var started = false;
  form.addEventListener('input', function(){ if(!started){ started = true; track('form_start'); } });
  form.addEventListener('submit', function(e){
    e.preventDefault();
    if (form._honey.value) return; // bot
    var btn = form.querySelector('button[type=submit]'), msg = document.getElementById('lead-msg');
    var data = {};
    new FormData(form).forEach(function(v,k){ if(k.charAt(0) !== '_') data[k] = v; });
    data._subject = 'Nuevo lead — Diagnóstico estratégico (' + (data.empresa || data.nombre) + ')';
    data._template = 'table';
    btn.disabled = true; btn.textContent = 'Enviando…';
    sendLead(data)
    .then(function(){
      track('generate_lead', { challenge: data.desafio || '' });
      form.reset();
      msg.className = 'cf-msg cf-ok';
      msg.innerHTML = '¡Gracias! Recibí tu información y te respondo en menos de 24 h hábiles.<br>' +
        '¿Prefieres elegir tu horario ahora? <a href="' + CONFIG.BOOKING_URL + '" target="_blank" rel="noopener" data-ev="click_booking" data-loc="form_ok">Agenda tu diagnóstico aquí →</a>';
    }).catch(function(){
      // Plan B: el visitante nunca pierde lo que escribió
      var body = Object.keys(data).filter(function(k){return k.charAt(0)!=='_';}).map(function(k){ return k + ': ' + data[k]; }).join('\n');
      msg.className = 'cf-msg cf-err';
      msg.innerHTML = 'No se pudo enviar automáticamente. <a href="mailto:' + CONFIG.EMAIL + '?subject=' + encodeURIComponent('Diagnóstico estratégico') + '&body=' + encodeURIComponent(body) + '">Envíalo por correo con un clic</a>' +
        (CONFIG.WHATSAPP ? ' o <a href="' + waUrl('Hola Fernando, quiero el diagnóstico.\n' + body) + '" target="_blank" rel="noopener">por WhatsApp</a>.' : '.');
      track('form_error');
    }).finally(function(){ btn.disabled = false; btn.textContent = 'Solicitar diagnóstico gratuito →'; });
  });
}

/* ── Autodiagnóstico ── */
var quiz = document.getElementById('quiz');
if (quiz) {
  quiz.addEventListener('submit', function(e){
    e.preventDefault();
    var total = 0, n = 0;
    quiz.querySelectorAll('.q-item').forEach(function(q){
      var c = q.querySelector('input:checked'); if (c) { total += +c.value; n++; }
    });
    var out = document.getElementById('q-res');
    if (n < quiz.querySelectorAll('.q-item').length) { alertBox(out, 'Responde todas las preguntas para ver tu resultado.'); return; }
    var pct = Math.round(total / (n * 2) * 100), lvl, txt;
    if (pct >= 60) { lvl = 'Dependencia alta'; txt = 'Tu empresa depende en exceso de ti. Las decisiones, la información y las relaciones clave pasan por una sola persona: eso limita el crecimiento y aumenta el riesgo del negocio.'; }
    else if (pct >= 30) { lvl = 'Dependencia moderada'; txt = 'Hay avances en delegación, pero todavía existen cuellos de botella que te consumen tiempo estratégico. Suele ser el momento ideal para profesionalizar la toma de decisiones.'; }
    else { lvl = 'Dependencia baja'; txt = 'Tu empresa tiene una base sólida de autonomía. El siguiente salto suele estar en alinear objetivos y medir lo que importa.'; }
    out.innerHTML = '<div class="sec-lbl">Tu resultado</div><div class="q-score">' + pct + '%</div><h3 class="sec-h" style="font-size:30px;margin:.5rem 0;">' + lvl + '</h3><p class="sec-p" style="margin-bottom:1.25rem;">' + txt + '</p>' +
      '<p class="sec-p" style="margin-bottom:1.25rem;">En un diagnóstico de 45 minutos identificamos los 3 frenos concretos detrás de este resultado y por dónde empezar.</p>' +
      '<a class="btn-g" href="' + CONFIG.BOOKING_URL + '" target="_blank" rel="noopener" data-ev="click_booking" data-loc="quiz_result">Agendar mi diagnóstico gratuito →</a>' +
      '<form class="q-lead" id="q-lead"><h4>¿Prefieres recibir el informe por correo?</h4>' +
      '<p class="sec-p" style="margin-bottom:1rem;">Te envío tu resultado con 3 acciones concretas para tu nivel de dependencia. Sin spam.</p>' +
      '<div class="cf-row"><div><label class="cf-lbl" for="ql-n">Nombre *</label><input class="cf" id="ql-n" name="nombre" autocomplete="name" required></div>' +
      '<div><label class="cf-lbl" for="ql-e">Correo *</label><input class="cf" id="ql-e" name="email" type="email" autocomplete="email" required></div></div>' +
      '<label class="cf-lbl" for="ql-emp">Empresa</label><input class="cf" id="ql-emp" name="empresa" autocomplete="organization">' +
      '<input class="cf-hp" type="text" name="_honey" tabindex="-1" autocomplete="off" aria-hidden="true">' +
      '<button class="cf-submit" type="submit">Enviarme el informe →</button>' +
      '<p class="cf-legal">Al enviar aceptas el <a href="/aviso-de-privacidad/">aviso de privacidad</a>.</p>' +
      '<div class="cf-msg" id="ql-msg" role="status" aria-live="polite"></div></form>';
    out.classList.add('on'); out.scrollIntoView({behavior:'smooth', block:'start'});
    track('quiz_complete', { score: pct });
    var answers = [];
    quiz.querySelectorAll('.q-item').forEach(function(q, i){
      var c = q.querySelector('input:checked'), lbl = c ? c.parentNode.textContent.trim() : '';
      answers.push((i + 1) + '. ' + q.querySelector('p').textContent.replace(/^\d+\.\s*/, '') + ' → ' + lbl);
    });
    var ql = document.getElementById('q-lead');
    ql.addEventListener('submit', function(ev){
      ev.preventDefault();
      if (ql._honey.value) return;
      var m = document.getElementById('ql-msg'), b = ql.querySelector('button');
      var data = { nombre: ql.nombre.value, email: ql.email.value, empresa: ql.empresa.value,
        resultado: pct + '% — ' + lvl, respuestas: answers.join('\n'), origen: 'autodiagnóstico',
        _subject: 'Lead autodiagnóstico — ' + pct + '% (' + (ql.empresa.value || ql.nombre.value) + ')', _template: 'table' };
      b.disabled = true; b.textContent = 'Enviando…';
      sendLead(data)
      .then(function(){
        track('generate_lead', { source: 'quiz', score: pct });
        ql.innerHTML = '<p class="cf-msg cf-ok">¡Listo! Recibí tus datos y te envío tu informe por correo. Si prefieres hablarlo de una vez, puedes <a href="' + CONFIG.BOOKING_URL + '" target="_blank" rel="noopener" data-ev="click_booking" data-loc="quiz_ok">agendar tu diagnóstico aquí →</a></p>';
      }).catch(function(){
        m.className = 'cf-msg cf-err';
        m.innerHTML = 'No se pudo enviar. <a href="mailto:' + CONFIG.EMAIL + '?subject=' + encodeURIComponent('Informe autodiagnóstico ' + pct + '%') + '">Escríbeme por correo</a>.';
        track('form_error', { source: 'quiz' });
        b.disabled = false; b.textContent = 'Enviarme el informe →';
      });
    });
  });
}

/* ── Enlaces de agenda: siempre apuntan a CONFIG.BOOKING_URL ── */
document.querySelectorAll('[data-booking]').forEach(function(el){ el.href = CONFIG.BOOKING_URL; });

/* ── Profundidad de lectura (75%) ── */
(function(){ var done = false; window.addEventListener('scroll', function(){
  if (done) return;
  var h = document.documentElement; if ((h.scrollTop + innerHeight) / h.scrollHeight >= 0.75) { done = true; track('scroll_75', { page: location.pathname }); }
}, { passive: true }); })();
function alertBox(el, t){ el.innerHTML = '<p class="sec-p">' + t + '</p>'; el.classList.add('on'); }

/* ── Año automático en el pie ── */
document.querySelectorAll('[data-year]').forEach(function(el){ el.textContent = new Date().getFullYear(); });
