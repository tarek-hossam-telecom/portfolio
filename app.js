/* =============================================================================
   app.js - the engine. You should not need to edit this file.
   It reads content.js and fills index.html with it, then runs the language
   switch and the case-study overlay.
   ========================================================================== */
(() => {
  const C = window.SITE_CONTENT;
  const root = document.documentElement;
  const pick = (value, language) => {
    if (!value) return '';
    return language === 'ar' ? (value.ar || value.en) : (value.en || value.ar);
  };
  const attr = (value) => String(value).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  /* ---------------------------------------------------------------- 1. copy */
  // Every element marked data-key gets its English and Arabic text from
  // content.js, so the language switch keeps working on it.
  function hydrateCopy() {
    document.querySelectorAll('[data-key]').forEach((element) => {
      const entry = C.copy[element.dataset.key];
      if (!entry) return;
      element.dataset.en = entry.en;
      element.dataset.ar = entry.ar;
    });
  }

  /* ------------------------------------------------------------ 2. pricing */
  function renderPricing() {
    const grid = document.getElementById('service-grid');
    const notes = document.getElementById('price-notes');
    if (!grid) return;
    grid.innerHTML = C.pricing.map((item, index) => {
      const classes = ['service-card'];
      if (item.featured) classes.push('service-featured');
      if (item.compact) classes.push('service-compact');
      const note = item.note
        ? `<p class="service-note" data-en="${attr(item.note.en)}" data-ar="${attr(item.note.ar)}">${item.note.en}</p>`
        : '';
      return `<article class="${classes.join(' ')}">
        <div class="service-top"><span class="service-index">${String(index + 1).padStart(2, '0')}</span><span class="service-symbol" aria-hidden="true">↗</span></div>
        <h3 data-en="${attr(item.title.en)}" data-ar="${attr(item.title.ar)}">${item.title.en}</h3>
        <p data-en="${attr(item.desc.en)}" data-ar="${attr(item.desc.ar)}">${item.desc.en}</p>
        ${note}
        <div class="service-bottom"><strong data-en="${attr(item.price.en)}" data-ar="${attr(item.price.ar)}">${item.price.en}</strong><span data-en="${attr(item.time.en)}" data-ar="${attr(item.time.ar)}">${item.time.en}</span></div>
      </article>`;
    }).join('');
    if (notes) {
      notes.innerHTML = C.priceNotes.map((note) =>
        `<p class="price-note" data-en="${attr(note.en)}" data-ar="${attr(note.ar)}">${note.en}</p>`
      ).join('');
    }
  }

  /* ----------------------------------------------------------- 3. projects */
  const SAMPLE_MOCK = `<span class="sample-preview" aria-hidden="true"><span class="sample-browser"><i></i><i></i><i></i><b>FRESH</b><small data-en="Local shop" data-ar="محل محلي">Local shop</small><span class="sample-tiles"><i></i><i></i><i></i></span><em data-en="Order here" data-ar="اطلب من هنا">Order here</em></span></span>`;

  function projectCard(project, index, inert) {
    const href = project.link || '#work';
    const external = !href.startsWith('#');
    const media = project.mock
      ? SAMPLE_MOCK
      : `<span class="work-image"><img src="${attr(project.image)}" alt="${attr(project.alt || project.title.en)}"${inert ? '' : ' loading="lazy"'}></span>`;
    const linkAttrs = external
      ? ' target="_blank" rel="noreferrer"'
      : '';
    const inertAttrs = inert ? ' tabindex="-1"' : '';
    const titleAttrs = inert ? '' : ` data-en="${attr(project.title.en)}" data-ar="${attr(project.title.ar)}"`;
    const subAttrs = inert ? '' : ` data-en="${attr(project.sub.en)}" data-ar="${attr(project.sub.ar)}"`;
    const ctaAttrs = inert ? '' : ` data-en="${attr(project.cta.en)}" data-ar="${attr(project.cta.ar)}"`;
    return `<a class="work-card" href="${attr(href)}"${linkAttrs}${inertAttrs}>
        ${media}
        <span class="work-card-copy"><b${titleAttrs}>${project.title.en}</b><span${subAttrs}>${project.sub.en}</span><i${ctaAttrs}>${project.cta.en}</i></span>
      </a>`;
  }

  function renderProjects() {
    const track = document.getElementById('work-track');
    if (!track) return;
    const group = C.projects.map((project, index) => projectCard(project, index, false)).join('');
    const clone = C.projects.map((project, index) => projectCard(project, index, true)).join('');
    track.innerHTML =
      `<div class="work-group">${group}</div><div class="work-group" aria-hidden="true" inert>${clone}</div>`;
  }

  /* ------------------------------------------------------------ 4. contact */
  function renderContact() {
    const grid = document.getElementById('contact-grid');
    const qrGrid = document.getElementById('payment-qr-grid');
    if (grid) {
      grid.innerHTML = C.contact.cards.map((card) => {
        const target = card.external ? ' target="_blank" rel="noreferrer"' : '';
        return `<a class="contact-card" href="${attr(card.href)}"${target}><span class="contact-label">${attr(card.label)}</span><strong data-en="${attr(card.value.en)}" data-ar="${attr(card.value.ar)}">${card.value.en}</strong><span class="contact-arrow" aria-hidden="true">↗</span></a>`;
      }).join('');
    }
    if (qrGrid) {
      qrGrid.innerHTML = C.contact.qr.map((item) => `<article class="payment-qr-card">
            <img class="qr-img" src="${attr(item.image)}" alt="${attr(item.alt)}" width="170" height="170" loading="lazy">
            <div class="payment-qr-copy">
              <p class="payment-qr-caption" data-en="${attr(item.caption.en)}" data-ar="${attr(item.caption.ar)}">${item.caption.en}</p>
              <p class="payment-qr-id">${attr(item.id)}</p>
              <p class="payment-qr-hint" data-en="${attr(item.hint.en)}" data-ar="${attr(item.hint.ar)}">${item.hint.en}</p>
            </div>
          </article>`).join('');
    }
  }

  /* -------------------------------------------------------------- 5. links */
  function applyLinks() {
    const zlevel = document.querySelector('.zlevel-case .text-link');
    if (zlevel && C.links.zlevelLive) zlevel.href = C.links.zlevelLive;
    const dental = document.querySelector('.dental-case .text-link');
    if (dental && C.links.dentalDemo) dental.href = C.links.dentalDemo;
  }

  /* --------------------------------------------------------- 6. language + */
  /* --------------------------------------------------------- case overlay  */
  const switcher = document.querySelector('.language-switch');
  const title = document.querySelector('title');
  const description = document.querySelector('meta[name="description"]');
  const overlay = document.querySelector('#case-overlay');
  const dialog = overlay.querySelector('.case-dialog');
  const closeButton = overlay.querySelector('.case-close');
  const caseCards = [...overlay.querySelectorAll('[data-case]')];
  const caseBySlug = new Map(caseCards.map((card) => [card.dataset.case, card]));
  let activeSlug = null;
  let lastTrigger = null;

  function setLanguage(language) {
    const arabic = language === 'ar';
    root.lang = arabic ? 'ar' : 'en';
    root.dir = arabic ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-en][data-ar]').forEach((element) => {
      element.textContent = element.dataset[language];
    });
    document.querySelectorAll('[data-en-alt][data-ar-alt]').forEach((element) => {
      element.alt = arabic ? element.dataset.arAlt : element.dataset.enAlt;
    });
    document.querySelectorAll('[data-en-label][data-ar-label]').forEach((element) => {
      element.setAttribute('aria-label', arabic ? element.dataset.arLabel : element.dataset.enLabel);
    });
    title.textContent = arabic ? title.dataset.arTitle : title.dataset.enTitle;
    description.content = arabic ? description.dataset.arContent : description.dataset.enContent;
    document.querySelectorAll('.lang-option').forEach((option) => {
      option.classList.toggle('is-active', option.dataset.lang === language);
    });
    switcher.setAttribute('aria-pressed', String(arabic));
    switcher.setAttribute('aria-label', arabic ? 'Switch to English' : 'Switch to Arabic');
    if (activeSlug) {
      const activeCase = caseBySlug.get(activeSlug);
      dialog.setAttribute('aria-label', activeCase.querySelector('h3').textContent.trim());
    }
  }

  function routeFromHash() {
    const slug = decodeURIComponent(window.location.hash.slice(1));
    return caseBySlug.has(slug) ? slug : null;
  }

  function showCase(slug, focusClose = true) {
    const activeCase = caseBySlug.get(slug);
    if (!activeCase) return;
    activeSlug = slug;
    caseCards.forEach((card) => { card.hidden = card !== activeCase; });
    overlay.hidden = false;
    document.body.classList.add('case-overlay-open');
    dialog.setAttribute('aria-label', activeCase.querySelector('h3').textContent.trim());
    dialog.scrollTop = 0;
    if (focusClose) closeButton.focus({ preventScroll: true });
  }

  function hideCase() {
    if (overlay.hidden) return;
    overlay.hidden = true;
    document.body.classList.remove('case-overlay-open');
    caseCards.forEach((card) => { card.hidden = false; });
    activeSlug = null;
    const trigger = lastTrigger;
    lastTrigger = null;
    if (trigger && trigger.isConnected) trigger.focus({ preventScroll: true });
  }

  function syncCaseWithHash() {
    const slug = routeFromHash();
    if (slug) {
      if (slug !== activeSlug || overlay.hidden) showCase(slug, true);
    } else {
      hideCase();
    }
  }

  function openCase(slug, trigger) {
    if (!caseBySlug.has(slug)) return;
    lastTrigger = trigger;
    if (window.location.hash !== `#${slug}`) {
      const state = history.state && typeof history.state === 'object' ? history.state : {};
      history.pushState({ ...state, caseOverlay: true, caseSlug: slug }, '', `#${slug}`);
    }
    showCase(slug);
  }

  function closeCase() {
    if (routeFromHash() && history.state?.caseOverlay) {
      history.back();
      return;
    }
    history.replaceState(history.state, '', `${window.location.pathname}${window.location.search}`);
    syncCaseWithHash();
  }

  /* --------------------------------------------------------------- 7. boot */
  hydrateCopy();
  renderPricing();
  renderProjects();
  renderContact();
  applyLinks();
  setLanguage('en');

  switcher.addEventListener('click', () => setLanguage(root.lang === 'en' ? 'ar' : 'en'));

  document.querySelector('#work').addEventListener('click', (event) => {
    const card = event.target.closest('.work-card[href^="#"]');
    if (!card || card.closest('[inert]')) return;
    if (!caseBySlug.has(card.getAttribute('href').slice(1))) return;
    event.preventDefault();
    openCase(card.getAttribute('href').slice(1), card);
  });

  overlay.addEventListener('click', (event) => {
    if (event.target.closest('[data-case-close]')) closeCase();
  });

  document.addEventListener('keydown', (event) => {
    if (overlay.hidden) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      closeCase();
      return;
    }
    if (event.key !== 'Tab') return;
    const focusable = [...dialog.querySelectorAll('a[href], button:not([disabled])')]
      .filter((element) => !element.closest('[hidden]'));
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  window.addEventListener('popstate', syncCaseWithHash);
  window.addEventListener('hashchange', syncCaseWithHash);
  syncCaseWithHash();
})();
