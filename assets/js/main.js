'use strict';

(() => {
  const doc = document;
  const root = doc.documentElement;
  const body = doc.body;

  // Current year.
  doc.querySelectorAll('[data-year]').forEach((node) => {
    node.textContent = String(new Date().getFullYear());
  });

  // Sticky header and reading progress.
  const header = doc.querySelector('[data-header]');
  const progressBar = doc.querySelector('.progress span');
  const updateScrollUI = () => {
    const y = window.scrollY;
    header?.classList.toggle('is-scrolled', y > 16);
    if (progressBar) {
      const max = Math.max(1, doc.documentElement.scrollHeight - window.innerHeight);
      progressBar.style.transform = `scaleX(${Math.min(1, y / max)})`;
    }
  };
  updateScrollUI();
  window.addEventListener('scroll', updateScrollUI, { passive: true });
  window.addEventListener('resize', updateScrollUI, { passive: true });

  // Mobile navigation.
  const menuButton = doc.querySelector('.menu-button');
  const mobileMenu = doc.getElementById('mobile-menu');
  const setMenu = (open) => {
    if (!menuButton || !mobileMenu) return;
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    mobileMenu.hidden = !open;
  };
  menuButton?.addEventListener('click', () => {
    setMenu(menuButton.getAttribute('aria-expanded') !== 'true');
  });
  mobileMenu?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setMenu(false)));
  doc.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuButton?.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      menuButton.focus();
    }
  });
  window.matchMedia('(min-width: 1081px)').addEventListener('change', (event) => {
    if (event.matches) setMenu(false);
  });

  // Reveal content once. Items remain visible after entering the viewport.
  const revealItems = [...doc.querySelectorAll('.reveal')];
  const reduceMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!('IntersectionObserver' in window) || reduceMotionQuery.matches || root.dataset.reduceMotion === 'true') {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  } else {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -4% 0px' });
    revealItems.forEach((item) => observer.observe(item));
  }

  // Consumables assistant: validates locally and opens a prefilled WhatsApp message.
  const finderForm = doc.getElementById('finder-form');
  if (finderForm) {
    const brandError = doc.getElementById('brand-error');
    const modelInput = doc.getElementById('printer-model');
    const modelError = doc.getElementById('model-error');

    const clearModelError = () => {
      modelInput?.classList.remove('field-invalid');
      modelInput?.removeAttribute('aria-invalid');
      if (modelError) modelError.textContent = '';
    };
    modelInput?.addEventListener('input', clearModelError);
    finderForm.querySelectorAll('input[name="brand"]').forEach((radio) => {
      radio.addEventListener('change', () => { if (brandError) brandError.textContent = ''; });
    });

    finderForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const data = new FormData(finderForm);
      const brand = String(data.get('brand') || '').trim();
      const model = String(data.get('model') || '').trim();
      const need = String(data.get('need') || 'tinta o tóner');
      const delivery = data.get('delivery') === 'on';
      let valid = true;

      if (!brand) {
        if (brandError) brandError.textContent = 'Selecciona la marca de tu impresora.';
        valid = false;
      }
      if (model.length < 3) {
        if (modelError) modelError.textContent = 'Escribe el modelo exacto con al menos 3 caracteres.';
        modelInput?.classList.add('field-invalid');
        modelInput?.setAttribute('aria-invalid', 'true');
        valid = false;
      }
      if (!valid) {
        const firstInvalid = finderForm.querySelector('[aria-invalid="true"]') || finderForm.querySelector('input[name="brand"]');
        firstInvalid?.focus();
        return;
      }

      const lines = [
        'Hola TuToner.com, quiero consultar un producto.',
        `Marca: ${brand}`,
        `Modelo: ${model}`,
        `Necesito: ${need}.`
      ];
      if (delivery) lines.push('También quiero consultar la entrega a domicilio.');
      lines.push('¿Podéis confirmarme disponibilidad y opciones?');
      const url = `https://wa.me/34678355061?text=${encodeURIComponent(lines.join('\n'))}`;
      window.open(url, '_blank', 'noopener,noreferrer');
    });
  }

  // Accessible image gallery using a native dialog.
  const galleryDialog = doc.getElementById('gallery-dialog');
  const galleryImage = galleryDialog?.querySelector('[data-dialog-image]');
  const galleryClose = galleryDialog?.querySelector('[data-close-gallery]');
  let lastGalleryTrigger = null;

  doc.querySelectorAll('[data-full]').forEach((button) => {
    button.addEventListener('click', () => {
      if (!galleryDialog || !galleryImage) return;
      lastGalleryTrigger = button;
      galleryImage.src = button.dataset.full || '';
      galleryImage.alt = button.dataset.alt || '';
      if (typeof galleryDialog.showModal === 'function') galleryDialog.showModal();
      else galleryDialog.setAttribute('open', '');
    });
  });
  const closeGallery = () => {
    if (!galleryDialog) return;
    if (typeof galleryDialog.close === 'function') galleryDialog.close();
    else galleryDialog.removeAttribute('open');
  };
  galleryClose?.addEventListener('click', closeGallery);
  galleryDialog?.addEventListener('click', (event) => {
    if (event.target === galleryDialog) closeGallery();
  });
  galleryDialog?.addEventListener('close', () => {
    lastGalleryTrigger?.focus();
    lastGalleryTrigger = null;
  });

  // Accessibility preferences stored locally (no network request and no cookies).
  const a11yDialog = doc.getElementById('accessibility-panel');
  const a11yClose = a11yDialog?.querySelector('[data-close-accessibility]');
  const openA11yButtons = doc.querySelectorAll('.accessibility-trigger, [data-open-accessibility]');
  const resetA11y = a11yDialog?.querySelector('[data-reset-accessibility]');
  const settingInputs = a11yDialog?.querySelectorAll('[data-a11y-setting]') || [];
  let lastA11yTrigger = null;

  const settingMap = {
    'large-text': 'largeText',
    'high-contrast': 'highContrast',
    'reduce-motion': 'reduceMotion'
  };

  const getStoredSettings = () => {
    try {
      return JSON.parse(localStorage.getItem('tutonerA11y') || '{}');
    } catch {
      return {};
    }
  };
  const saveSettings = (settings) => {
    try { localStorage.setItem('tutonerA11y', JSON.stringify(settings)); } catch { /* Storage may be disabled. */ }
  };
  const applySettings = (settings) => {
    root.dataset.largeText = String(Boolean(settings.largeText));
    root.dataset.highContrast = String(Boolean(settings.highContrast));
    root.dataset.reduceMotion = String(Boolean(settings.reduceMotion));
    settingInputs.forEach((input) => {
      const key = settingMap[input.dataset.a11ySetting];
      input.checked = Boolean(settings[key]);
    });
    if (settings.reduceMotion) revealItems.forEach((item) => item.classList.add('is-visible'));
  };
  applySettings(getStoredSettings());

  const openA11y = (trigger) => {
    if (!a11yDialog) return;
    lastA11yTrigger = trigger || doc.activeElement;
    applySettings(getStoredSettings());
    if (typeof a11yDialog.showModal === 'function') a11yDialog.showModal();
    else a11yDialog.setAttribute('open', '');
  };
  const closeA11y = () => {
    if (!a11yDialog) return;
    if (typeof a11yDialog.close === 'function') a11yDialog.close();
    else a11yDialog.removeAttribute('open');
  };
  openA11yButtons.forEach((button) => button.addEventListener('click', () => openA11y(button)));
  a11yClose?.addEventListener('click', closeA11y);
  a11yDialog?.addEventListener('click', (event) => {
    if (event.target === a11yDialog) closeA11y();
  });
  a11yDialog?.addEventListener('close', () => {
    lastA11yTrigger?.focus?.();
    lastA11yTrigger = null;
  });
  settingInputs.forEach((input) => {
    input.addEventListener('change', () => {
      const settings = getStoredSettings();
      const key = settingMap[input.dataset.a11ySetting];
      settings[key] = input.checked;
      saveSettings(settings);
      applySettings(settings);
    });
  });
  resetA11y?.addEventListener('click', () => {
    try { localStorage.removeItem('tutonerA11y'); } catch { /* Storage may be disabled. */ }
    applySettings({});
  });

  // Ensure same-page anchors are not hidden behind the sticky header.
  doc.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', () => {
      const id = link.getAttribute('href');
      if (!id || id === '#') return;
      const target = doc.querySelector(id);
      if (target) target.style.scrollMarginTop = 'calc(var(--header-h) + 18px)';
    });
  });
})();
