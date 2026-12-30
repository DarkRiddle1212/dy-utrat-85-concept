/* =========================================================
   DY UTRAT 85 Salon & Spa — booking concept mockup
   Vanilla JS · no dependencies · no data storage
   ========================================================= */
(function () {
  'use strict';

  var WA_NUMBER = '2348023030304';
  var WA_BASE = 'https://wa.me/' + WA_NUMBER;
  var reduceMotion = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };

  var form = document.getElementById('booking-form');
  var nameEl = document.getElementById('name');
  var dateEl = document.getElementById('date');
  var timeEl = document.getElementById('time');
  var noteEl = document.getElementById('note');
  var previewEl = document.getElementById('message-preview');
  var previewStatus = document.getElementById('preview-status');
  var noteCount = document.getElementById('note-count');
  var formError = document.getElementById('form-error');
  var resultEl = document.getElementById('wa-result');
  var resultText = document.getElementById('wa-result-text');
  var fallbackEl = document.getElementById('wa-fallback');
  var heroSlipService = document.getElementById('hero-slip-service');
  var serviceFieldset = form ? form.querySelector('.field-services') : null;
  var serviceRadios = form ? Array.prototype.slice.call(form.querySelectorAll('input[name="service"]')) : [];

  /* ------------------------------ Language: English + Hausa draft */

  var SERVICE_KEYS = {
    'Henna': 'svc.henna',
    'Facial': 'svc.facial',
    'Hydra Facial': 'svc.hydra',
    'Spa': 'svc.spa',
    'Hair': 'svc.hair',
    'Pedicure': 'svc.pedicure'
  };

  /* Draft Hausa labels only — for the business to review and approve.
     Anything not listed here deliberately stays in English. */
  var HA_DRAFT = {
    'nav.services': 'Sabis',
    'nav.process': 'Yadda ake ajiya',
    'nav.bridal': 'Aure da lalle',
    'nav.visit': 'Ziyara',
    'nav.book': 'Ajiye lokaci',
    'price.phrase': 'Ana tabbatar da farashi yayin ajiya',
    'price.short': 'Farashi a lokacin ajiya',
    'svc.henna': 'Lalle',
    'svc.facial': 'Facial',
    'svc.hydra': 'Hydra Facial',
    'svc.spa': 'Spa',
    'svc.hair': 'Gashi',
    'svc.pedicure': 'Pedicure',
    'direct.chat': 'Bude WhatsApp',
    'call.line1': 'Kira 0802 303 0304',
    'call.line2': 'Ko kira 0806 125 6325',
    'bar.book': 'Ajiye lokaci',
    'bar.call': 'Kira',
    'form.name': 'Sunan ku',
    'form.choose': 'Zaɓi sabis',
    'form.date': 'Ranar da kuka fi so',
    'form.time': 'Lokacin da kuka fi so',
    'form.note': 'Wani bayani?',
    'form.optional': '(na zaɓi)',
    'form.preview': 'Duba saƙon',
    'form.submit': 'Aika buƙatar ajiya a WhatsApp',
    'result.title': 'WhatsApp yana buɗewa.',
    'result.open': 'Buɗe buƙutar ajiya'
  };

  var currentLang = 'en';
  var i18nNodes = Array.prototype.slice.call(document.querySelectorAll('[data-i18n]'));
  var originalText = {};
  i18nNodes.forEach(function (el) {
    var key = el.getAttribute('data-i18n');
    if (key && !(key in originalText)) { originalText[key] = el.textContent; }
  });

  function applyLang(lang) {
    currentLang = lang === 'ha' ? 'ha' : 'en';
    i18nNodes.forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (!key) { return; }
      if (currentLang === 'ha' && key in HA_DRAFT) {
        el.textContent = HA_DRAFT[key];
        el.setAttribute('lang', 'ha');
      } else {
        el.textContent = originalText[key];
        el.removeAttribute('lang');
      }
    });
    var haNotice = document.getElementById('ha-notice');
    if (haNotice) { haNotice.hidden = currentLang !== 'ha'; }
    Array.prototype.slice.call(document.querySelectorAll('.lang-btn')).forEach(function (btn) {
      var on = btn.getAttribute('data-lang') === currentLang;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    updateHeroSlip();
    updatePreviewStatus();
  }

  function displayService(service) {
    var key = SERVICE_KEYS[service];
    if (currentLang === 'ha' && key && key in HA_DRAFT) { return HA_DRAFT[key]; }
    return service;
  }

  var langBtns = Array.prototype.slice.call(document.querySelectorAll('.lang-btn'));
  langBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var lang = btn.getAttribute('data-lang');
      if (lang && lang !== currentLang) { applyLang(lang); }
    });
  });

  /* ------------------------------ Helpers */

  function pad2(n) { return (n < 10 ? '0' : '') + n; }

  function todayISO() {
    var d = new Date();
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
  }

  function parseISODate(value) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value || '');
    if (!m) { return null; }
    var y = Number(m[1]), mo = Number(m[2]), d = Number(m[3]);
    var dt = new Date(y, mo - 1, d);
    if (dt.getFullYear() !== y || dt.getMonth() !== mo - 1 || dt.getDate() !== d) { return null; }
    return dt;
  }

  function formatDate(value) {
    var dt = parseISODate(value);
    if (!dt) { return ''; }
    try {
      return new Intl.DateTimeFormat('en-GB', {
        weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
      }).format(dt);
    } catch (err) {
      return pad2(dt.getDate()) + '/' + pad2(dt.getMonth() + 1) + '/' + dt.getFullYear();
    }
  }

  function formatTime(value) {
    var m = /^(\d{2}):(\d{2})/.exec(value || '');
    if (!m) { return ''; }
    var h = Number(m[1]), min = Number(m[2]);
    if (h > 23 || min > 59) { return ''; }
    var suffix = h >= 12 ? 'PM' : 'AM';
    var h12 = h % 12 || 12;
    return h12 + ':' + pad2(min) + ' ' + suffix;
  }

  /* encodeURIComponent plus strict escaping of ! ' ( ) * so the
     WhatsApp URL survives every client, share sheet and redirect. */
  function waEncode(text) {
    return encodeURIComponent(text).replace(/[!'()*]/g, function (ch) {
      return '%' + ch.charCodeAt(0).toString(16).toUpperCase();
    });
  }

  function scrollBehavior() { return reduceMotion.matches ? 'auto' : 'smooth'; }

  /* ------------------------------ Form state */

  if (dateEl) { dateEl.min = todayISO(); }

  function getState() {
    var name = nameEl ? nameEl.value.replace(/^\s+|\s+$/g, '') : '';
    var service = '';
    for (var i = 0; i < serviceRadios.length; i += 1) {
      if (serviceRadios[i].checked) { service = serviceRadios[i].value; break; }
    }
    var dateRaw = dateEl ? dateEl.value : '';
    var timeRaw = timeEl ? timeEl.value : '';
    var note = noteEl ? noteEl.value.replace(/^\s+|\s+$/g, '') : '';
    return {
      name: name,
      service: service,
      dateRaw: dateRaw,
      dateText: formatDate(dateRaw),
      timeRaw: timeRaw,
      timeText: formatTime(timeRaw),
      note: note
    };
  }

  function buildMessage(state) {
    var lines = [
      "Hello DY UTRAT 85 Salon & Spa, I'd like to request a booking.",
      '',
      'Name: ' + state.name,
      'Treatment: ' + state.service,
      'Preferred date: ' + state.dateText,
      'Preferred time: ' + state.timeText
    ];
    if (state.note) { lines.push('Note: ' + state.note); }
    lines.push('', 'Please confirm availability and the final price.');
    return lines.join('\n');
  }

  /* ------------------------------ Validation */

  function validate(state) {
    var errors = {};
    if (!state.name) {
      errors.name = 'Please enter your name.';
    } else if (state.name.length < 2) {
      errors.name = 'Please enter at least 2 characters.';
    }
    if (!state.service) {
      errors.service = 'Please choose a treatment.';
    }
    if (!state.dateRaw) {
      errors.date = 'Please choose a preferred date.';
    } else if (!parseISODate(state.dateRaw)) {
      errors.date = 'Please enter a valid date.';
    } else if (state.dateRaw < todayISO()) {
      errors.date = 'Please choose today or a later date.';
    }
    if (!state.timeRaw) {
      errors.time = 'Please choose a preferred time.';
    } else if (!state.timeText) {
      errors.time = 'Please enter a valid time.';
    }
    return errors;
  }

  function hasErrors(errors) {
    return Boolean(errors.name || errors.service || errors.date || errors.time);
  }

  function fieldWrap(el) { return el ? el.closest('.field') : null; }

  function setError(kind, message) {
    var errorEl = document.getElementById(kind + '-error');
    var wrap = null;
    if (kind === 'service') {
      wrap = serviceFieldset;
      if (serviceFieldset) {
        if (message) { serviceFieldset.setAttribute('aria-invalid', 'true'); }
        else { serviceFieldset.removeAttribute('aria-invalid'); }
      }
    } else {
      var input = kind === 'name' ? nameEl : kind === 'date' ? dateEl : timeEl;
      wrap = fieldWrap(input);
      if (input) {
        if (message) { input.setAttribute('aria-invalid', 'true'); }
        else { input.removeAttribute('aria-invalid'); }
      }
    }
    if (wrap) { wrap.classList.toggle('is-invalid', Boolean(message)); }
    if (errorEl) {
      errorEl.textContent = message || '';
      errorEl.hidden = !message;
    }
  }

  function showErrors(errors) {
    setError('name', errors.name || '');
    setError('service', errors.service || '');
    setError('date', errors.date || '');
    setError('time', errors.time || '');
  }

  function clearFieldError(kind) {
    var errorEl = document.getElementById(kind + '-error');
    if (errorEl && !errorEl.hidden) { setError(kind, ''); }
  }

  function clearAllErrors() {
    showErrors({});
    hideFormError();
  }

  function showFormError(message) {
    if (!formError) { return; }
    formError.textContent = message;
    formError.hidden = false;
  }

  function hideFormError() {
    if (!formError) { return; }
    formError.hidden = true;
    formError.textContent = '';
  }

  /* ------------------------------ Preview */

  function updateHeroSlip() {
    if (!heroSlipService) { return; }
    var state = getState();
    var service = state.service || 'Henna';
    heroSlipService.textContent = displayService(service);
  }

  function updatePreviewStatus() {
    if (!previewStatus) { return; }
    var state = getState();
    var ready = !hasErrors(validate(state));
    previewStatus.textContent = ready ? 'Ready' : 'Draft';
    previewStatus.classList.toggle('is-ready', ready);
  }

  function renderPreview() {
    if (!previewEl) { return; }
    var state = getState();
    var nodes = [];
    function addText(text) { nodes.push(document.createTextNode(text)); }
    function addValue(value, placeholder) {
      if (value) {
        nodes.push(document.createTextNode(value));
      } else {
        var span = document.createElement('span');
        span.className = 'ph';
        span.textContent = placeholder;
        nodes.push(span);
      }
    }
    addText("Hello DY UTRAT 85 Salon & Spa, I'd like to request a booking.\n\n");
    addText('Name: '); addValue(state.name, 'your name'); addText('\n');
    addText('Treatment: '); addValue(state.service, 'choose a treatment'); addText('\n');
    addText('Preferred date: '); addValue(state.dateText, 'choose a date'); addText('\n');
    addText('Preferred time: '); addValue(state.timeText, 'choose a time'); addText('\n');
    addText('Note: '); addValue(state.note, 'optional — left out if blank'); addText('\n\n');
    addText('Please confirm availability and the final price.');

    previewEl.textContent = '';
    var frag = document.createDocumentFragment();
    nodes.forEach(function (node) { frag.appendChild(node); });
    previewEl.appendChild(frag);
  }

  function updateCharCount() {
    if (!noteCount || !noteEl) { return; }
    var len = noteEl.value.length;
    noteCount.textContent = len + ' / 400';
    noteCount.classList.toggle('is-near', len >= 360);
  }

  function syncLive() {
    renderPreview();
    updateCharCount();
    updateHeroSlip();
    updatePreviewStatus();
  }

  function hideResult() {
    if (resultEl) { resultEl.hidden = true; }
  }

  /* ------------------------------ Form events */

  if (form) {
    form.addEventListener('input', function (event) {
      var target = event.target;
      if (target === nameEl) { clearFieldError('name'); }
      if (target === dateEl) { clearFieldError('date'); }
      if (target === timeEl) { clearFieldError('time'); }
      hideFormError();
      hideResult();
      syncLive();
    });

    form.addEventListener('change', function (event) {
      var target = event.target;
      if (target === dateEl) { clearFieldError('date'); }
      if (target === timeEl) { clearFieldError('time'); }
      if (target && target.name === 'service') { clearFieldError('service'); }
      hideFormError();
      hideResult();
      syncLive();
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var state = getState();
      var errors = validate(state);
      showErrors(errors);

      if (hasErrors(errors)) {
        showFormError('Please check the highlighted fields above, then try again.');
        var firstFocus = nameEl;
        if (errors.name) { firstFocus = nameEl; }
        else if (errors.service) { firstFocus = serviceRadios[0] || null; }
        else if (errors.date) { firstFocus = dateEl; }
        else if (errors.time) { firstFocus = timeEl; }
        if (firstFocus && typeof firstFocus.focus === 'function') {
          try { firstFocus.focus({ preventScroll: false }); } catch (err) { firstFocus.focus(); }
        }
        hideResult();
        return;
      }

      hideFormError();
      var message = buildMessage(state);
      var url = WA_BASE + '?text=' + waEncode(message);
      var opened = null;
      try { opened = window.open(url, '_blank'); } catch (err) { opened = null; }
      if (opened) {
        try { opened.opener = null; } catch (err) { /* ignore */ }
      }

      if (fallbackEl) { fallbackEl.setAttribute('href', url); }
      if (resultText) {
        resultText.innerHTML = '';
        resultText.appendChild(document.createTextNode('If WhatsApp or a new tab did not open, use the button below. Press '));
        var strong = document.createElement('strong');
        strong.textContent = 'send';
        resultText.appendChild(strong);
        resultText.appendChild(document.createTextNode(' in WhatsApp to deliver your request.'));
      }
      if (resultEl) {
        resultEl.hidden = false;
        try { resultEl.scrollIntoView({ behavior: scrollBehavior(), block: 'nearest' }); } catch (err) { /* older browsers */ }
        try { resultEl.focus({ preventScroll: true }); } catch (err) {
          if (resultEl.focus) { resultEl.focus(); }
        }
      }
    });
  }

  /* ------------------------------ Preselect a treatment */

  function focusAfterScroll(el) {
    if (!el) { return; }
    try { el.focus({ preventScroll: true }); } catch (err) { if (el.focus) { el.focus(); } }
  }

  Array.prototype.slice.call(document.querySelectorAll('[data-choose-service]')).forEach(function (btn) {
    btn.addEventListener('click', function () {
      var value = btn.getAttribute('data-choose-service');
      var radio = null;
      for (var i = 0; i < serviceRadios.length; i += 1) {
        if (serviceRadios[i].value === value) { radio = serviceRadios[i]; break; }
      }
      if (radio) { radio.checked = true; }
      clearFieldError('service');
      hideFormError();
      hideResult();
      syncLive();

      var booking = document.getElementById('booking');
      if (booking) {
        if (booking.scrollIntoView) {
          booking.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
        } else {
          window.location.hash = '#booking';
        }
      }
      var focusTarget = btn.getAttribute('data-focus') === 'note' ? noteEl : document.getElementById('booking-title');
      window.setTimeout(function () { focusAfterScroll(focusTarget); }, reduceMotion.matches ? 0 : 60);
    });
  });

  /* ------------------------------ Treatment menu (exclusive open) */

  var serviceRows = Array.prototype.slice.call(document.querySelectorAll('.svc'));
  serviceRows.forEach(function (row) {
    row.addEventListener('toggle', function () {
      if (!row.open) { return; }
      serviceRows.forEach(function (other) {
        if (other !== row && other.open) { other.open = false; }
      });
    });
  });

  /* ------------------------------ Split headings */

  function splitHeading(heading) {
    var frag = document.createDocumentFragment();
    var wordIndex = 0;

    function addWord(text, isEm) {
      if (!text) { return; }
      var word = document.createElement('span');
      word.className = isEm ? 'sw sw-em' : 'sw';
      var inner = document.createElement('span');
      inner.className = 'sw-in';
      inner.style.setProperty('--wi', wordIndex);
      wordIndex += 1;
      if (isEm) {
        var em = document.createElement('em');
        em.textContent = text;
        inner.appendChild(em);
      } else {
        inner.textContent = text;
      }
      word.appendChild(inner);
      frag.appendChild(word);
    }

    function addTextChunk(text, isEm) {
      var parts = String(text).split(/(\s+)/);
      parts.forEach(function (part) {
        if (!part) { return; }
        if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); }
        else { addWord(part, isEm); }
      });
    }

    Array.prototype.slice.call(heading.childNodes).forEach(function (node) {
      if (node.nodeType === 3) {
        addTextChunk(node.textContent, false);
      } else if (node.nodeType === 1 && node.tagName === 'EM') {
        addTextChunk(node.textContent, true);
      } else if (node.nodeType === 1) {
        addTextChunk(node.textContent, false);
      }
    });

    heading.textContent = '';
    heading.appendChild(frag);
    heading.classList.add('is-split');
  }

  var splitEls = Array.prototype.slice.call(document.querySelectorAll('[data-split]'));
  splitEls.forEach(function (heading) {
    try { splitHeading(heading); } catch (err) { /* keep heading as plain text */ }
  });

  /* ------------------------------ Stagger indices */

  var staggerEls = Array.prototype.slice.call(document.querySelectorAll('[data-reveal="stagger"]'));
  staggerEls.forEach(function (group) {
    Array.prototype.slice.call(group.children).forEach(function (child, index) {
      child.style.setProperty('--si', index);
    });
  });

  /* ------------------------------ Scroll reveal */

  var revealEls = Array.prototype.slice.call(document.querySelectorAll('[data-reveal]'));
  function revealAll() {
    revealEls.forEach(function (el) { el.classList.add('is-in'); });
    splitEls.forEach(function (el) { el.classList.add('is-in'); });
  }
  if (!('IntersectionObserver' in window) || reduceMotion.matches) {
    revealAll();
  } else {
    var revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14, rootMargin: '0px 0px -6% 0px' });
    revealEls.forEach(function (el) { revealObserver.observe(el); });

    var splitObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2, rootMargin: '0px 0px -8% 0px' });
    splitEls.forEach(function (el) { splitObserver.observe(el); });

    /* Safety net for very fast scrolling (or reduced frame rates): once
       scrolling settles, anything already above the fold is revealed. */
    var revealSettleTimer = null;
    function revealSettled() {
      var vh = window.innerHeight || document.documentElement.clientHeight;
      Array.prototype.slice.call(document.querySelectorAll('[data-reveal]:not(.is-in), h2[data-split]:not(.is-in)')).forEach(function (el) {
        if (el.getBoundingClientRect().top < vh) { el.classList.add('is-in'); }
      });
    }
    window.addEventListener('scroll', function () {
      if (revealSettleTimer) { window.clearTimeout(revealSettleTimer); }
      revealSettleTimer = window.setTimeout(revealSettled, 140);
    }, { passive: true });
    window.addEventListener('resize', function () {
      if (revealSettleTimer) { window.clearTimeout(revealSettleTimer); }
      revealSettleTimer = window.setTimeout(revealSettled, 140);
    });
  }

  /* ------------------------------ Mobile action bar */

  var mobileBar = document.getElementById('mobile-bar');
  var bookingSection = document.getElementById('booking');
  if (mobileBar && bookingSection && 'IntersectionObserver' in window) {
    var barObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        mobileBar.classList.toggle('is-hidden', entry.isIntersecting);
      });
    }, { threshold: 0.07 });
    barObserver.observe(bookingSection);
  }

  /* ------------------------------ Active nav link */

  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.primary-nav a[data-nav]'));
  var navSections = navLinks.map(function (a) { return document.getElementById(a.getAttribute('data-nav')); }).filter(Boolean);
  var navTicking = false;

  function updateNav() {
    navTicking = false;
    var marker = 150;
    var currentId = '';
    navSections.forEach(function (section) {
      var rect = section.getBoundingClientRect();
      if (rect.top <= marker && rect.bottom > marker) { currentId = section.id; }
    });
    navLinks.forEach(function (link) {
      var on = link.getAttribute('data-nav') === currentId;
      link.classList.toggle('is-active', on);
      if (on) { link.setAttribute('aria-current', 'location'); }
      else { link.removeAttribute('aria-current'); }
    });
  }
  function requestNavUpdate() {
    if (navTicking) { return; }
    navTicking = true;
    if (window.requestAnimationFrame) { window.requestAnimationFrame(updateNav); }
    else { updateNav(); }
  }
  window.addEventListener('scroll', requestNavUpdate, { passive: true });
  window.addEventListener('resize', requestNavUpdate);
  updateNav();

  /* ------------------------------ Motion accents */

  var progressBar = document.getElementById('scroll-progress-bar');
  var headerEl = document.querySelector('.site-header');
  var heroStage = document.querySelector('.hero-stage');
  var bridalFrame = document.querySelector('.bridal-frame');
  var scrollFxTicking = false;

  function applyParallax(el, factor) {
    if (!el) { return; }
    var host = el.parentElement || el;
    var rect = host.getBoundingClientRect();
    var center = rect.top + rect.height / 2;
    var offset = (window.innerHeight / 2 - center) * factor;
    offset = Math.max(-28, Math.min(28, offset));
    el.style.setProperty('--par', offset.toFixed(2) + 'px');
  }

  function updateScrollFx() {
    scrollFxTicking = false;
    var docEl = document.documentElement;
    var scrollTop = window.pageYOffset || docEl.scrollTop || 0;
    var max = docEl.scrollHeight - window.innerHeight;
    var progress = max > 0 ? Math.min(1, Math.max(0, scrollTop / max)) : 0;
    if (progressBar) { progressBar.style.setProperty('--progress', progress.toFixed(4)); }
    if (headerEl) { headerEl.classList.toggle('is-scrolled', scrollTop > 24); }

    if (!reduceMotion.matches && window.innerWidth >= 720) {
      applyParallax(heroStage, 0.05);
      if (window.innerWidth >= 960) { applyParallax(bridalFrame, 0.045); }
      else if (bridalFrame) { bridalFrame.style.removeProperty('--par'); }
    } else {
      if (heroStage) { heroStage.style.removeProperty('--par'); }
      if (bridalFrame) { bridalFrame.style.removeProperty('--par'); }
    }
  }

  function requestScrollFx() {
    if (scrollFxTicking) { return; }
    scrollFxTicking = true;
    if (window.requestAnimationFrame) { window.requestAnimationFrame(updateScrollFx); }
    else { updateScrollFx(); }
  }

  window.addEventListener('scroll', requestScrollFx, { passive: true });
  window.addEventListener('resize', requestScrollFx);
  updateScrollFx();

  /* Pointer-tracked warm glow behind the hero copy and portrait */
  var heroEl = document.getElementById('home');
  var heroCursor = document.getElementById('hero-cursor');
  var finePointer = window.matchMedia ? window.matchMedia('(hover: hover) and (pointer: fine)') : { matches: false };
  if (heroEl && heroCursor && !reduceMotion.matches && finePointer.matches) {
    var cursorRaf = false;
    var lastX = 68;
    var lastY = 42;
    heroEl.addEventListener('pointermove', function (event) {
      var rect = heroEl.getBoundingClientRect();
      if (!rect.width || !rect.height) { return; }
      lastX = ((event.clientX - rect.left) / rect.width) * 100;
      lastY = ((event.clientY - rect.top) / rect.height) * 100;
      heroEl.classList.add('is-lit');
      if (cursorRaf) { return; }
      cursorRaf = true;
      window.requestAnimationFrame(function () {
        cursorRaf = false;
        heroCursor.style.setProperty('--mx', lastX.toFixed(2) + '%');
        heroCursor.style.setProperty('--my', lastY.toFixed(2) + '%');
      });
    });
    heroEl.addEventListener('pointerleave', function () {
      heroEl.classList.remove('is-lit');
    });
  }

  /* ------------------------------ Init */

  if (resultEl) { resultEl.setAttribute('tabindex', '-1'); }
  syncLive();
})();
