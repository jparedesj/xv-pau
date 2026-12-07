/**
 * ============================================================================
 *  CONTROLADOR PRINCIPAL · INVITACIÓN DE XV AÑOS (ONE-PAGE)
 * ============================================================================
 */

(function () {
  const cfg = window.XV_CONFIG;
  if (!cfg) return;

  // --------------------------------------------------------------------------
  // Utilidades
  // --------------------------------------------------------------------------
  function getByPath(obj, path) {
    return path.split('.').reduce((acc, key) => (acc && acc[key] !== undefined ? acc[key] : undefined), obj);
  }

  function pad2(num) {
    return String(Math.max(0, num)).padStart(2, '0');
  }

  function showToast(message) {
    const root = document.getElementById('toast-root');
    if (!root) return;
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = message;
    root.appendChild(el);
    window.setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(8px)';
      el.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
      window.setTimeout(() => el.remove(), 320);
    }, 2600);
  }

  async function copyText(text, label) {
    const clean = (text || '').trim();
    if (!clean) return;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(clean);
      } else {
        const temp = document.createElement('textarea');
        temp.value = clean;
        temp.setAttribute('readonly', '');
        temp.style.position = 'fixed';
        temp.style.opacity = '0';
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        temp.remove();
      }
      showToast(`✦ ${label || 'Texto'} copiado al portapapeles`);
    } catch (err) {
      showToast('No fue posible copiar automáticamente');
    }
  }

  function getTimelineIcon(type) {
    const icons = {
      chapel:
        '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 3v5M9.5 5.5h5M6 21V12l6-4 6 4v9H6z" stroke-linecap="round" stroke-linejoin="round"/><path d="M10 21v-4a2 2 0 1 1 4 0v4"/></svg>',
      sparkle:
        '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 2.5L14.4 9.6L21.5 12L14.4 14.4L12 21.5L9.6 14.4L2.5 12L9.6 9.6L12 2.5Z" stroke-linejoin="round"/></svg>',
      crown:
        '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 17l2-9 4.5 4L12 6l2.5 6L19 8l2 9H3z" stroke-linejoin="round"/><path d="M4 20h16" stroke-linecap="round"/></svg>',
      champagne:
        '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M8 3h8l-1 7a3 3 0 0 1-6 0L8 3zM12 13v7M8.5 20h7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
      music:
        '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M9 18V5l12-2v13" stroke-linecap="round" stroke-linejoin="round"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>'
    };
    return icons[type] || icons.sparkle;
  }

  // --------------------------------------------------------------------------
  // 1. Hidratación de contenido desde config.js
  // --------------------------------------------------------------------------
  function hydrateContent() {
    document.title = `${cfg.quinceanera.tituloPortada} · ${cfg.quinceanera.nombreCompleto}`;

    document.querySelectorAll('[data-bind]').forEach((el) => {
      const value = getByPath(cfg, el.getAttribute('data-bind'));
      if (value !== undefined && value !== null) {
        el.textContent = value;
      }
    });

    const heroImg = document.getElementById('hero-bg-img');
    if (heroImg && cfg.imagenes.portada) heroImg.src = cfg.imagenes.portada;

    const portraitImg = document.getElementById('story-portrait-img');
    if (portraitImg && cfg.imagenes.retrato) portraitImg.src = cfg.imagenes.retrato;

    // Párrafos de historia
    const paragraphsEl = document.getElementById('story-paragraphs');
    if (paragraphsEl && Array.isArray(cfg.historia.parrafos)) {
      paragraphsEl.innerHTML = '';
      cfg.historia.parrafos.forEach((text) => {
        const p = document.createElement('p');
        p.textContent = text;
        paragraphsEl.appendChild(p);
      });
    }

    // Padres y Padrinos
    const parentsList = document.getElementById('parents-list');
    if (parentsList) {
      parentsList.innerHTML = '';
      cfg.historia.padres.nombres.forEach((name) => {
        const li = document.createElement('li');
        li.textContent = name;
        parentsList.appendChild(li);
      });
    }

    const godparentsList = document.getElementById('godparents-list');
    if (godparentsList) {
      godparentsList.innerHTML = '';
      cfg.historia.padrinos.nombres.forEach((name) => {
        const li = document.createElement('li');
        li.textContent = name;
        godparentsList.appendChild(li);
      });
    }

    // Itinerario
    const timelineEl = document.getElementById('timeline-list');
    if (timelineEl && Array.isArray(cfg.itinerario.momentos)) {
      cfg.itinerario.momentos.forEach((item) => {
        const article = document.createElement('article');
        article.className = 'timeline-item reveal';
        article.innerHTML = `
          <div class="timeline-card">
            <span class="timeline-time">${item.hora}</span>
            <h3>${item.titulo}</h3>
            ${item.lugar ? `<p class="timeline-place">${item.lugar}</p>` : ''}
            ${item.descripcion ? `<p class="timeline-desc">${item.descripcion}</p>` : ''}
          </div>
          <div class="timeline-node" aria-hidden="true">${getTimelineIcon(item.icono)}</div>
        `;
        timelineEl.appendChild(article);
      });
    }

    // Ubicaciones
    const venuesGrid = document.getElementById('venues-grid');
    if (venuesGrid && Array.isArray(cfg.ubicaciones.lugares)) {
      venuesGrid.innerHTML = '';
      cfg.ubicaciones.lugares.forEach((place) => {
        const card = document.createElement('article');
        card.className = 'venue-card reveal';
        card.innerHTML = `
          <div class="venue-card__media">
            <img src="${place.imagen}" alt="${place.titulo}" loading="lazy" />
            <span class="venue-card__badge">${place.badge}</span>
            <span class="venue-card__time">${place.hora}</span>
          </div>
          <div class="venue-card__body">
            <h3>${place.titulo}</h3>
            <p class="venue-card__address">${place.direccion}</p>
            ${place.detalle ? `<p class="venue-card__note">${place.detalle}</p>` : ''}
            <div class="venue-card__actions">
              <a href="${place.mapsUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--amethyst">
                <span>Ver en Mapa</span>
              </a>
              <button type="button" class="btn btn--outline-dark js-copy-address" data-address="${place.direccion.replace(/"/g, '&quot;')}">
                <span>Copiar Dirección</span>
              </button>
            </div>
          </div>
        `;
        venuesGrid.appendChild(card);
      });

      venuesGrid.querySelectorAll('.js-copy-address').forEach((btn) => {
        btn.addEventListener('click', () => {
          copyText(btn.getAttribute('data-address'), 'Dirección');
        });
      });
    }

    // Paleta sugerida y color reservado
    const swatchesEl = document.getElementById('palette-swatches');
    if (swatchesEl && Array.isArray(cfg.vestimenta.paletaSugerida)) {
      swatchesEl.innerHTML = '';
      cfg.vestimenta.paletaSugerida.forEach((swatch) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'swatch-item';
        btn.setAttribute('aria-label', `Tono sugerido: ${swatch.nombre}`);
        btn.innerHTML = `
          <span class="swatch-gem" style="background: ${swatch.hex};"></span>
          <span class="swatch-name">${swatch.nombre}</span>
        `;
        btn.addEventListener('click', () => {
          showToast(`✦ Tono sugerido: ${swatch.nombre}`);
        });
        swatchesEl.appendChild(btn);
      });
    }

    const reservedDot = document.getElementById('reserved-color-dot');
    if (reservedDot && cfg.vestimenta.colorReservado.hex) {
      reservedDot.style.background = `linear-gradient(135deg, #eee7ff 0%, ${cfg.vestimenta.colorReservado.hex} 60%, #a58ce8 100%)`;
    }

    // Enlace de mesa de regalos (si aplica)
    const giftLink = document.getElementById('gift-store-link');
    if (giftLink && cfg.regalos.mesa && cfg.regalos.mesa.url) {
      giftLink.href = cfg.regalos.mesa.url;
    }

    // Galería
    const galleryGrid = document.getElementById('gallery-grid');
    if (galleryGrid && Array.isArray(cfg.galeria.fotos)) {
      galleryGrid.innerHTML = '';
      cfg.galeria.fotos.forEach((photo, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `gallery-card${photo.formato === 'wide' ? ' gallery-card--wide' : ''} reveal`;
        btn.setAttribute('aria-label', photo.titulo ? `Ampliar fotografía: ${photo.titulo}` : `Ampliar fotografía ${idx + 1}`);
        const objectPos = photo.posicion ? ` style="object-position: ${photo.posicion};"` : '';
        btn.innerHTML = `
          <img src="${photo.src}" alt="${photo.titulo || `Galería XV de Paulina · foto ${idx + 1}`}" loading="lazy"${objectPos} />
        `;
        btn.addEventListener('click', () => openLightbox(idx));
        galleryGrid.appendChild(btn);
      });
    }
  }

  // --------------------------------------------------------------------------
  // 2. Partículas y Música Encantada
  // --------------------------------------------------------------------------
  const starlight = new window.StarlightField(document.getElementById('starlight-canvas'));
  const musicEngine = new window.FairytaleMusicEngine(cfg.musica);

  const musicFab = document.getElementById('music-fab');
  const musicToggleBtn = document.getElementById('music-toggle-btn');
  const musicStatusText = document.getElementById('music-status-text');

  function syncMusicUI(playing) {
    if (!musicFab || !musicToggleBtn || !musicStatusText) return;
    musicFab.classList.toggle('is-playing', playing);
    musicToggleBtn.setAttribute('aria-pressed', String(playing));
    musicStatusText.textContent = playing ? 'Reproduciendo música' : 'Música en pausa';
  }

  if (musicToggleBtn) {
    musicToggleBtn.addEventListener('click', async () => {
      const playing = await musicEngine.toggle();
      syncMusicUI(playing);
      musicFab.classList.add('show-label');
      window.setTimeout(() => musicFab.classList.remove('show-label'), 2400);
    });
  }

  // --------------------------------------------------------------------------
  // 3. Ritual de Apertura (Sello Real de Cristal)
  // --------------------------------------------------------------------------
  const gate = document.getElementById('envelope-gate');
  const openBtn = document.getElementById('open-invitation-btn');
  const silentBtn = document.getElementById('open-silent-btn');

  async function openInvitation(withMusic, event) {
    if (!gate || gate.classList.contains('is-opening')) return;

    if (event && event.clientX) {
      starlight.burst(event.clientX, event.clientY, 54);
    } else {
      starlight.burst(window.innerWidth / 2, window.innerHeight / 2, 54);
    }

    if (withMusic) {
      const started = await musicEngine.play();
      syncMusicUI(started);
      if (musicFab && started) {
        musicFab.classList.add('show-label');
        window.setTimeout(() => musicFab.classList.remove('show-label'), 3200);
      }
    }

    gate.classList.add('is-opening');
    document.body.classList.remove('gate-locked');
    document.body.classList.add('invitation-opened');

    window.setTimeout(() => {
      gate.classList.add('is-hidden');
    }, 1150);
  }

  if (openBtn) openBtn.addEventListener('click', (e) => openInvitation(true, e));
  if (silentBtn) silentBtn.addEventListener('click', (e) => openInvitation(false, e));

  // Permite abrir directamente con ?skipGate=1 si el anfitrión desea vista previa inmediata
  if (new URLSearchParams(window.location.search).get('skipGate') === '1' && gate) {
    gate.classList.add('is-hidden');
    document.body.classList.remove('gate-locked');
    document.body.classList.add('invitation-opened');
  }

  // --------------------------------------------------------------------------
  // 4. Cuenta Regresiva & Calendario (.ics + Google Calendar)
  // --------------------------------------------------------------------------
  const targetDate = new Date(cfg.evento.fechaISO);

  function updateCountdown() {
    const daysEl = document.getElementById('cd-days');
    const hoursEl = document.getElementById('cd-hours');
    const minutesEl = document.getElementById('cd-minutes');
    const secondsEl = document.getElementById('cd-seconds');
    if (!daysEl || !hoursEl || !minutesEl || !secondsEl) return;

    const diff = targetDate.getTime() - Date.now();
    if (Number.isNaN(diff) || diff <= 0) {
      daysEl.textContent = '00';
      hoursEl.textContent = '00';
      minutesEl.textContent = '00';
      secondsEl.textContent = '00';
      return;
    }

    const totalSec = Math.floor(diff / 1000);
    const days = Math.floor(totalSec / 86400);
    const hours = Math.floor((totalSec % 86400) / 3600);
    const minutes = Math.floor((totalSec % 3600) / 60);
    const seconds = totalSec % 60;

    daysEl.textContent = String(days).padStart(2, '0');
    hoursEl.textContent = pad2(hours);
    minutesEl.textContent = pad2(minutes);
    secondsEl.textContent = pad2(seconds);
  }

  function formatIcsDate(date) {
    return date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
  }

  function setupCalendarLinks() {
    const start = new Date(cfg.evento.fechaISO);
    const end = new Date(start.getTime() + (cfg.evento.duracionHoras || 6) * 3600 * 1000);
    const summary = `XV Años de ${cfg.quinceanera.nombreCompleto} (${cfg.quinceanera.apodo})`;
    const description = `${cfg.quinceanera.subtituloPortada}. Código de vestimenta: ${cfg.vestimenta.codigo}.`;
    const location = cfg.evento.ubicacionResumenCalendario || cfg.evento.ciudad;

    const gcalLink = document.getElementById('google-cal-link');
    if (gcalLink) {
      const params = new URLSearchParams({
        action: 'TEMPLATE',
        text: summary,
        dates: `${formatIcsDate(start)}/${formatIcsDate(end)}`,
        details: description,
        location: location
      });
      gcalLink.href = `https://calendar.google.com/calendar/render?${params.toString()}`;
    }

    const icsBtn = document.getElementById('download-ics-btn');
    if (icsBtn) {
      icsBtn.addEventListener('click', () => {
        const icsContent = [
          'BEGIN:VCALENDAR',
          'VERSION:2.0',
          'PRODID:-//XV Pau//Invitacion Encantada//ES',
          'CALSCALE:GREGORIAN',
          'BEGIN:VEVENT',
          `UID:xv-pau-${start.getTime()}@jardindecristal`,
          `DTSTAMP:${formatIcsDate(new Date())}`,
          `DTSTART:${formatIcsDate(start)}`,
          `DTEND:${formatIcsDate(end)}`,
          `SUMMARY:${summary}`,
          `DESCRIPTION:${description}`,
          `LOCATION:${location}`,
          'END:VEVENT',
          'END:VCALENDAR'
        ].join('\r\n');

        const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `XV-${cfg.quinceanera.nombreCompleto}-${cfg.evento.anio}.ics`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        window.setTimeout(() => URL.revokeObjectURL(url), 1000);
        showToast('✦ Recordatorio .ics descargado');
      });
    }
  }

  // --------------------------------------------------------------------------
  // 5. Lightbox de Galería
  // --------------------------------------------------------------------------
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightbox-img');
  const lbTitle = document.getElementById('lightbox-title');
  const lbSub = document.getElementById('lightbox-subtitle');
  const lbCounter = document.getElementById('lightbox-counter');
  let activePhotoIndex = 0;

  function renderLightboxPhoto(index) {
    const photos = cfg.galeria.fotos || [];
    if (!photos.length) return;
    activePhotoIndex = (index + photos.length) % photos.length;
    const item = photos[activePhotoIndex];
    lbImg.src = item.src;
    lbImg.alt = item.titulo || `Galería XV de Paulina · foto ${activePhotoIndex + 1}`;
    lbTitle.textContent = item.titulo || '';
    lbTitle.hidden = !item.titulo;
    lbSub.textContent = item.subtitulo || '';
    lbSub.hidden = !item.subtitulo;
    lbCounter.textContent = `${activePhotoIndex + 1} / ${photos.length}`;
  }

  function openLightbox(index) {
    if (!lightbox) return;
    renderLightboxPhoto(index);
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.style.overflow = '';
  }

  const lbClose = document.getElementById('lightbox-close');
  const lbPrev = document.getElementById('lightbox-prev');
  const lbNext = document.getElementById('lightbox-next');

  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lbPrev) lbPrev.addEventListener('click', () => renderLightboxPhoto(activePhotoIndex - 1));
  if (lbNext) lbNext.addEventListener('click', () => renderLightboxPhoto(activePhotoIndex + 1));

  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (!lightbox || lightbox.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') renderLightboxPhoto(activePhotoIndex - 1);
    if (e.key === 'ArrowRight') renderLightboxPhoto(activePhotoIndex + 1);
  });

  // --------------------------------------------------------------------------
  // 6. Botones de Copiado (Mesa de Regalos, CLABE, Hashtag)
  // --------------------------------------------------------------------------
  function bindCopyControls() {
    document.querySelectorAll('[data-copy-target]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = document.getElementById(btn.getAttribute('data-copy-target'));
        if (target) {
          let value = target.textContent || '';
          if (btn.getAttribute('data-copy-strip-spaces') === 'true') {
            value = value.replace(/\s+/g, '');
          }
          copyText(value, btn.getAttribute('data-copy-label') || 'Dato');
        }
      });
    });

    const hashtagBtn = document.getElementById('hashtag-copy-btn');
    const hashtagText = document.getElementById('hashtag-text');
    if (hashtagBtn && hashtagText) {
      hashtagBtn.addEventListener('click', () => {
        copyText(hashtagText.textContent, 'Hashtag');
      });
    }
  }

  // --------------------------------------------------------------------------
  // 7. RSVP Real + Pase Digital + Enlace WhatsApp
  // --------------------------------------------------------------------------
  function setupRsvp() {
    const form = document.getElementById('rsvp-form');
    const pillsWrap = document.getElementById('guest-pills');
    const guestsGroup = document.getElementById('guests-count-group');
    const songGroup = document.getElementById('song-group');
    const dietGroup = document.getElementById('diet-group');
    const passView = document.getElementById('rsvp-pass-view');
    const editBtn = document.getElementById('edit-rsvp-btn');
    if (!form || !pillsWrap) return;

    let selectedGuests = 2;
    const maxGuests = cfg.rsvp.maxInvitados || 5;

    pillsWrap.innerHTML = '';
    for (let i = 1; i <= maxGuests; i += 1) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `guest-pill${i === selectedGuests ? ' is-selected' : ''}`;
      btn.textContent = String(i);
      btn.setAttribute('aria-pressed', String(i === selectedGuests));
      btn.addEventListener('click', () => {
        selectedGuests = i;
        pillsWrap.querySelectorAll('.guest-pill').forEach((p, idx) => {
          const active = idx + 1 === selectedGuests;
          p.classList.toggle('is-selected', active);
          p.setAttribute('aria-pressed', String(active));
        });
      });
      pillsWrap.appendChild(btn);
    }

    function syncAttendanceFields() {
      const attending = form.querySelector('input[name="attending"]:checked')?.value === 'yes';
      if (guestsGroup) guestsGroup.hidden = !attending;
      if (songGroup) songGroup.hidden = !attending;
      if (dietGroup) dietGroup.hidden = !attending;
    }

    form.querySelectorAll('input[name="attending"]').forEach((radio) => {
      radio.addEventListener('change', syncAttendanceFields);
    });
    syncAttendanceFields();

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const nameInput = document.getElementById('rsvp-name');
      const guestName = (nameInput.value || '').trim();

      if (!guestName) {
        nameInput.focus();
        showToast('✦ Por favor escribe tu nombre completo');
        return;
      }

      const attending = form.querySelector('input[name="attending"]:checked')?.value === 'yes';
      const song = (document.getElementById('rsvp-song')?.value || '').trim();
      const diet = (document.getElementById('rsvp-diet')?.value || '').trim();
      const message = (document.getElementById('rsvp-message')?.value || '').trim();

      // Código único determinista visual para el pase
      let hash = 0;
      for (let i = 0; i < guestName.length; i += 1) {
        hash = (hash * 31 + guestName.charCodeAt(i)) % 9000;
      }
      const codeNum = 1000 + Math.abs(hash);

      document.getElementById('pass-guest-name').textContent = guestName;
      document.getElementById('pass-status-line').textContent = attending
        ? `Asistencia confirmada · ${selectedGuests} ${selectedGuests === 1 ? 'pase' : 'pases'}`
        : 'Gracias por avisarnos · Te llevaremos en el corazón';
      document.getElementById('pass-code-id').textContent = `SELLO #XV-${cfg.quinceanera.apodo.toUpperCase()}-${codeNum}`;

      const wishPreview = document.getElementById('pass-wish-preview');
      if (message) {
        wishPreview.textContent = `«${message}»`;
        wishPreview.hidden = false;
      } else {
        wishPreview.hidden = true;
      }

      // Construcción del mensaje elegante para WhatsApp
      const lines = [
        `✨ *Confirmación XV Años de ${cfg.quinceanera.nombreCompleto}* ✨`,
        `👤 *Invitado(s):* ${guestName}`,
        attending
          ? `💎 *Asistencia:* ¡Sí, ahí estaremos! (${selectedGuests} ${selectedGuests === 1 ? 'persona' : 'personas'})`
          : '🌙 *Asistencia:* Con mucha pena, no podremos asistir.'
      ];
      if (attending && song) lines.push(`🎵 *Canción sugerida:* ${song}`);
      if (attending && diet) lines.push(`🍽️ *Nota de menú:* ${diet}`);
      if (message) lines.push(`💌 *Deseo para ${cfg.quinceanera.apodo}:* "${message}"`);
      lines.push(`🔖 *Pase:* #XV-${cfg.quinceanera.apodo.toUpperCase()}-${codeNum}`);

      const waNumber = (cfg.rsvp.whatsappNumero || '').replace(/[^\d]/g, '');
      const waLink = document.getElementById('whatsapp-confirm-link');
      if (waLink) {
        waLink.href = `https://wa.me/${waNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
      }

      form.hidden = true;
      passView.hidden = false;
      starlight.burst(window.innerWidth / 2, window.innerHeight * 0.45, 64);
      showToast('✦ ¡Tu Pase Real está listo!');
    });

    if (editBtn) {
      editBtn.addEventListener('click', () => {
        passView.hidden = true;
        form.hidden = false;
      });
    }
  }

  // --------------------------------------------------------------------------
  // 8. Coreografía de Scroll, Menú Móvil & Constelación de Capítulos
  // --------------------------------------------------------------------------
  function setupScrollEffects() {
    const nav = document.getElementById('site-nav');
    const heroImg = document.getElementById('hero-bg-img');
    const timeline = document.getElementById('timeline-list');
    const railFill = document.getElementById('timeline-rail-fill');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Menú móvil
    const mobileBtn = document.getElementById('mobile-menu-toggle');
    const mobileDrawer = document.getElementById('mobile-drawer');
    if (mobileBtn && mobileDrawer) {
      mobileBtn.addEventListener('click', () => {
        const open = !mobileDrawer.classList.contains('is-open');
        mobileDrawer.classList.toggle('is-open', open);
        mobileBtn.classList.toggle('is-open', open);
        mobileBtn.setAttribute('aria-expanded', String(open));
        mobileDrawer.setAttribute('aria-hidden', String(!open));
      });
      mobileDrawer.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
          mobileDrawer.classList.remove('is-open');
          mobileBtn.classList.remove('is-open');
          mobileBtn.setAttribute('aria-expanded', 'false');
          mobileDrawer.setAttribute('aria-hidden', 'true');
        });
      });
    }

    // Revelado suave de secciones
    const revealEls = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
      const revealObserver = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-revealed');
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.14, rootMargin: '0px 0px -40px 0px' }
      );
      revealEls.forEach((el) => revealObserver.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add('is-revealed'));
    }

    // Seguimiento de capítulo activo
    const sections = Array.from(document.querySelectorAll('main > section[id]'));
    const dots = document.querySelectorAll('.constellation-dot');
    const navLinks = document.querySelectorAll('.site-nav__links a');

    function updateActiveSection() {
      const scrollMid = window.scrollY + window.innerHeight * 0.42;
      let activeId = sections[0]?.id || 'inicio';
      for (const sec of sections) {
        if (sec.offsetTop <= scrollMid) {
          activeId = sec.id;
        }
      }

      dots.forEach((dot) => {
        dot.classList.toggle('is-active', dot.getAttribute('data-section') === activeId);
      });

      navLinks.forEach((link) => {
        link.classList.toggle('is-active', link.getAttribute('href') === `#${activeId}`);
      });
    }

    let ticking = false;
    function onScroll() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const y = window.scrollY;
        if (nav) {
          nav.classList.toggle('is-visible', y > window.innerHeight * 0.32);
        }

        if (heroImg && !reducedMotion && window.innerWidth > 640 && y < window.innerHeight * 1.25) {
          heroImg.style.transform = `translateY(${Math.min(y * 0.14, 90)}px)`;
        } else if (heroImg && window.innerWidth <= 640) {
          heroImg.style.transform = '';
        }

        if (timeline && railFill) {
          const rect = timeline.getBoundingClientRect();
          const viewportMid = window.innerHeight * 0.62;
          const progress = Math.max(0, Math.min(1, (viewportMid - rect.top) / rect.height));
          railFill.style.height = `${(progress * 100).toFixed(1)}%`;
        }

        updateActiveSection();
        ticking = false;
      });
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // --------------------------------------------------------------------------
  // Inicialización
  // --------------------------------------------------------------------------
  hydrateContent();
  updateCountdown();
  window.setInterval(updateCountdown, 1000);
  setupCalendarLinks();
  bindCopyControls();
  setupRsvp();
  setupScrollEffects();
})();
