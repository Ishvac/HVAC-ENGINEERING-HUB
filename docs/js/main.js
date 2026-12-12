/* AIRIS site: language switch, WhatsApp links, cooling-load calculator, request form, card tilt, small UI. */
(function () {
  'use strict';

  var cfg = window.AIRIS_CONFIG || {};
  var T = window.AIRIS_I18N;
  var root = document.documentElement;
  var lang = 'ar';
  try {
    var saved = localStorage.getItem('airis-lang');
    if (saved === 'en' || saved === 'ar') { lang = saved; }
  } catch (e) { /* storage unavailable: keep default */ }

  var $ = function (id) { return document.getElementById(id); };
  var form = $('quoteForm');
  var statusBox = $('formStatus');
  var langBtn = $('langBtn');
  var fields = { name: $('f-name'), phone: $('f-phone'), service: $('f-service'), location: $('f-location') };
  var FIELD_KEYS = ['name', 'phone', 'service', 'location'];

  /* ---------- Helpers ---------- */
  function waNumber(raw) {
    var d = String(raw || '').replace(/\D/g, '');
    if (!d) { return ''; }
    if (d.indexOf('00') === 0) { d = d.slice(2); }
    else if (d.charAt(0) === '0') { d = '20' + d.slice(1); }
    return d;
  }
  function normalizeDigits(s) {
    return String(s || '')
      .replace(/[٠-٩]/g, function (c) { return String(c.charCodeAt(0) - 0x0660); })
      .replace(/[۰-۹]/g, function (c) { return String(c.charCodeAt(0) - 0x06F0); })
      .replace(/٫/g, '.')
      .replace(/،/g, '.');
  }
  function waLink(text) {
    var num = waNumber(cfg.whatsapp);
    if (!num) { return ''; }
    return 'https://wa.me/' + num + (text ? '?text=' + encodeURIComponent(text) : '');
  }
  function fmt(n, digits) {
    return Number(n).toLocaleString('en-US', { minimumFractionDigits: digits || 0, maximumFractionDigits: digits || 0 });
  }
  function setHref(a, url) {
    if (url) { a.href = url; a.target = '_blank'; a.rel = 'noopener'; }
    else { a.href = a.dataset.fallback || '#contact'; a.removeAttribute('target'); }
  }

  /* ---------- Cooling-load estimate (rule of thumb by floor area) ---------- */
  var RATE = { res: 600, office: 550, clinic: 650, shop: 700, cafe: 900 };         // BTU/h per m2 at 3 m ceiling, medium sun
  var PERSON_AREA = { res: 25, office: 10, clinic: 8, shop: 4, cafe: 2.5 };       // m2 per person already allowed for in the rate
  var SUN = { low: 0.9, mid: 1, high: 1.2 };
  var SIZES = [9000, 12000, 18000, 24000, 30000, 36000, 48000, 60000];            // standard unit sizes, BTU/h
  var EXTRA_PERSON = 600;                                                          // BTU/h per person above the allowance

  function estimate(a) {
    var hf = Math.min(1.5, Math.max(0.9, a.height / 3));
    var base = a.area * RATE[a.use] * hf * SUN[a.sun];
    var allowed = a.area / PERSON_AREA[a.use];
    var extra = a.people > 0 ? Math.max(0, a.people - allowed) * EXTRA_PERSON : 0;
    var btu = Math.round((base + extra) / 500) * 500;
    var pick = null;
    for (var i = 0; i < SIZES.length; i++) { if (SIZES[i] >= btu) { pick = SIZES[i]; break; } }
    return { btu: btu, tr: btu / 12000, kw: btu * 0.000293071, pick: pick };
  }
  window.__airisCalc = estimate; // exposed for testing

  var calcEls = {
    area: $('c-area'), range: $('c-area-r'), height: $('c-height'), people: $('c-people'),
    btu: $('rBtu'), tr: $('rTr'), kw: $('rKw'), size: $('rSize'), sizes: $('sizes'), err: $('err-area')
  };
  var lastCalc = null;

  function readCalc() {
    var area = parseFloat(normalizeDigits(calcEls.area.value));
    var peopleRaw = parseFloat(normalizeDigits(calcEls.people.value));
    return {
      area: area,
      use: document.querySelector('input[name="use"]:checked').value,
      height: parseFloat(calcEls.height.value),
      sun: document.querySelector('input[name="sun"]:checked').value,
      people: isNaN(peopleRaw) ? 0 : peopleRaw
    };
  }

  function renderSizes(res) {
    calcEls.sizes.textContent = '';
    SIZES.forEach(function (s) {
      var li = document.createElement('li');
      li.textContent = fmt(s / 1000) + 'k';
      if (res && res.pick === s) { li.className = 'is-pick'; }
      else if (res && s < res.btu) { li.className = 'is-under'; }
      calcEls.sizes.appendChild(li);
    });
  }

  function renderCalc() {
    var d = T[lang];
    var a = readCalc();
    var bad = !(a.area >= 5 && a.area <= 1000);
    calcEls.err.textContent = bad ? d.err_area : '';
    if (bad) { calcEls.area.setAttribute('aria-invalid', 'true'); } else { calcEls.area.removeAttribute('aria-invalid'); }
    if (bad) {
      lastCalc = null;
      calcEls.btu.textContent = '—'; calcEls.tr.textContent = '—'; calcEls.kw.textContent = '—';
      calcEls.size.textContent = '';
      renderSizes(null);
      refreshCalcLink();
      return;
    }
    var r = estimate(a);
    lastCalc = { a: a, r: r };
    calcEls.btu.textContent = fmt(r.btu);
    calcEls.tr.textContent = fmt(r.tr, 1);
    calcEls.kw.textContent = fmt(r.kw, 1);
    calcEls.size.textContent = r.pick ? d.res_size.replace('{size}', '\u2066' + fmt(r.pick) + ' BTU/h\u2069') : d.res_big;
    renderSizes(r);
    refreshCalcLink();
  }

  function calcMessage() {
    var d = T[lang];
    var a = lastCalc.a, r = lastCalc.r;
    var useLabel = document.querySelector('input[name="use"]:checked + span').textContent;
    var sunLabel = document.querySelector('input[name="sun"]:checked + span').textContent;
    return [
      d.wa_calc_head,
      d.wa_calc_area + ': ' + fmt(a.area, a.area % 1 ? 1 : 0) + ' ' + d.unit_m2,
      d.wa_calc_use + ': ' + useLabel,
      d.wa_calc_height + ': ' + calcEls.height.options[calcEls.height.selectedIndex].textContent,
      d.wa_calc_sun + ': ' + sunLabel,
      d.wa_calc_load + ': ' + fmt(r.btu) + ' BTU/h (' + fmt(r.tr, 1) + ' ' + d.wa_calc_tr + ')',
      d.wa_calc_end
    ].join('\n');
  }

  function refreshCalcLink() {
    Array.prototype.forEach.call(document.querySelectorAll('.js-wa-calc'), function (a) {
      a.dataset.fallback = '#contact';
      setHref(a, lastCalc ? waLink(calcMessage()) : waLink(''));
    });
  }

  function bindCalc() {
    calcEls.area.addEventListener('input', function () {
      var v = parseFloat(normalizeDigits(calcEls.area.value));
      if (v >= 10 && v <= 300) { calcEls.range.value = String(v); }
      renderCalc();
    });
    calcEls.range.addEventListener('input', function () {
      calcEls.area.value = calcEls.range.value;
      renderCalc();
    });
    calcEls.height.addEventListener('change', renderCalc);
    calcEls.people.addEventListener('input', renderCalc);
    Array.prototype.forEach.call(document.querySelectorAll('input[name="use"], input[name="sun"]'), function (el) {
      el.addEventListener('change', renderCalc);
    });
    $('calcForm').addEventListener('submit', function (e) { e.preventDefault(); });
  }

  /* ---------- Language ---------- */
  function setError(key, msgKey) {
    var el = $('err-' + key);
    el.dataset.key = msgKey || '';
    el.textContent = msgKey ? T[lang][msgKey] : '';
    if (msgKey) { fields[key].setAttribute('aria-invalid', 'true'); }
    else { fields[key].removeAttribute('aria-invalid'); }
  }

  function setStatus(msgKey, kind, url) {
    statusBox.textContent = '';
    statusBox.dataset.key = msgKey || '';
    statusBox.dataset.url = url || '';
    statusBox.classList.toggle('is-error', kind === 'error');
    if (!msgKey) { return; }
    statusBox.appendChild(document.createTextNode(T[lang][msgKey]));
    if (url) {
      statusBox.appendChild(document.createTextNode(' '));
      var a = document.createElement('a');
      a.href = url; a.target = '_blank'; a.rel = 'noopener';
      a.textContent = T[lang][msgKey + '_link'] || T[lang].ok_link;
      statusBox.appendChild(a);
    }
  }

  function applyLang(next) {
    lang = next;
    var dict = T[lang];
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = dict.title;
    document.querySelector('meta[name="description"]').setAttribute('content', dict.description);

    Array.prototype.forEach.call(document.querySelectorAll('[data-i18n]'), function (el) {
      var v = dict[el.getAttribute('data-i18n')];
      if (v !== undefined) { el.textContent = v; }
    });
    ['placeholder', 'alt', 'aria-label'].forEach(function (attr) {
      var sel = attr === 'aria-label' ? 'data-i18n-aria' : 'data-i18n-' + attr;
      Array.prototype.forEach.call(document.querySelectorAll('[' + sel + ']'), function (el) {
        var v = dict[el.getAttribute(sel)];
        if (v !== undefined) { el.setAttribute(attr, v); }
      });
    });

    langBtn.textContent = dict.langBtn;
    langBtn.lang = lang === 'ar' ? 'en' : 'ar';

    FIELD_KEYS.forEach(function (k) {
      var el = $('err-' + k);
      if (el.dataset.key) { el.textContent = dict[el.dataset.key]; }
    });
    if (statusBox.dataset.key) {
      setStatus(statusBox.dataset.key, statusBox.classList.contains('is-error') ? 'error' : 'ok', statusBox.dataset.url);
    }

    renderCalc();
    refreshSysLinks();
    refreshMailLinks();
    try { localStorage.setItem('airis-lang', lang); } catch (e) { /* ignore */ }
    document.dispatchEvent(new CustomEvent('airis:lang', { detail: { lang: lang } }));
  }

  langBtn.addEventListener('click', function () { applyLang(lang === 'ar' ? 'en' : 'ar'); });

  /* ---------- WhatsApp links ---------- */
  var directLink = waLink('');
  Array.prototype.forEach.call(document.querySelectorAll('.js-wa'), function (a) { setHref(a, directLink); });
  if (!directLink && window.console) {
    console.warn('AIRIS: set the WhatsApp number in config.js. Buttons now scroll to the request form.');
  }

  function refreshSysLinks() {
    Array.prototype.forEach.call(document.querySelectorAll('.js-wa-sys'), function (a) {
      a.dataset.fallback = '#contact';
      var name = T[lang][a.getAttribute('data-sys')];
      setHref(a, waLink(T[lang].wa_sys.replace('{sys}', name)));
    });
  }

  var phoneEl = $('directPhone');
  if (cfg.phoneDisplay) {
    phoneEl.textContent = cfg.phoneDisplay;
    phoneEl.href = 'tel:' + String(cfg.phoneDisplay).replace(/[^\d+]/g, '');
    $('rowPhone').hidden = false;
  }

  var emailAddr = String(cfg.email || '').trim();
  var EMAIL = /^[^\s@<>"']+@[^\s@<>"']+\.[^\s@<>"']+$/.test(emailAddr) ? emailAddr : '';
  function mailLink(subject, body) {
    if (!EMAIL) { return ''; }
    return 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(subject || '') + '&body=' + encodeURIComponent(body || '');
  }
  if (EMAIL) {
    $('directEmail').textContent = EMAIL;
    $('directEmail').href = 'mailto:' + EMAIL;
    $('rowEmail').hidden = false;
  }
  function refreshMailLinks() {
    Array.prototype.forEach.call(document.querySelectorAll('.js-mail'), function (a) {
      var url = mailLink(T[lang].mail_subject, '');
      a.href = url || '#contact';
    });
  }
  refreshMailLinks();

  /* ---------- Request form ---------- */
  function validate() {
    var vals = {
      name: fields.name.value.trim(),
      phone: normalizeDigits(fields.phone.value).trim(),
      service: fields.service.value,
      location: fields.location.value.trim()
    };
    var digits = vals.phone.replace(/\D/g, '');
    var errors = {
      name: vals.name ? '' : 'err_name',
      phone: digits.length >= 10 && digits.length <= 15 ? '' : 'err_phone',
      service: vals.service ? '' : 'err_service',
      location: vals.location ? '' : 'err_location'
    };
    var firstBad = null;
    FIELD_KEYS.forEach(function (k) {
      setError(k, errors[k]);
      if (errors[k] && !firstBad) { firstBad = fields[k]; }
    });
    if (firstBad) { firstBad.focus(); return null; }
    return vals;
  }

  function buildMessage(v) {
    var d = T[lang];
    var serviceLabel = fields.service.options[fields.service.selectedIndex].textContent;
    return [
      d.wa_greeting,
      d.wa_name + ': ' + v.name,
      d.wa_phone + ': ' + v.phone,
      d.wa_service + ': ' + serviceLabel,
      d.wa_location + ': ' + v.location
    ].join('\n');
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    setStatus('', 'ok');
    var v = validate();
    if (!v) { return; }
    var channel = (e.submitter && e.submitter.value) || 'wa';
    if (channel === 'mail') {
      var mail = mailLink(T[lang].mail_subject, buildMessage(v));
      if (!mail) { setStatus('err_mail_cfg', 'error'); return; }
      window.location.href = mail;
      setStatus('ok_mail', 'ok', mail);
      return;
    }
    var url = waLink(buildMessage(v));
    if (!url) { setStatus('err_cfg', 'error'); return; }
    window.open(url, '_blank', 'noopener');
    setStatus('ok_msg', 'ok', url);
  });

  FIELD_KEYS.forEach(function (k) {
    fields[k].addEventListener(k === 'service' ? 'change' : 'input', function () {
      if ($('err-' + k).dataset.key) { setError(k, ''); }
    });
  });

  /* ---------- Mobile menu ---------- */
  var menuBtn = $('menuBtn');
  var nav = $('nav');
  function closeMenu() { nav.classList.remove('is-open'); menuBtn.setAttribute('aria-expanded', 'false'); }
  menuBtn.addEventListener('click', function () {
    var open = nav.classList.toggle('is-open');
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  nav.addEventListener('click', function (e) { if (e.target.tagName === 'A') { closeMenu(); } });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { closeMenu(); } });

  /* ---------- System images: show the photo only when it really loads ---------- */
  Array.prototype.forEach.call(document.querySelectorAll('.sys-media img'), function (img) {
    var ok = function () { if (img.naturalWidth > 0) { img.classList.add('is-ok'); } };
    if (img.complete) { ok(); } else { img.addEventListener('load', ok); }
  });

  /* ---------- Card tilt (mouse or pen only, skipped for reduced motion) ---------- */
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduce) {
    Array.prototype.forEach.call(document.querySelectorAll('.tilt'), function (card) {
      var raf = 0;
      card.addEventListener('pointermove', function (e) {
        if (e.pointerType === 'touch') { return; }
        var x = e.clientX, y = e.clientY;
        if (raf) { return; }
        raf = window.requestAnimationFrame(function () {
          raf = 0;
          var r = card.getBoundingClientRect();
          var px = (x - r.left) / r.width, py = (y - r.top) / r.height;
          card.style.setProperty('--ty', ((px - 0.5) * 9).toFixed(2) + 'deg');
          card.style.setProperty('--tx', ((0.5 - py) * 9).toFixed(2) + 'deg');
          card.style.setProperty('--gx', (px * 100).toFixed(1) + '%');
          card.style.setProperty('--gy', (py * 100).toFixed(1) + '%');
          card.classList.add('is-tilting');
        });
      });
      card.addEventListener('pointerleave', function () {
        if (raf) { window.cancelAnimationFrame(raf); raf = 0; }
        card.classList.remove('is-tilting');
        card.style.setProperty('--tx', '0deg');
        card.style.setProperty('--ty', '0deg');
      });
    });

    /* one-time reveal for the three system cards */
    var sys = document.querySelectorAll('.sys');
    if ('IntersectionObserver' in window) {
      Array.prototype.forEach.call(sys, function (el) { el.classList.add('is-pending'); });
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.remove('is-pending'); io.unobserve(en.target); }
        });
      }, { threshold: 0.12 });
      Array.prototype.forEach.call(sys, function (el) { io.observe(el); });
    }
  }

  $('year').textContent = String(new Date().getFullYear());
  bindCalc();
  applyLang(lang);
})();
