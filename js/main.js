(function () {
  var P = window.PROJECTS || [];
  var S = 'fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"';
  var ICONS = {
    lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/>',
    clock: '<circle cx="12" cy="12" r="8"/><path d="M12 7v5l3 2"/>',
    download: '<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>'
  };
  function icon(name, size) {
    var s = size || 18;
    return '<svg class="ico" width="' + s + '" height="' + s + '" viewBox="0 0 24 24" ' + S + ' aria-hidden="true">' + (ICONS[name] || '') + '</svg>';
  }
  function esc(t) {
    return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; });
  }
  var PALETTE = [['#2fd7c7', '#03201d'], ['#2cbe82', '#04261a'], ['#5b7cff', '#0a1233'], ['#1352de', '#ffffff'], ['#ff8a3d', '#2a1200']];
  var SITE = window.SITE || {};
  function inkFor(hex) {
    var h = String(hex || '').replace('#', '');
    if (h.length === 3) h = h.replace(/./g, '$&$&');
    if (!/^[0-9a-f]{6}$/i.test(h)) return '';
    var c = [0, 2, 4].map(function (k) {
      var v = parseInt(h.substr(k, 2), 16) / 255;
      return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    });
    var L = 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
    return L > 0.18 ? 'color-mix(in srgb, #' + h + ' 14%, #000)' : '#ffffff';
  }
  function card(p, i) {
    var colors = PALETTE[i % PALETTE.length];
    var accent = /^#[0-9a-f]{3,6}$/i.test(p.color || '') ? p.color : colors[0];
    var ink = inkFor(accent) || colors[1];
    var feats = String(p.caracteristicas || '').split(';').map(function (t) { return t.trim(); }).filter(Boolean).join('\n');
    var dev = p.estado === 'desarrollo';
    var label = esc(p.textoBoton || 'Abrir');
    var btn = '';
    if (p.boton === 'proximamente') {
      btn = '<span class="btn is-soon" aria-disabled="true">' + icon('clock', 18) + esc(SITE.textoProximamente || 'Próximamente') + '</span>';
    } else if (p.boton === 'bloqueado' && (p.enlace || p.textoBoton)) {
      btn = '<span class="btn is-locked" aria-disabled="true">' + icon('lock', 18) + esc(SITE.textoBloqueado || p.textoBoton || 'No disponible') + '</span>';
    } else if (p.enlace) {
      var ico = /apk|descarg/i.test(p.textoBoton || '') ? 'download' : 'arrow';
      var guide = p.origen === 'github' ? ' data-guide="' + esc(p.id) + '"' : '';
      btn = '<a class="btn" href="' + esc(p.enlace) + '" rel="noopener"' + guide + '>' + icon(ico, 18) + label + '</a>';
    }
    var meta = [p.plataforma, p.version ? 'v' + String(p.version).replace(/^v/i, '') : ''].filter(Boolean).join(' · ');
    return '' +
      '<article class="card' + (p.destacada ? ' is-featured' : '') + '" id="' + esc(p.id) + '" style="--accent:' + accent + ';--on-accent:' + ink + ';--i:' + i + '">' +
        '<div class="face">' +
          '<div class="face-top">' +
            '<img class="app-icon" src="' + esc(p.icono || 'assets/logo.png') + '" alt="" width="72" height="72" decoding="async">' +
            '<div class="names"><h3>' + esc(p.titulo) + '</h3><span class="meta">' + esc(meta) + '</span></div>' +
          '</div>' +
          '<p class="desc">' + esc(p.descripcion) + '</p>' +
        '</div>' +
        '<div class="body">' +
          '<div class="tags"><span class="tag' + (dev ? ' is-dev' : '') + '">' + (dev ? 'En desarrollo' : 'Publicada') + '</span>' +
            (p.etiqueta ? '<span class="tag is-extra">' + esc(p.etiqueta) + '</span>' : '') + '</div>' +
          '<p class="feats">' + esc(feats) + '</p>' +
        '</div>' +
        '<div class="foot">' + btn + '</div>' +
      '</article>';
  }

  // Las apps publicadas van siempre primero; dentro de cada grupo se respeta el orden de la hoja.
  var visibles = P.filter(function (p) { return p.estado !== 'oculta'; })
    .sort(function (a, b) { return (a.estado === 'desarrollo') - (b.estado === 'desarrollo') || (a.orden || 0) - (b.orden || 0); });
  // Un espacio para las disponibles y otro para las que siguen en desarrollo; el vacío no se muestra.
  var numero = 0;
  // Con cuatro apps o menos, en pantallas anchas las dos secciones comparten fila.
  document.getElementById('proyectos').classList.toggle('fila', visibles.length <= 4);
  [['disponibles', false], ['en-desarrollo', true]].forEach(function (grupo) {
    var apps = visibles.filter(function (p) { return (p.estado === 'desarrollo') === grupo[1]; });
    var bloque = document.getElementById(grupo[0]);
    bloque.hidden = !apps.length;
    bloque.style.setProperty('--n', apps.length);
    bloque.querySelector('.cuantas').textContent = apps.length;
    bloque.querySelector('.grid').innerHTML = apps.map(function (p) { return card(p, numero++); }).join('');
  });
  // Las descargas desde GitHub abren antes la guía de instalación.
  document.getElementById('proyectos').addEventListener('click', function (e) {
    var a = e.target.closest('a[data-guide]');
    if (!a || !window.openGuide || e.ctrlKey || e.metaKey || e.shiftKey) return;
    var app = P.filter(function (p) { return p.id === a.dataset.guide; })[0];
    if (!app) return;
    e.preventDefault();
    window.openGuide(app, a.closest('.card'));
  });
  if (SITE.titulo) document.querySelector('h1').textContent = SITE.titulo;
  var sub = document.getElementById('subtitulo');
  if (SITE.subtitulo) { sub.textContent = SITE.subtitulo; sub.hidden = false; }
  if (SITE.pie) document.getElementById('pie').textContent = SITE.pie;
  document.getElementById('year').textContent = new Date().getFullYear();

  // Todos los paneles con las mismas medidas: cada bloque toma la altura del más alto.
  var BLOQUES = ['h3', '.face', '.feats', '.body'];
  function igualar() {
    var cards = Array.prototype.slice.call(document.querySelectorAll('.card:not(.is-featured)'));
    BLOQUES.forEach(function (sel) {
      var els = cards.map(function (c) { return c.querySelector(sel); }).filter(Boolean);
      els.forEach(function (el) { el.style.minHeight = ''; });
      var alto = Math.max.apply(null, els.map(function (el) { return el.offsetHeight; }).concat(0));
      els.forEach(function (el) { el.style.minHeight = alto + 'px'; });
    });
  }
  // Solo se recalcula si cambia el ancho: en el móvil la barra del navegador cambia el alto al desplazarse.
  var ancho = 0, pendiente = 0;
  function revisar() {
    if (document.documentElement.clientWidth === ancho) return;
    ancho = document.documentElement.clientWidth;
    igualar();
  }
  window.addEventListener('resize', function () {
    cancelAnimationFrame(pendiente);
    pendiente = requestAnimationFrame(revisar);
  });
  revisar();
  if (document.fonts) {
    document.fonts.ready.then(igualar);
    document.fonts.addEventListener('loadingdone', igualar);
  }

  // Las animaciones de entrada empiezan una sola vez, con la tipografía ya cargada.
  var root = document.documentElement;
  var go = function () { root.classList.add('ready'); };
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(go);
    setTimeout(go, 600);
  } else {
    go();
  }
})();
