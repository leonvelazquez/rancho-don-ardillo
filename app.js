/* ==========================================================================
   Rancho Don Ardillo | Interactividad v4 (WhatsApp-first)
   Sin dependencias externas. Controles segmentados, header scroll state,
   fachadas YouTube click-to-play y constructor instantáneo de WhatsApp.
   ========================================================================== */

(function () {
  'use strict';

  const WHATSAPP_NUMBER = '524772665161';

  const STALLIONS = [
    {
      name: 'IM Renato Dun It',
      cross: 'Jose Osage × Hollywood Dun It',
      lineTags: ['hollywood-dun-it'],
      lineLabel: 'Línea Hollywood Dun It',
      availability: 'Cala de caballo y rodeo · Semen congelado disponible',
      waText: 'Hola Rancho Don Ardillo, quiero informes de maquila o dosis de IM Renato Dun It.'
    },
    {
      name: 'RSC Poco Casino',
      cross: 'CJ Sugar × My Blue Wagon',
      lineTags: ['cj-sugar'],
      lineLabel: 'Línea CJ Sugar',
      availability: 'Líneas de rienda · Semen congelado disponible',
      waText: 'Hola Rancho Don Ardillo, quiero informes de maquila o dosis de RSC Poco Casino.'
    },
    {
      name: 'SB Conejo Expréss',
      cross: 'El Ausente × Tanqueray Gin',
      lineTags: ['tanqueray-gin'],
      lineLabel: 'Línea Tanqueray Gin',
      availability: 'Líneas de ganado · Mejor caballo de México 2022 · Semen congelado disponible',
      waText: 'Hola Rancho Don Ardillo, quiero informes de maquila o dosis de SB Conejo Expréss.'
    },
    {
      name: 'IM Peter Pan',
      cross: 'CJ Sugar × Shining Spark',
      lineTags: ['cj-sugar'],
      lineLabel: 'Línea CJ Sugar',
      availability: 'Líneas de rienda · Destacado en lazo doble y ranch sporting · Semen congelado disponible',
      waText: 'Hola Rancho Don Ardillo, quiero informes de maquila o dosis de IM Peter Pan.'
    }
  ];

  const SERVICES = [
    {
      name: 'Inseminación artificial',
      mode: 'centro',
      modeLabel: 'En el centro',
      detail: 'Servicio clínico con seguimiento folicular para programar el momento óptimo.',
      logistics: 'Atención en Guanajuato y Jalisco con cita previa.'
    },
    {
      name: 'Transferencia de embriones',
      mode: 'centro',
      modeLabel: 'En el centro',
      detail: 'Programa reproductivo para aprovechar yeguas donadoras en temporada.',
      logistics: 'Coordinación previa de calendario y receptoras.'
    },
    {
      name: 'Congelado de semen equino',
      mode: 'centro',
      modeLabel: 'En el centro',
      detail: 'Colecta, evaluación computarizada iSperm y criopreservación a -196 °C.',
      logistics: 'Programación de sesiones en laboratorio.'
    },
    {
      name: 'Diagnóstico de gestación',
      mode: 'centro',
      modeLabel: 'En el centro',
      detail: 'Evaluación ecográfica con ultrasonido folicular y barrido uterino.',
      logistics: 'Seguimiento clínico por cita.'
    },
    {
      name: 'Almacenaje de semen',
      mode: 'centro',
      modeLabel: 'En el centro',
      detail: 'Resguardo criogénico continuo de dosis congeladas en laboratorio.',
      logistics: 'Confirmar capacidad y plan de almacenaje.'
    },
    {
      name: 'Envíos de semen',
      mode: 'envio',
      modeLabel: 'Envío en termo criogénico',
      detail: 'Despacho de dosis congeladas en termo criogénico.',
      logistics: 'Confirmar cobertura por estado y logística de envío.'
    },
    {
      name: 'Trabajo con sementales',
      mode: 'centro',
      modeLabel: 'En el centro',
      detail: 'Manejo y preparación reproductiva de sementales en temporada.',
      logistics: 'Evaluación y calendario directo por WhatsApp.'
    }
  ];

  function waUrl(text) {
    return 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(text);
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, function (ch) {
      return ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
      })[ch];
    });
  }

  /* ---------- Header flotante: cambio de logo blanco -> rojo al hacer scroll ---------- */
  const header = document.getElementById('site-header');
  const sentinel = document.querySelector('.hero-sentinel');

  if (header && sentinel && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        header.classList.toggle('is-scrolled', !entry.isIntersecting);
      });
    }, { threshold: 0 });
    observer.observe(sentinel);
  } else if (header) {
    window.addEventListener('scroll', function () {
      header.classList.toggle('is-scrolled', window.scrollY > 72);
    }, { passive: true });
  }

  /* ---------- Navegación móvil ---------- */
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', function () {
      const open = navLinks.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navLinks.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------- Comparador interactivo de sementales ---------- */
  const stallionBody = document.getElementById('stallion-tbody');
  const stallionEmpty = document.getElementById('stallion-empty');
  const stallionSearch = document.getElementById('stallion-search');
  const stallionFilterBtns = document.querySelectorAll('[data-stallion-filter]');
  let activeLineFilter = 'todos';

  function renderStallions() {
    if (!stallionBody) return;
    const query = (stallionSearch ? stallionSearch.value : '').trim().toLowerCase();

    const filtered = STALLIONS.filter(function (s) {
      const matchLine = activeLineFilter === 'todos' || s.lineTags.indexOf(activeLineFilter) !== -1;
      const matchText = !query || (s.name + ' ' + s.cross + ' ' + s.lineLabel).toLowerCase().indexOf(query) !== -1;
      return matchLine && matchText;
    });

    if (filtered.length === 0) {
      stallionBody.innerHTML = '';
      if (stallionEmpty) stallionEmpty.hidden = false;
      return;
    }

    if (stallionEmpty) stallionEmpty.hidden = true;
    stallionBody.innerHTML = filtered.map(function (s) {
      return (
        '<tr>' +
          '<td data-label="Semental">' +
            '<span class="entity-name">' + escapeHtml(s.name) + '</span>' +
            '<span class="entity-sub">' + escapeHtml(s.lineLabel) + '</span>' +
          '</td>' +
          '<td data-label="Cruce confirmado">' + escapeHtml(s.cross) + '</td>' +
          '<td data-label="Disciplina y estatus">' + escapeHtml(s.availability) + '</td>' +
          '<td data-label="Contacto">' +
            '<a class="action-link" href="' + waUrl(s.waText) + '" target="_blank" rel="noopener noreferrer">' +
              'Consultar →' +
            '</a>' +
          '</td>' +
        '</tr>'
      );
    }).join('');
  }

  stallionFilterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      activeLineFilter = btn.getAttribute('data-stallion-filter') || 'todos';
      stallionFilterBtns.forEach(function (b) {
        b.setAttribute('aria-selected', b === btn ? 'true' : 'false');
      });
      renderStallions();
    });
  });

  if (stallionSearch) {
    stallionSearch.addEventListener('input', renderStallions);
  }

  renderStallions();

  /* ---------- Comparador interactivo de servicios ---------- */
  const serviceBody = document.getElementById('service-tbody');
  const serviceFilterBtns = document.querySelectorAll('[data-service-filter]');
  let activeServiceMode = 'todos';

  function renderServices() {
    if (!serviceBody) return;
    const filtered = SERVICES.filter(function (svc) {
      return activeServiceMode === 'todos' || svc.mode === activeServiceMode;
    });

    serviceBody.innerHTML = filtered.map(function (svc) {
      const msg = 'Hola Rancho Don Ardillo, quiero informes sobre ' + svc.name + ' en el Centro de Reproducción Equina.';
      return (
        '<tr>' +
          '<td data-label="Servicio">' +
            '<span class="entity-name">' + escapeHtml(svc.name) + '</span>' +
            '<span class="entity-sub">' + escapeHtml(svc.modeLabel) + '</span>' +
          '</td>' +
          '<td data-label="Qué incluye">' + escapeHtml(svc.detail) + '</td>' +
          '<td data-label="Logística y cotización">' + escapeHtml(svc.logistics) + '</td>' +
          '<td data-label="Contacto">' +
            '<a class="action-link" href="' + waUrl(msg) + '" target="_blank" rel="noopener noreferrer">' +
              'Cotizar →' +
            '</a>' +
          '</td>' +
        '</tr>'
      );
    }).join('');
  }

  serviceFilterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      activeServiceMode = btn.getAttribute('data-service-filter') || 'todos';
      serviceFilterBtns.forEach(function (b) {
        b.setAttribute('aria-selected', b === btn ? 'true' : 'false');
      });
      renderServices();
    });
  });

  renderServices();

  /* ---------- Fachadas click-to-play de YouTube ---------- */
  document.querySelectorAll('[data-yt-id]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const ytId = btn.getAttribute('data-yt-id');
      const title = btn.getAttribute('data-yt-title') || 'Video de Rancho Don Ardillo';
      if (!ytId) return;
      const container = btn.parentElement;
      if (!container) return;

      const iframe = document.createElement('iframe');
      iframe.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(ytId) + '?autoplay=1&rel=0';
      iframe.title = title;
      iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
      iframe.allowFullscreen = true;
      iframe.loading = 'lazy';

      container.innerHTML = '';
      container.appendChild(iframe);
    });
  });

  /* ---------- Constructor instantáneo de consulta a WhatsApp ---------- */
  const waTopicLabels = {
    potros: 'potros en vientre a 10 pagos',
    maquila: 'maquilas y envío de semen en termo criogénico',
    centro: 'servicios del Centro de Reproducción Equina'
  };
  const waTopicBtns = document.querySelectorAll('[data-wa-topic]');
  const waEstado = document.getElementById('wa-estado');
  const waDetalle = document.getElementById('wa-detalle');
  const waCta = document.getElementById('wa-builder-cta');
  let activeTopic = 'potros';

  function updateWaBuilderLink() {
    if (!waCta) return;
    const topicText = waTopicLabels[activeTopic] || waTopicLabels.potros;
    const parts = ['Hola Rancho Don Ardillo, quiero informes sobre ' + topicText + '.'];
    const estadoVal = waEstado ? waEstado.value.trim() : '';
    const detalleVal = waDetalle ? waDetalle.value.trim() : '';
    if (estadoVal) parts.push('Estado: ' + estadoVal + '.');
    if (detalleVal) parts.push('Detalle: ' + detalleVal);
    waCta.setAttribute('href', waUrl(parts.join(' ')));
  }

  waTopicBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      activeTopic = btn.getAttribute('data-wa-topic') || 'potros';
      waTopicBtns.forEach(function (b) {
        b.setAttribute('aria-selected', b === btn ? 'true' : 'false');
      });
      updateWaBuilderLink();
    });
  });

  if (waEstado) waEstado.addEventListener('input', updateWaBuilderLink);
  if (waDetalle) waDetalle.addEventListener('input', updateWaBuilderLink);
  updateWaBuilderLink();
})();
