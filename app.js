/* ==========================================================================
   Rancho Don Ardillo | Interactividad v9 (WhatsApp-first + visor AQHA)
   Sin dependencias externas. Controles segmentados, header scroll state,
   cuadrícula de sementales con visor AQHA accesible, fachadas YouTube y
   constructor instantáneo de WhatsApp.
   ========================================================================== */

(function () {
  'use strict';

  const WHATSAPP_NUMBER = '524772665161';

  const STALLIONS = [
    {
      name: 'IM Renato Dun It',
      cross: 'Jose Osage × JE Two Hollywood',
      lineTags: ['hollywood-dun-it'],
      subtitle: 'Registro AQHA 5820594 · Dun 2017 · Línea Hollywood Dun It',
      availability: 'Cala de caballo y rodeo. Semen congelado disponible.',
      photo: 'assets/semental-im-renato-dun-it.webp?v=8',
      alt: 'IM Renato Dun It, semental Cuarto de Milla dun de Rancho Don Ardillo',
      aqhaSrc: 'assets/registro-im-renato-dun-it.webp?v=8',
      aqhaTitle: 'Registro AQHA: IM Renato Dun It',
      waText: 'Hola Rancho Don Ardillo, quiero informes de IM Renato Dun It'
    },
    {
      name: 'RSC Poco Casino',
      cross: 'WCR Poco Bar Wimp EE × Kros Classy Casino',
      lineTags: ['cj-sugar'],
      subtitle: 'Registro AQHA 5870739 · Red Roan 2016 · Línea CJ Sugar',
      availability: 'Líneas de rienda. Semen congelado disponible.',
      photo: 'assets/semental-rsc-poco-casino.webp?v=8',
      alt: 'RSC Poco Casino, semental Cuarto de Milla red roan en corral',
      aqhaSrc: 'assets/registro-rsc-poco-casino.webp?v=8',
      aqhaTitle: 'Registro AQHA: RSC Poco Casino',
      waText: 'Hola Rancho Don Ardillo, quiero informes de RSC Poco Casino'
    },
    {
      name: 'SB Conejo Expréss',
      cross: 'JE Blue Express × Lajitas Six Gin',
      lineTags: ['tanqueray-gin'],
      subtitle: 'Registro AQHA 5676642 · Bay 2015 · Línea Tanqueray Gin',
      availability: 'Líneas de ganado. Mejor caballo de México en Ranch Sorting 2022 (Cuarto de Milla). Semen congelado disponible.',
      photo: 'assets/semental-sb-conejo-express.webp?v=8',
      alt: 'SB Conejo Expréss, semental Cuarto de Milla bay de perfil en corral',
      aqhaSrc: 'assets/registro-sb-conejo-express.webp?v=8',
      aqhaTitle: 'Registro AQHA: SB Conejo Expréss',
      waText: 'Hola Rancho Don Ardillo, quiero informes de SB Conejo Express'
    },
    {
      name: 'IM Peter Pan',
      cross: 'WCR Poco Bar Wimp EE × SB Smokin Shiners',
      lineTags: ['cj-sugar', 'shining-spark'],
      subtitle: 'Registro AQHA 5961858 · Bay 2019 · Líneas CJ Sugar y Shining Spark',
      availability: 'Líneas de rienda, destacado en lazo doble y Ranch Sorting. Semen congelado disponible.',
      photo: 'assets/semental-im-peter-pan.webp?v=8',
      alt: 'IM Peter Pan trabajando en pista de lazo doble',
      aqhaSrc: 'assets/registro-im-peter-pan.webp?v=9',
      aqhaTitle: 'Registro AQHA: IM Peter Pan',
      waText: 'Hola Rancho Don Ardillo, quiero informes de IM Peter Pan'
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
      logistics: 'Envíos a todo México con termo de transporte propio. Coordinar fecha y destino.'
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

  /* ---------- Analítica sin PII (GA4 eventos clave) ---------- */
  function trackEvent(eventName, params) {
    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, params || {});
    }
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
  const stallionGrid = document.getElementById('stallion-grid');
  const stallionEmpty = document.getElementById('stallion-empty');
  const stallionSearch = document.getElementById('stallion-search');
  const stallionFilterBtns = document.querySelectorAll('[data-stallion-filter]');
  let activeLineFilter = 'todos';

  function renderStallions() {
    if (!stallionGrid) return;
    const query = (stallionSearch ? stallionSearch.value : '').trim().toLowerCase();

    const filtered = STALLIONS.filter(function (s) {
      const matchLine = activeLineFilter === 'todos' || s.lineTags.indexOf(activeLineFilter) !== -1;
      const matchText = !query || (s.name + ' ' + s.cross + ' ' + s.subtitle + ' ' + s.availability).toLowerCase().indexOf(query) !== -1;
      return matchLine && matchText;
    });

    if (filtered.length === 0) {
      stallionGrid.innerHTML = '';
      if (stallionEmpty) stallionEmpty.hidden = false;
      return;
    }

    if (stallionEmpty) stallionEmpty.hidden = true;
    stallionGrid.innerHTML = filtered.map(function (s) {
      const aqhaBtn = s.aqhaSrc
        ? '<a class="action-link action-link-muted" href="' + escapeHtml(s.aqhaSrc) + '" target="_blank" rel="noopener noreferrer" data-aqha-src="' + escapeHtml(s.aqhaSrc) + '" data-aqha-title="' + escapeHtml(s.aqhaTitle) + '">Ver registro AQHA</a>'
        : '';
      return (
        '<article class="stallion-item">' +
          '<div class="editorial-frame ratio-landscape">' +
            '<img src="' + escapeHtml(s.photo) + '" alt="' + escapeHtml(s.alt) + '" width="960" height="720" loading="lazy" decoding="async">' +
          '</div>' +
          '<div class="stallion-body">' +
            '<h3 class="entity-name">' + escapeHtml(s.name) + '</h3>' +
            '<p class="entity-sub">' + escapeHtml(s.subtitle) + '</p>' +
            '<dl class="stallion-meta">' +
              '<div><dt>Padres (AQHA)</dt><dd>' + escapeHtml(s.cross) + '</dd></div>' +
              '<div><dt>Disciplina y dosis</dt><dd>' + escapeHtml(s.availability) + '</dd></div>' +
            '</dl>' +
            '<div class="stallion-actions">' +
              aqhaBtn +
              '<a class="action-link" href="' + waUrl(s.waText) + '" target="_blank" rel="noopener noreferrer" data-wa-intent="maquila" data-wa-item="' + escapeHtml(s.name) + '">Consultar por WhatsApp →</a>' +
            '</div>' +
          '</div>' +
        '</article>'
      );
    }).join('');
  }

  stallionFilterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      activeLineFilter = btn.getAttribute('data-stallion-filter') || 'todos';
      stallionFilterBtns.forEach(function (b) {
        b.setAttribute('aria-selected', b === btn ? 'true' : 'false');
      });
      trackEvent('stallion_filter', { filter_value: activeLineFilter });
      renderStallions();
    });
  });

  if (stallionSearch) {
    stallionSearch.addEventListener('input', renderStallions);
  }

  /* ---------- Visor accesible de Registro AQHA (<dialog>) ---------- */
  const aqhaDialog = document.getElementById('aqha-dialog');
  const aqhaDialogTitle = document.getElementById('aqha-dialog-title');
  const aqhaDialogImg = document.getElementById('aqha-dialog-img');
  const aqhaDialogClose = document.getElementById('aqha-dialog-close');

  if (aqhaDialog && aqhaDialogImg) {
    document.addEventListener('click', function (ev) {
      const trigger = ev.target.closest ? ev.target.closest('[data-aqha-src]') : null;
      if (!trigger) return;
      const src = trigger.getAttribute('data-aqha-src');
      const title = trigger.getAttribute('data-aqha-title') || 'Registro AQHA';
      if (!src) return;
      ev.preventDefault();
      if (aqhaDialogTitle) aqhaDialogTitle.textContent = title;
      aqhaDialogImg.src = src;
      aqhaDialogImg.alt = title + ' (propietario y domicilios reservados por privacidad)';
      trackEvent('aqha_certificate_view', {
        stallion_name: title.replace(/^Registro AQHA:\s*/i, '')
      });
      if (typeof aqhaDialog.showModal === 'function') {
        aqhaDialog.showModal();
      } else {
        aqhaDialog.setAttribute('open', 'open');
      }
    });

    if (aqhaDialogClose) {
      aqhaDialogClose.addEventListener('click', function () {
        if (typeof aqhaDialog.close === 'function') {
          aqhaDialog.close();
        } else {
          aqhaDialog.removeAttribute('open');
        }
      });
    }

    aqhaDialog.addEventListener('click', function (ev) {
      if (ev.target === aqhaDialog && typeof aqhaDialog.close === 'function') {
        aqhaDialog.close();
      }
    });
  }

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
            '<a class="action-link" href="' + waUrl(msg) + '" target="_blank" rel="noopener noreferrer" data-wa-intent="centro" data-wa-item="' + escapeHtml(svc.name) + '">' +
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
      trackEvent('service_filter', { filter_value: activeServiceMode });
      renderServices();
    });
  });

  /* ---------- Fachadas click-to-play de YouTube ---------- */
  document.querySelectorAll('[data-yt-id]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const ytId = btn.getAttribute('data-yt-id');
      const title = btn.getAttribute('data-yt-title') || 'Video de Rancho Don Ardillo';
      if (!ytId) return;
      trackEvent('video_play_click', { video_id: ytId, video_title: title });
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
    waCta.setAttribute('data-wa-intent', activeTopic);
    waCta.setAttribute('data-wa-item', 'wa_builder_' + activeTopic);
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

  /* ---------- Tracking delegado de clics a WhatsApp (sin PII) ---------- */
  document.addEventListener('click', function (ev) {
    const link = ev.target.closest ? ev.target.closest('a[href^="https://wa.me/"]') : null;
    if (!link) return;
    const section = link.closest('section, header, footer');
    const sectionId = (section && section.id) ? section.id : (section ? section.tagName.toLowerCase() : 'page');
    let intent = link.getAttribute('data-wa-intent') || '';
    if (link.id === 'wa-builder-cta') {
      intent = activeTopic;
    } else if (!intent) {
      if (sectionId === 'potros') intent = 'potros';
      else if (sectionId === 'sementales') intent = 'maquila';
      else if (sectionId === 'centro-reproductivo') intent = 'centro';
      else if (sectionId === 'videos') intent = 'video';
      else intent = 'general';
    }
    const itemName = link.getAttribute('data-wa-item') || (link.id === 'wa-builder-cta' ? ('wa_builder_' + activeTopic) : '');
    const ctaLabel = (link.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 60);
    const payload = {
      section_id: sectionId,
      intent: intent,
      cta_label: ctaLabel
    };
    if (itemName) {
      payload.item_name = itemName;
    }
    trackEvent('whatsapp_click', payload);
  });
})();
