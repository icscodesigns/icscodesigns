(function () {
  var P = window.PROJECTS || [];
  var S = 'fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"';
  var ICONS = {
    skip: '<path d="M5 5l9 7-9 7zM16 5v14"/>',
    mute: '<path d="M4 9v6h4l5 4V5L8 9zM17 9l4 6M21 9l-4 6"/>',
    timer: '<circle cx="12" cy="13" r="7"/><path d="M12 9v4l2.5 2M9 3h6"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    trophy: '<path d="M8 4h8v5a4 4 0 01-8 0zM8 6H4a3 3 0 004 4M16 6h4a3 3 0 01-4 4M12 13v4M8 20h8"/>',
    refresh: '<path d="M20 11a8 8 0 00-14-4L4 9M4 4v5h5M4 13a8 8 0 0014 4l2-2M20 20v-5h-5"/>',
    dumbbell: '<path d="M6 8v8M3 10v4M18 8v8M21 10v4M6 12h12"/>',
    flame: '<path d="M12 3c1 4 5 5 5 10a5 5 0 01-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-4-1-6 1-9z"/>',
    bolt: '<path d="M13 3L5 13h6l-1 8 8-10h-6z"/>',
    lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/>',
    users: '<circle cx="9" cy="9" r="3"/><path d="M3 20c0-3.5 2.5-6 6-6s6 2.5 6 6M16 6a3 3 0 010 6M18 14c2 .7 3 2.8 3 6"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    bell: '<path d="M6 16V11a6 6 0 0112 0v5l2 2H4zM10 21h4"/>',
    inbox: '<path d="M3 13l3-8h12l3 8v6H3zM3 13h5l1 3h6l1-3h5"/>',
    piggy: '<path d="M5 12a7 6 0 0114 0c0 2-1 3-2 4v3h-3v-1h-4v1H7v-3c-1-1-2-2-2-4zM9 9h3"/>',
    widget: '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
    clock: '<circle cx="12" cy="12" r="8"/><path d="M12 7v5l3 2"/>',
    route: '<circle cx="6" cy="18" r="2"/><circle cx="18" cy="6" r="2"/><path d="M8 18h6a3 3 0 000-6h-4a3 3 0 010-6h6"/>',
    map: '<path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14"/>',
    download: '<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>'
  };
  function icon(name, size) {
    var s = size || 22;
    return '<svg class="ico" width="' + s + '" height="' + s + '" viewBox="0 0 24 24" ' + S + ' aria-hidden="true">' + (ICONS[name] || '') + '</svg>';
  }
  function esc(t) {
    return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; });
  }
  var PALETTE = [['#2fd7c7', '#03201d'], ['#2cbe82', '#04261a'], ['#5b7cff', '#0a1233'], ['#1352de', '#ffffff'], ['#ff8a3d', '#2a1200']];
  var KEYWORDS = [
    [/salt|skip/i, 'skip'], [/anunci|silenc/i, 'mute'], [/temporiz|sue\u00f1o|tiempo|hora/i, 'timer'],
    [/estad\u00edstic|punt|grafic/i, 'chart'], [/liga|ranking|r\u00e9cord|logro/i, 'trophy'], [/actualiz/i, 'refresh'],
    [/rutina|entren/i, 'dumbbell'], [/racha/i, 'flame'], [/autom\u00e1tic|r\u00e1pid/i, 'bolt'],
    [/privad|invitaci|seguro/i, 'lock'], [/grupo|usuario|amig|balance/i, 'users'], [/crear|a\u00f1adir|editar/i, 'plus'],
    [/aviso|notific|detecta/i, 'bell'], [/bandeja|revisi/i, 'inbox'], [/ahorro/i, 'piggy'], [/widget/i, 'widget'],
    [/llegada|vivo|reloj|horario/i, 'clock'], [/sigue|recorrido|ruta/i, 'route'], [/mapa|pie|parada/i, 'map']
  ];
  function featIcon(text) {
    for (var i = 0; i < KEYWORDS.length; i++) if (KEYWORDS[i][0].test(text)) return KEYWORDS[i][1];
    return 'bolt';
  }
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
    var feats = String(p.caracteristicas || '').split(';').map(function (t) { return t.trim(); }).filter(Boolean).map(function (t) {
      return '<li>' + icon(featIcon(t), 20) + '<span>' + esc(t) + '</span></li>';
    }).join('');
    var dev = p.estado === 'desarrollo';
    var label = esc(p.textoBoton || 'Abrir');
    var btn = '';
    if (p.boton === 'proximamente') {
      btn = '<span class="btn is-soon" aria-disabled="true">' + icon('clock', 20) + esc(SITE.textoProximamente || 'Próximamente') + '</span>';
    } else if (p.boton === 'bloqueado' && (p.enlace || p.textoBoton)) {
      btn = '<span class="btn is-locked" aria-disabled="true">' + icon('lock', 20) + esc(SITE.textoBloqueado || p.textoBoton || 'No disponible') + '</span>';
    } else if (p.enlace) {
      var ico = /apk|descarg/i.test(p.textoBoton || '') ? 'download' : 'arrow';
      var guide = p.origen === 'github' ? ' data-guide="' + esc(p.id) + '"' : '';
      btn = '<a class="btn" href="' + esc(p.enlace) + '" rel="noopener"' + guide + '>' + icon(ico, 20) + label + '</a>';
    }
    var chips = [p.plataforma, p.version ? 'v' + String(p.version).replace(/^v/i, '') : ''].filter(Boolean)
      .map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('');
    return '' +
      '<article class="card' + (p.destacada ? ' is-featured' : '') + '" id="' + esc(p.id) + '" style="--accent:' + accent + ';--on-accent:' + ink + ';--i:' + i + '">' +
        '<div class="face">' +
          '<div class="face-top">' +
            '<img class="app-icon" src="' + esc(p.icono || 'assets/logo.png') + '" alt="" width="72" height="72" decoding="async"' + (i > 1 ? ' loading="lazy"' : '') + '>' +
            '<div class="tags">' +
              (p.etiqueta ? '<span class="tag is-extra">' + esc(p.etiqueta) + '</span>' : '') +
              '<span class="tag' + (dev ? ' is-dev' : '') + '">' + (dev ? 'En desarrollo' : 'Publicada') + '</span>' +
            '</div>' +
          '</div>' +
          '<h3>' + esc(p.titulo) + '</h3>' +
          (chips ? '<p class="meta">' + chips + '</p>' : '') +
          '<p>' + esc(p.descripcion) + '</p>' +
        '</div>' +
        '<ul class="feats" aria-label="Funciones principales">' + feats + '</ul>' + btn +
      '</article>';
  }

  // Las apps publicadas van siempre primero; dentro de cada grupo se respeta el orden de la hoja.
  var visibles = P.filter(function (p) { return p.estado !== 'oculta'; })
    .sort(function (a, b) { return (a.estado === 'desarrollo') - (b.estado === 'desarrollo') || (a.orden || 0) - (b.orden || 0); });
  // Un espacio para las disponibles y otro para las que siguen en desarrollo; el vacío no se muestra.
  var numero = 0;
  [['disponibles', false], ['en-desarrollo', true]].forEach(function (grupo) {
    var apps = visibles.filter(function (p) { return (p.estado === 'desarrollo') === grupo[1]; });
    var bloque = document.getElementById(grupo[0]);
    bloque.hidden = !apps.length;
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
  var BLOQUES = ['.face-top', 'h3', '.meta', '.face > p:last-child', '.face', '.feats'];
  function igualar() {
    var cards = Array.prototype.slice.call(document.querySelectorAll('.card:not(.is-featured)'));
    BLOQUES.forEach(function (sel) {
      var els = cards.map(function (c) { return c.querySelector(sel); }).filter(Boolean);
      els.forEach(function (el) { el.style.minHeight = ''; });
      var alto = Math.max.apply(null, els.map(function (el) { return el.offsetHeight; }).concat(0));
      els.forEach(function (el) { el.style.minHeight = alto + 'px'; });
    });
  }
  var pendiente = 0;
  window.addEventListener('resize', function () {
    cancelAnimationFrame(pendiente);
    pendiente = requestAnimationFrame(igualar);
  });
  igualar();
  if (document.fonts) {
    document.fonts.ready.then(igualar);
    document.fonts.addEventListener('loadingdone', igualar);
  }

  // Las animaciones de entrada empiezan una sola vez, con la tipografía ya cargada.
  var root = document.documentElement;
  var go = function () { root.classList.add('ready'); };
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(go);
    setTimeout(go, 1200);
  } else {
    go();
  }
})();
