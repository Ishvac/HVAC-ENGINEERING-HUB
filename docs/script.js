/* AIRIS landing page: language switch, request form (opens WhatsApp with a ready message), hero count-down. */
(function () {
  'use strict';

  var cfg = window.AIRIS_CONFIG || {};

  var T = {
    ar: {
      title: 'AIRIS | حلول التكييف المتكاملة',
      description: 'AIRIS للتكييف المركزي وأنظمة VRF ودكت التكييف والعزل وستاير الهواء في مصر. اطلب معاينة مجانية.',
      langBtn: 'English',
      skip: 'انتقل إلى المحتوى',
      nav_services: 'الخدمات', nav_process: 'طريقة العمل', nav_contact: 'تواصل معنا',
      hdr_wa: 'واتساب',
      hero_h1: 'حلول التكييف المتكاملة وأنظمة الحريق الحديثة',
      hero_sub: 'من المعاينة إلى التسليم، لأصحاب المباني والمقاولين والمهندسين.',
      cta_visit: 'طلب معاينة مجانية',
      cta_wa: 'تواصل عبر واتساب',
      temp_out: 'خارج المبنى', temp_in: 'داخل المبنى',
      svc_title: 'الخدمات',
      svc1_t: 'التكييف المركزي وأنظمة VRF',
      svc1_d: 'تصميم وتوريد وتركيب أنظمة التكييف للمباني الإدارية والتجارية.',
      svc2_t: 'دكت التكييف والعزل',
      svc2_d: 'تصنيع وتوريد وتركيب شبكات الدكت الصاج وعزل الأنابيب.',
      svc3_t: 'ستاير الهواء',
      svc3_d: 'توريد وتركيب ستاير الهواء للأبواب التجارية والصناعية، لمنع تسرب الهواء المكيّف إلى الخارج.',
      svc4_t: 'أنظمة الحريق', svc4_badge: 'قريباً',
      svc4_d: 'أنظمة الإنذار والإطفاء. نجهّز الخدمة حالياً، واطلب معاينة لتسجيل اهتمامك.',
      who_title: 'نعمل مع',
      who1_t: 'أصحاب المشاريع', who1_d: 'عرض سعر واضح البنود، ومتابعة حتى التسليم.',
      who2_t: 'المقاولون', who2_d: 'نعمل كمقاول باطن لأعمال التكييف ضمن مشروعك.',
      who3_t: 'المهندسون والاستشاريون', who3_d: 'ننفّذ وفق رسوماتكم ومواصفاتكم، ونعرض المواد للاعتماد قبل التوريد.',
      proc_title: 'طريقة العمل',
      proc1_t: 'المعاينة', proc1_d: 'نزور الموقع ونحدد المطلوب.',
      proc2_t: 'عرض السعر', proc2_d: 'عرض مكتوب بالبنود والكميات والأسعار.',
      proc3_t: 'الدفعة المقدمة', proc3_d: 'بعد الموافقة، دفعة مقدمة لتوريد المعدات.',
      proc4_t: 'التنفيذ', proc4_d: 'تركيب واختبار الأنظمة قبل التشغيل.',
      proc5_t: 'التسليم', proc5_d: 'تشغيل تجريبي ومحضر استلام وتسليم المستندات.',
      contact_title: 'اطلب معاينة مجانية',
      contact_text: 'اكتب بياناتك وسنكمل معك على واتساب.',
      contact_direct: 'أو راسلنا مباشرة',
      form_name: 'الاسم', form_phone: 'رقم التليفون', form_service: 'الخدمة المطلوبة', form_location: 'موقع المشروع',
      ph_name: 'مثال: أحمد محمد', ph_phone: '01xxxxxxxxx', ph_location: 'المدينة أو المنطقة',
      opt_select: 'اختر الخدمة', opt_central: 'التكييف المركزي / VRF', opt_ducts: 'دكت التكييف والعزل',
      opt_curtains: 'ستاير الهواء', opt_fire: 'أنظمة الحريق (استفسار)', opt_other: 'أخرى / لا أعرف بعد',
      form_submit: 'أرسل الطلب على واتساب',
      form_note: 'سيفتح واتساب برسالة جاهزة. اضغط إرسال هناك لإتمام الطلب.',
      err_name: 'اكتب اسمك.',
      err_phone: 'اكتب رقم تليفون صحيح من 10 إلى 15 رقماً.',
      err_service: 'اختر الخدمة المطلوبة.',
      err_location: 'اكتب مدينة أو منطقة المشروع.',
      ok_msg: 'فتحنا واتساب برسالة جاهزة. اضغط إرسال هناك لإتمام الطلب.',
      ok_link: 'لم يفتح واتساب؟ اضغط هنا.',
      err_cfg: 'رقم واتساب الشركة غير مضبوط بعد في ملف config.js.',
      footer_tag: 'Integrated HVAC Solutions',
      footer_rights: 'جميع الحقوق محفوظة.',
      wa_greeting: 'السلام عليكم، أرغب في طلب معاينة مجانية.',
      wa_name: 'الاسم', wa_phone: 'التليفون', wa_service: 'الخدمة', wa_location: 'موقع المشروع'
    },
    en: {
      title: 'AIRIS | Integrated HVAC Solutions',
      description: 'AIRIS: central AC and VRF, ductwork and insulation, and air curtains in Egypt. Request a free site visit.',
      langBtn: 'العربية',
      skip: 'Skip to content',
      nav_services: 'Services', nav_process: 'How we work', nav_contact: 'Contact',
      hdr_wa: 'WhatsApp',
      hero_h1: 'Integrated HVAC Solutions & Advanced Systems',
      hero_sub: 'From site visit to handover, for building owners, contractors and engineers.',
      cta_visit: 'Request a free site visit',
      cta_wa: 'Chat on WhatsApp',
      temp_out: 'Outside', temp_in: 'Inside',
      svc_title: 'Services',
      svc1_t: 'Central AC & VRF',
      svc1_d: 'Design, supply and installation of air-conditioning systems for office and commercial buildings.',
      svc2_t: 'Ductwork & insulation',
      svc2_d: 'Fabrication, supply and installation of sheet-metal duct networks and pipe insulation.',
      svc3_t: 'Air curtains',
      svc3_d: 'Supply and installation of air curtains for commercial and industrial doors, to keep conditioned air from escaping.',
      svc4_t: 'Fire systems', svc4_badge: 'Coming soon',
      svc4_d: 'Alarm and fire-suppression systems. We are preparing this service. Request a visit to register your interest.',
      who_title: 'We work with',
      who1_t: 'Project owners', who1_d: 'Itemised quotes and follow-up through to handover.',
      who2_t: 'Contractors', who2_d: 'We take on air-conditioning works as your subcontractor.',
      who3_t: 'Engineers & consultants', who3_d: 'We build to your drawings and specifications, and submit materials for approval before supply.',
      proc_title: 'How we work',
      proc1_t: 'Site visit', proc1_d: 'We visit the site and confirm the scope.',
      proc2_t: 'Quotation', proc2_d: 'A written quote with itemised quantities and prices.',
      proc3_t: 'Advance payment', proc3_d: 'Once you approve, an advance payment secures the equipment.',
      proc4_t: 'Installation', proc4_d: 'We install and test the systems before commissioning.',
      proc5_t: 'Handover', proc5_d: 'Trial run, handover record and documents.',
      contact_title: 'Request a free site visit',
      contact_text: 'Send your details and we will continue on WhatsApp.',
      contact_direct: 'Or message us directly',
      form_name: 'Name', form_phone: 'Phone number', form_service: 'Service needed', form_location: 'Project location',
      ph_name: 'e.g. Ahmed Mohamed', ph_phone: '01xxxxxxxxx', ph_location: 'City or area',
      opt_select: 'Select a service', opt_central: 'Central AC / VRF', opt_ducts: 'Ductwork & insulation',
      opt_curtains: 'Air curtains', opt_fire: 'Fire systems (inquiry)', opt_other: 'Other / not sure yet',
      form_submit: 'Send request on WhatsApp',
      form_note: 'WhatsApp opens with a ready message. Press send there to complete your request.',
      err_name: 'Enter your name.',
      err_phone: 'Enter a valid phone number, 10 to 15 digits.',
      err_service: 'Choose a service.',
      err_location: "Enter the project's city or area.",
      ok_msg: 'WhatsApp opened with your message ready. Press send there to complete your request.',
      ok_link: "WhatsApp didn't open? Click here.",
      err_cfg: 'The company WhatsApp number is not set yet in config.js.',
      footer_tag: 'Integrated HVAC Solutions',
      footer_rights: 'All rights reserved.',
      wa_greeting: 'Hello, I would like to request a free site visit.',
      wa_name: 'Name', wa_phone: 'Phone', wa_service: 'Service', wa_location: 'Project location'
    }
  };

  var root = document.documentElement;
  var lang = 'ar';
  try {
    var saved = localStorage.getItem('airis-lang');
    if (saved === 'en' || saved === 'ar') { lang = saved; }
  } catch (e) { /* storage unavailable: keep default */ }

  var form = document.getElementById('quoteForm');
  var statusBox = document.getElementById('formStatus');
  var langBtn = document.getElementById('langBtn');
  var fields = {
    name: document.getElementById('f-name'),
    phone: document.getElementById('f-phone'),
    service: document.getElementById('f-service'),
    location: document.getElementById('f-location')
  };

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
      .replace(/[۰-۹]/g, function (c) { return String(c.charCodeAt(0) - 0x06F0); });
  }

  function waLink(text) {
    var num = waNumber(cfg.whatsapp);
    if (!num) { return ''; }
    return 'https://wa.me/' + num + (text ? '?text=' + encodeURIComponent(text) : '');
  }

  /* ---------- Language ---------- */
  function setError(key, msgKey) {
    var el = document.getElementById('err-' + key);
    var input = fields[key];
    el.dataset.key = msgKey || '';
    el.textContent = msgKey ? T[lang][msgKey] : '';
    if (msgKey) { input.setAttribute('aria-invalid', 'true'); }
    else { input.removeAttribute('aria-invalid'); }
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
      a.href = url;
      a.target = '_blank';
      a.rel = 'noopener';
      a.textContent = T[lang].ok_link;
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
    Array.prototype.forEach.call(document.querySelectorAll('[data-i18n-placeholder]'), function (el) {
      var v = dict[el.getAttribute('data-i18n-placeholder')];
      if (v !== undefined) { el.setAttribute('placeholder', v); }
    });

    langBtn.textContent = dict.langBtn;
    langBtn.lang = lang === 'ar' ? 'en' : 'ar';

    // Re-translate any visible error or status message.
    ['name', 'phone', 'service', 'location'].forEach(function (k) {
      var el = document.getElementById('err-' + k);
      if (el.dataset.key) { el.textContent = dict[el.dataset.key]; }
    });
    if (statusBox.dataset.key) {
      setStatus(statusBox.dataset.key, statusBox.classList.contains('is-error') ? 'error' : 'ok', statusBox.dataset.url);
    }

    try { localStorage.setItem('airis-lang', lang); } catch (e) { /* ignore */ }
  }

  langBtn.addEventListener('click', function () {
    applyLang(lang === 'ar' ? 'en' : 'ar');
  });

  /* ---------- WhatsApp buttons ---------- */
  var directLink = waLink('');
  Array.prototype.forEach.call(document.querySelectorAll('.js-wa'), function (a) {
    if (directLink) {
      a.href = directLink;
      a.target = '_blank';
      a.rel = 'noopener';
    }
  });
  if (!directLink && window.console) {
    console.warn('AIRIS: set the WhatsApp number in config.js. Buttons now scroll to the request form.');
  }

  var phoneEl = document.getElementById('directPhone');
  if (cfg.phoneDisplay) {
    phoneEl.textContent = cfg.phoneDisplay;
    phoneEl.href = 'tel:' + String(cfg.phoneDisplay).replace(/[^\d+]/g, '');
    phoneEl.hidden = false;
  }

  /* ---------- Form ---------- */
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
    ['name', 'phone', 'service', 'location'].forEach(function (k) {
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
    var url = waLink(buildMessage(v));
    if (!url) { setStatus('err_cfg', 'error'); return; }
    window.open(url, '_blank', 'noopener');
    setStatus('ok_msg', 'ok', url);
  });

  ['name', 'phone', 'service', 'location'].forEach(function (k) {
    var evt = k === 'service' ? 'change' : 'input';
    fields[k].addEventListener(evt, function () {
      if (document.getElementById('err-' + k).dataset.key) { setError(k, ''); }
    });
  });

  /* ---------- Hero: outside 38 down to inside 24, once ---------- */
  var tin = document.getElementById('tempIn');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (tin && !reduce) {
    var from = 38, to = 24, dur = 2600, t0 = null;
    tin.textContent = String(from);
    var tick = function (ts) {
      if (t0 === null) { t0 = ts; }
      var p = Math.min((ts - t0) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      tin.textContent = String(Math.round(from + (to - from) * eased));
      if (p < 1) { window.requestAnimationFrame(tick); }
    };
    window.setTimeout(function () { window.requestAnimationFrame(tick); }, 300);
  }

  document.getElementById('year').textContent = String(new Date().getFullYear());
  applyLang(lang);
})();
