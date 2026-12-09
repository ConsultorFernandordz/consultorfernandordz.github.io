/* Sincroniza el blog de Blogger con /blog/.
   Lee el feed público de maestrofernandordz.blogspot.com y agrega al inicio
   de la cuadrícula cada artículo que todavía no tenga tarjeta en esta página.
   No hay que editar nada: cada post nuevo en Blogger aparece aquí solo. */
(function () {
  var BLOG = 'https://maestrofernandordz.blogspot.com';
  var grid = document.getElementById('blog-grid');
  if (!grid) return;

  function clean(u) { return (u || '').split('?')[0].split('#')[0].replace(/^http:/, 'https:'); }
  function text(html) { var d = document.createElement('div'); d.innerHTML = html || ''; return (d.textContent || '').replace(/\s+/g, ' ').trim(); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }

  window.__blogFeed = function (data) {
    var entries = (data && data.feed && data.feed.entry) || [];
    var existing = {};
    grid.querySelectorAll('a.blog-read-btn').forEach(function (a) { existing[clean(a.href)] = true; });

    var nuevos = [];
    entries.forEach(function (e) {
      var link = (e.link || []).filter(function (l) { return l.rel === 'alternate'; })[0];
      if (!link) return;
      var url = clean(link.href);
      if (existing[url]) return;
      var titulo = e.title ? e.title.$t : '';
      var cuerpo = text((e.summary && e.summary.$t) || (e.content && e.content.$t) || '');
      cuerpo = cuerpo.replace(/^Por [^·]+·[^·]+·\s*Lectura:\s*\d+\s*min\s*/, '');
      var palabras = cuerpo.split(' ').length;
      var resumen = cuerpo.length > 170 ? cuerpo.slice(0, 170).replace(/\s+\S*$/, '') + '…' : cuerpo;
      var cat = (e.category && e.category[0] && e.category[0].term) || 'Artículo';
      var img = e.media$thumbnail ? e.media$thumbnail.url.replace(/\/s\d+(-c)?\//, '/w800/') : '';
      nuevos.push(
        '<article class="blog-card">' +
          '<div class="blog-img-box">' + (img ? '<img src="' + esc(img) + '" alt="' + esc(titulo) + '" width="800" height="436" loading="lazy" decoding="async">' : '<span class="blog-ph">' + esc(cat) + '</span>') + '</div>' +
          '<div class="blog-cat">' + esc(cat) + '</div>' +
          '<div class="blog-body">' +
            '<h2 class="blog-title">' + esc(titulo) + '</h2>' +
            '<p class="blog-exc">' + esc(resumen) + '</p>' +
            '<div class="blog-meta">' + Math.max(1, Math.round(palabras / 200)) + ' min · Nuevo</div>' +
            '<a class="blog-read-btn" href="' + esc(url) + '" target="_blank" rel="noopener" data-ev="click_articulo" data-loc="feed">Leer artículo →</a>' +
          '</div>' +
        '</article>'
      );
    });
    if (nuevos.length) grid.insertAdjacentHTML('afterbegin', nuevos.join(''));
  };

  var s = document.createElement('script');
  s.src = BLOG + '/feeds/posts/default?alt=json-in-script&max-results=20&callback=__blogFeed';
  s.async = true;
  document.body.appendChild(s);
})();
