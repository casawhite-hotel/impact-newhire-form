/* Impact Hospitality Group — New Hire Data Form (HR-NH-01 v1.0)
   No build step, no backend. Everything runs in the browser. */

/* ------------------------------------------------------------------
   1. SETTINGS — the one place to set the destination
   ------------------------------------------------------------------ */
var CONFIG = {
  // TODO: replace with the real HR mailbox before the form goes live.
  hrEmail: 'hr@impacthospitality.example',
  // TODO: replace with the real HR WhatsApp number, international format,
  // digits only, no + and no spaces (e.g. 201001234567).
  hrWhatsapp: '200000000000',
  orgName: 'Impact Hospitality Group',
  formRef: 'HR-NH-01 v1.0'
};

/* Positions applied for, grouped by department. Titles keep the HR manpower
   sheet's own wording; departments follow the hotel's structure. */
var GROUPS = [
  { ar: 'إدارة الفندق', en: 'Hotel Management', items: [
    'General Manager', 'Assistant General Manager', 'Front Office Manager',
    'Executive Housekeeper', 'F&B Manager', 'Revenue Manager',
    'Sales & Marketing Manager', 'HR Manager', 'Chief Engineer',
    'Hotel Manager', 'Director of Finance'
  ] },
  { ar: 'الاستقبال', en: 'Front Office', items: [
    'Front Desk Agent', 'Receptionist', 'Guest Relations Officer',
    'Reservations Agent', 'Night Auditor', 'Concierge', 'Bellman',
    'Telephone Operator', 'Front Office Supervisor', 'Front S.V',
    'Reservation Supervisor'
  ] },
  { ar: 'الأغذية والمشروبات', en: 'Food and Beverage', items: [
    'Restaurant Manager', 'Restaurant Supervisor', 'Waiter', 'Host/Hostess',
    'Bartender', 'Barista', 'Room Service Order Taker', 'Banquet Server',
    'Chef de Partie', 'Commis I', 'Commis II', 'Commis III', 'Steward',
    'Kitchen Steward', 'Asst Chief Steward', 'Chief Steward',
    'Cluster Chief Steward', 'Stewarding S.V'
  ] },
  { ar: 'الإشراف الداخلي', en: 'Housekeeping', items: [
    'Housekeeping Supervisor', 'Room Attendant', 'Laundry Attendant',
    'Public Area Attendant', 'Linen Keeper', 'Laundry Manager', 'Laundry S.V',
    'House Man'
  ] },
  { ar: 'المطبخ', en: 'Kitchen', items: [
    'Executive Chef', 'Sous Chef', 'Chef de Partie', 'Demi Chef', 'Commis',
    '1st Chef De Partie', 'Junior Sous Chef', '1st Commis', 'Demi Chef Pastry'
  ] },
  { ar: 'الهندسة والصيانة', en: 'Engineering and Maintenance', items: [
    'Chief Engineer', 'Shift Technician', 'Electrician', 'Plumber',
    'AC Technician', 'Painter', 'Carpenter', 'Engineering Coordinator',
    'Equipment Technician', 'Gardener'
  ] },
  { ar: 'الأمن', en: 'Security', items: [
    'Security Manager', 'Security Supervisor', 'Security Guard',
    'CCTV Operator', 'Security Senior S.V'
  ] },
  { ar: 'الإدارة والموارد البشرية', en: 'Admin and HR', items: [
    'HR Coordinator', 'HR Officer', 'Admin Assistant', 'Accountant', 'Cashier',
    'Storekeeper', 'Purchasing Officer', 'Area Dir. Of HR',
    'Asst. Income Auditor', 'Asst. IT Manager', 'Staff Housing Shift Leader'
  ] },
  { ar: 'السبا والترفيه', en: 'Spa and Recreation', items: [
    'Spa Therapist', 'Recreation Attendant', 'Lifeguard', 'Gym Instructor',
    'Recreation Manager'
  ] }
];

/* ------------------------------------------------------------------
   2. Small helpers
   ------------------------------------------------------------------ */
var $ = function (sel, root) { return (root || document).querySelector(sel); };
var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
var lang = 'en';

var TEXT = {
  required: { ar: 'هذا الحقل مطلوب', en: 'This field is required' },
  nationalId: { ar: 'رقم البطاقة القومية يجب أن يكون 14 رقمًا', en: 'The national ID must be 14 digits' },
  digits: { ar: 'أدخل أرقامًا فقط', en: 'Numbers only' },
  email: { ar: 'أدخل بريدًا إلكترونيًا صحيحًا', en: 'Enter a valid email address' },
  phone: { ar: 'أدخل رقم هاتف صحيحًا', en: 'Enter a valid phone number' },
  select: { ar: 'اختر من القائمة', en: 'Choose from the list' },
  declaration: { ar: 'يجب الموافقة على الإقرار قبل الإرسال', en: 'Accept the declaration before submitting' },
  noDestination: { ar: 'وجهة الإرسال لم تُضبط بعد — الرسالة لن تصل إلى أحد. عدّل CONFIG في app.js.', en: 'The destination is not set yet — the message will not reach anyone. Edit CONFIG in app.js.' },
  opened: { ar: 'تم تجهيز الرسالة. أكمل الإرسال من التطبيق الذي فُتح.', en: 'The message is ready. Finish sending from the app that opened.' },
  copied: { ar: 'تم نسخ نص النموذج.', en: 'The form text was copied.' },
  copyFail: { ar: 'تعذّر النسخ تلقائيًا — حدّد النص وانسخه يدويًا.', en: 'Copy failed — select the text and copy it manually.' },
  fixed: { ar: 'راجع الحقول المعلّمة بالأحمر.', en: 'Check the fields marked in red.' },
  built: { ar: 'تم تجهيز النموذج. راجع الرسالة ثم اختر طريقة الإرسال.', en: 'The form is ready. Review the message, then choose how to send it.' },
  noSig: { ar: 'لا يوجد توقيع — يمكن للموظف التوقيع قبل الإرسال.', en: 'No signature captured — the employee can sign before sending.' },
  cvType: { ar: 'الملف يجب أن يكون PDF أو Word.', en: 'The file must be a PDF or a Word document.' },
  cvSize: { ar: 'حجم الملف أكبر من 10 ميجابايت.', en: 'The file is larger than 10 MB.' },
  cvReminder: { ar: 'أرفق ملف السيرة الذاتية بنفسك في البريد أو محادثة واتساب قبل الإرسال.', en: 'Attach the CV file yourself in the email or WhatsApp chat before sending.' }
};

function t(key) { return TEXT[key][lang]; }

/* ------------------------------------------------------------------
   3. Language switch
   ------------------------------------------------------------------ */
function applyLang(next, keepValues) {
  lang = next;
  var html = document.documentElement;
  html.setAttribute('data-lang', lang);
  html.setAttribute('lang', lang);
  html.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');

  $$('[data-lang-btn]').forEach(function (b) {
    b.setAttribute('aria-pressed', b.getAttribute('data-lang-btn') === lang ? 'true' : 'false');
  });

  $$('option[data-ar]').forEach(function (o) {
    var v = o.getAttribute('data-' + lang);
    if (v !== null) o.textContent = v;
  });

  $$('optgroup[data-ar]').forEach(function (g) {
    var v = g.getAttribute('data-' + lang);
    if (v) g.label = v;
  });

  $$('[data-ph-ar]').forEach(function (el) {
    el.setAttribute('placeholder', el.getAttribute('data-ph-' + lang) || '');
  });

  if (keepValues !== false) {
    $$('input[data-value-en]').forEach(function (el) {
      if (el.dataset.touched === '1') return;
      var v = el.getAttribute('data-value-' + lang);
      if (v !== null) el.value = v;
    });
  }

  try { localStorage.setItem('impact-form-lang', lang); } catch (e) {}

  var pv = $('#preview');
  if (pv && !pv.hidden) buildPreview();
}

/* ------------------------------------------------------------------
   4. Position list
   ------------------------------------------------------------------ */
function fillPositions() {
  var sel = $('#position');
  if (!sel) return;
  GROUPS.forEach(function (group) {
    var g = document.createElement('optgroup');
    g.setAttribute('data-ar', group.ar);
    g.setAttribute('data-en', group.en);
    g.label = group.en;
    group.items.forEach(function (name) {
      var o = document.createElement('option');
      o.value = name;
      o.textContent = name;
      g.appendChild(o);
    });
    sel.appendChild(g);
  });
}

/* ------------------------------------------------------------------
   5. Validation
   ------------------------------------------------------------------ */
function fieldOf(el) { return el.closest('.field'); }

function setError(el, key) {
  var wrap = fieldOf(el);
  if (!wrap) return;
  var msg = wrap.querySelector('.err');
  wrap.classList.add('is-invalid');
  if (msg) msg.textContent = key ? t(key) : '';
}

function clearError(el) {
  var wrap = fieldOf(el);
  if (!wrap) return;
  wrap.classList.remove('is-invalid');
}

function isHrSection(el) { return !!el.closest('.section--hr'); }

function validateControl(el) {
  if (isHrSection(el)) return true;
  var v = (el.value || '').trim();

  if (el.type === 'checkbox') {
    if (el.required && !el.checked) { setError(el, 'declaration'); return false; }
    clearError(el);
    return true;
  }
  if (el.required && !v) { setError(el, el.tagName === 'SELECT' ? 'select' : 'required'); return false; }

  if (v) {
    if (el.id === 'nationalId' && !/^[0-9]{14}$/.test(v)) { setError(el, 'nationalId'); return false; }
    if (el.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) { setError(el, 'email'); return false; }
    if (el.type === 'tel' && !/^[0-9+()\-\s]{7,20}$/.test(v)) { setError(el, 'phone'); return false; }
    if (el.id === 'dependants' && !/^[0-9]{1,2}$/.test(v)) { setError(el, 'digits'); return false; }
  }
  clearError(el);
  return true;
}

function validateForm() {
  var bad = [];
  $$('#newHireForm input, #newHireForm select, #newHireForm textarea').forEach(function (el) {
    if (el.type === 'button' || el.disabled) return;
    if (!el.required && !(el.value || '').trim()) return;
    if (!validateControl(el)) bad.push(el);
  });
  if (bad.length) {
    bad[0].scrollIntoView({ behavior: 'smooth', block: 'center' });
    setTimeout(function () { try { bad[0].focus({ preventScroll: true }); } catch (e) {} }, 320);
  }
  return bad;
}

/* ------------------------------------------------------------------
   6. What goes into the submitted message
   ------------------------------------------------------------------ */
var SUMMARY = [
  { id: 'personal', fields: ['nameEn', 'nationalId', 'dob', 'nationality', 'gender', 'marital', 'military'] },
  { id: 'contact', fields: ['mobile', 'email', 'address'] },
  { id: 'job', fields: ['position', 'startDate'] },
  { id: 'edu', fields: ['qualification', 'yearsExperience', 'lastEmployer', 'bankName', 'accountIban'] },
  { id: 'cv', cv: true }
];

function labelFor(id) {
  var lab = document.querySelector('label[for="' + id + '"]') || document.querySelector('.field > .label[for="' + id + '"]');
  if (!lab) return id;
  var span = lab.querySelector('.t-' + lang);
  var text = (span ? span.textContent : lab.textContent) || '';
  return text.replace(/\s*\*\s*$/, '').replace(/\s+/g, ' ').trim();
}

function valueOf(id) {
  var el = document.getElementById(id);
  if (!el) return '';
  if (el.tagName === 'SELECT') {
    var o = el.options[el.selectedIndex];
    return o && o.value ? (o.textContent || '').trim() : '';
  }
  if (el.type === 'date') {
    var v = el.value;
    if (!v) return '';
    var p = v.split('-');
    return p.length === 3 ? p[2] + '/' + p[1] + '/' + p[0] : v;
  }
  return (el.value || '').trim();
}

function sectionTitle(id) {
  var sec = document.getElementById(id);
  if (!sec) return id;
  var span = sec.querySelector('.section__head h2 .t-' + lang);
  return span ? span.textContent.trim() : id;
}

function buildMessage() {
  var L = [];
  var name = valueOf('nameEn');
  L.push(CONFIG.orgName + ' — ' + (lang === 'ar' ? 'نموذج بيانات الموظف الجديد' : 'New Hire Data Form'));
  L.push(CONFIG.formRef + (name ? ' · ' + name : ''));
  L.push('────────────────────────────');

  SUMMARY.forEach(function (block, i) {
    var lines = [];
    (block.fields || []).forEach(function (id) {
      var v = valueOf(id);
      if (v) lines.push(labelFor(id) + ': ' + v);
    });
    if (block.tables) {
      block.tables.forEach(function (row, n) {
        var parts = row.map(valueOf).filter(function (v) { return v; });
        if (parts.length) lines.push((lang === 'ar' ? 'بند ' : 'Entry ') + (n + 1) + ': ' + parts.join(' — '));
      });
    }
    if (block.docs) {
      var got = [], missing = [];
      $$('#documents .docs tbody tr').forEach(function (tr) {
        var label = tr.querySelector('td .t-' + lang);
        var txt = label ? label.textContent.trim() : tr.cells[0].textContent.trim();
        var r = tr.querySelector('input[id$="R"]');
        var n = tr.querySelector('input[id$="N"]');
        if (r && r.checked) got.push(txt);
        else if (n && n.checked) missing.push(txt);
      });
      if (got.length) lines.push((lang === 'ar' ? 'تم الاستلام: ' : 'Received: ') + got.join(' · '));
      if (missing.length) lines.push((lang === 'ar' ? 'لم يُسلَّم: ' : 'Not received: ') + missing.join(' · '));
    }
    if (block.cv) {
      lines.push(lang === 'ar' ? 'الملف المختار: ' : 'Selected file: ');
      lines[lines.length - 1] += cvFile ? (cvFile.name + ' (' + fmtSize(cvFile.size) + ')') : (lang === 'ar' ? 'لا يوجد' : 'none');
    }
    if (!lines.length) return;
    L.push('');
    L.push((i + 1) + '. ' + sectionTitle(block.id));
    lines.forEach(function (line) { L.push('   ' + line); });
  });

  L.push('');
  L.push('────────────────────────────');
  if (cvFile) L.push(lang === 'ar' ? 'ملاحظة: أرفق ملف السيرة الذاتية بنفسك مع هذه الرسالة.' : 'Note: attach the CV file yourself with this message.');
  L.push(lang === 'ar'
    ? 'أُرسل من نموذج بيانات الموظف الجديد على الموقع.'
    : 'Sent from the New Hire Data Form.');
  return L.join('\n');
}

/* ------------------------------------------------------------------
   7. Preview and hand-off
   ------------------------------------------------------------------ */
function destinationIsPlaceholder() {
  return /\.example$/i.test(CONFIG.hrEmail) || /^200000000000$/.test(CONFIG.hrWhatsapp);
}

function setStatus(key, kind) {
  var el = $('#status');
  el.hidden = false;
  el.className = 'status' + (kind ? ' status--' + kind : '');
  el.textContent = typeof key === 'string' ? key : t(key);
}

function buildPreview() {
  var text = buildMessage();
  $('#previewText').textContent = text;
  $('#preview').hidden = false;
  var note = $('#attachNote');
  if (note) {
    if (cvFile) {
      note.hidden = false;
      note.textContent = (lang === 'ar'
        ? 'لا تنسَ إرفاق «' + cvFile.name + '» بنفسك في البريد أو محادثة واتساب قبل الإرسال — الصفحة لا تستطيع إرسال الملف.'
        : 'Remember to attach "' + cvFile.name + '" yourself in the email or WhatsApp chat — the page cannot send the file.');
    } else {
      note.hidden = true;
    }
  }
  return text;
}

function openMail() {
  var text = $('#previewText').textContent;
  var subject = CONFIG.orgName + ' — ' + (lang === 'ar' ? 'نموذج بيانات موظف جديد' : 'New Hire Data Form')
    + ' — ' + (valueOf('nameEn') || '');
  var href = 'mailto:' + encodeURIComponent(CONFIG.hrEmail)
    + '?subject=' + encodeURIComponent(subject)
    + '&body=' + encodeURIComponent(text);
  window.location.href = href;
  if (destinationIsPlaceholder()) setStatus('noDestination', 'bad');
  else setStatus('opened' + (cvFile ? ' ' + t('cvReminder') : ''), 'ok');
}

function openWhatsapp() {
  var text = $('#previewText').textContent;
  var digits = (CONFIG.hrWhatsapp || '').replace(/[^0-9]/g, '');
  window.open('https://wa.me/' + digits + '?text=' + encodeURIComponent(text), '_blank', 'noopener');
  if (destinationIsPlaceholder()) setStatus('noDestination', 'bad');
  else setStatus('opened' + (cvFile ? ' ' + t('cvReminder') : ''), 'ok');
}

function copyText() {
  var text = $('#previewText').textContent;
  var done = function () { setStatus('copied', 'ok'); };
  var fail = function () { setStatus('copyFail', 'bad'); };
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(done, function () { legacyCopy(text) ? done() : fail(); });
  } else {
    legacyCopy(text) ? done() : fail();
  }
}

function legacyCopy(text) {
  try {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '-1000px';
    document.body.appendChild(ta);
    ta.select();
    var ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  } catch (e) { return false; }
}


/* ------------------------------------------------------------------
   7b. CV file (kept in the browser; the page cannot send it)
   ------------------------------------------------------------------ */
var cvFile = null;

function fmtSize(bytes) {
  if (!bytes && bytes !== 0) return '';
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1024 * 1024) return Math.round(bytes / 1024) + ' KB';
  return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
}

function showCvError(key) {
  var el = $('#cvErr');
  el.textContent = key ? t(key) : '';
  el.style.display = key ? 'block' : 'none';
}

function setCv(file) {
  if (!file) return;
  var okType = /\.(pdf|doc|docx)$/i.test(file.name);
  if (!okType) { showCvError('cvType'); return; }
  if (file.size > 10 * 1024 * 1024) { showCvError('cvSize'); return; }
  showCvError(null);
  cvFile = file;
  $('#cvName').textContent = file.name;
  $('#cvMeta').textContent = fmtSize(file.size);
  $('#cvFile').hidden = false;
  $('#cvZone').style.display = 'none';
}

function clearCv() {
  cvFile = null;
  var input = $('#cvInput');
  if (input) input.value = '';
  $('#cvFile').hidden = true;
  $('#cvName').textContent = '';
  $('#cvMeta').textContent = '';
  $('#cvZone').style.display = '';
  showCvError(null);
  var note = $('#attachNote');
  if (note) note.hidden = true;
}

function initCv() {
  var zone = $('#cvZone'), input = $('#cvInput');
  if (!zone || !input) return;

  input.addEventListener('change', function () {
    if (input.files && input.files[0]) setCv(input.files[0]);
  });

  ['dragenter', 'dragover'].forEach(function (ev) {
    zone.addEventListener(ev, function (e) {
      e.preventDefault();
      e.stopPropagation();
      zone.classList.add('is-drag');
    });
  });
  ['dragleave', 'dragend'].forEach(function (ev) {
    zone.addEventListener(ev, function (e) {
      e.preventDefault();
      zone.classList.remove('is-drag');
    });
  });
  zone.addEventListener('drop', function (e) {
    e.preventDefault();
    e.stopPropagation();
    zone.classList.remove('is-drag');
    var dt = e.dataTransfer;
    if (dt && dt.files && dt.files.length) setCv(dt.files[0]);
  });

  $('#cvRemove').addEventListener('click', function (e) {
    e.preventDefault();
    clearCv();
  });
}

/* ------------------------------------------------------------------
   8. Signature pad
   ------------------------------------------------------------------ */
var sigHasInk = false;
var sigCanvas, sigCtx, sigDrawing = false;

function sizeCanvas(keep) {
  var pad = $('#sigPad');
  var snapshot = keep && sigHasInk ? sigCanvas.toDataURL('image/png') : null;
  var dpr = window.devicePixelRatio || 1;
  var w = pad.clientWidth, h = pad.clientHeight;
  sigCanvas.width = Math.round(w * dpr);
  sigCanvas.height = Math.round(h * dpr);
  sigCtx = sigCanvas.getContext('2d');
  sigCtx.scale(dpr, dpr);
  sigCtx.lineWidth = 1.8;
  sigCtx.lineCap = 'round';
  sigCtx.lineJoin = 'round';
  sigCtx.strokeStyle = '#111827';
  if (snapshot) {
    var img = new Image();
    img.onload = function () { sigCtx.drawImage(img, 0, 0, w, h); };
    img.src = snapshot;
  } else {
    sigHasInk = false;
    pad.classList.remove('has-ink');
  }
}

function pos(e) {
  var r = sigCanvas.getBoundingClientRect();
  var p = e.touches ? e.touches[0] : e;
  return { x: p.clientX - r.left, y: p.clientY - r.top };
}

function initSignature() {
  sigCanvas = $('#sigCanvas');
  if (!sigCanvas) return;
  sizeCanvas(false);

  var start = function (e) {
    e.preventDefault();
    sigDrawing = true;
    var p = pos(e);
    sigCtx.beginPath();
    sigCtx.moveTo(p.x, p.y);
    $('#sigPad').classList.add('has-ink');
    sigHasInk = true;
  };
  var move = function (e) {
    if (!sigDrawing) return;
    e.preventDefault();
    var p = pos(e);
    sigCtx.lineTo(p.x, p.y);
    sigCtx.stroke();
  };
  var end = function () { sigDrawing = false; };

  sigCanvas.addEventListener('mousedown', start);
  sigCanvas.addEventListener('mousemove', move);
  window.addEventListener('mouseup', end);
  sigCanvas.addEventListener('touchstart', start, { passive: false });
  sigCanvas.addEventListener('touchmove', move, { passive: false });
  sigCanvas.addEventListener('touchend', end);
  sigCanvas.addEventListener('pointerdown', function (e) { if (e.pointerType === 'pen') start(e); });
  sigCanvas.addEventListener('pointermove', function (e) { if (e.pointerType === 'pen') move(e); });

  $('#sigClear').addEventListener('click', function () {
    sigCtx.clearRect(0, 0, sigCanvas.width, sigCanvas.height);
    sigHasInk = false;
    $('#sigPad').classList.remove('has-ink');
  });

  var rt;
  window.addEventListener('resize', function () {
    clearTimeout(rt);
    rt = setTimeout(function () { sizeCanvas(true); }, 180);
  });
}

/* ------------------------------------------------------------------
   9. Start up
   ------------------------------------------------------------------ */
function init() {
  fillPositions();

  $$('[data-value-en]').forEach(function (el) {
    if (!el.hasAttribute('data-value-ar')) el.setAttribute('data-value-ar', el.value);
  });

  var saved = null;
  try { saved = localStorage.getItem('impact-form-lang'); } catch (e) {}
  var asked = (location.search.match(/[?&]lang=(ar|en)/) || [])[1];
  applyLang(asked || (saved === 'ar' ? 'ar' : 'en'), true);

  $$('[data-lang-btn]').forEach(function (b) {
    b.addEventListener('click', function () {
      var next = b.getAttribute('data-lang-btn');
      if (next === lang) return;
      $$('input[data-value-en]').forEach(function (el) {
        if (el.dataset.touched !== '1') el.setAttribute('data-value-ar', el.getAttribute('data-value-ar'));
      });
      applyLang(next);
    });
  });

  var print = function () { window.print(); };
  $('#printBtn').addEventListener('click', print);
  $('#printBtn2').addEventListener('click', print);

  $('#buildBtn').addEventListener('click', function () {
    var bad = validateForm();
    if (bad.length) {
      setStatus('fixed', 'bad');
      return;
    }
    buildPreview();
    setStatus('built', 'ok');
    $('#preview').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  $('#mailBtn').addEventListener('click', openMail);
  $('#waBtn').addEventListener('click', openWhatsapp);
  $('#copyBtn').addEventListener('click', copyText);

  $$('#newHireForm input, #newHireForm select, #newHireForm textarea').forEach(function (el) {
    el.addEventListener('input', function () {
      el.dataset.touched = '1';
      clearError(el);
    });
    el.addEventListener('change', function () {
      el.dataset.touched = '1';
      clearError(el);
    });
    el.addEventListener('blur', function () {
      if ((el.value || '').trim() || el.required) validateControl(el);
    });
  });

  if (destinationIsPlaceholder()) {
    var banner = $('#configBanner');
    if (banner) banner.hidden = false;
  }

  initCv();
  initSignature();
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();
