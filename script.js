(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // Mobile menu
  const btn = $('.menu-btn'), nav = $('#nav');
  btn.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
  });
  $$('#nav a').forEach(a => a.addEventListener('click', () => {
    nav.classList.remove('open'); btn.setAttribute('aria-expanded', 'false');
  }));

  // Toast
  const toast = $('.toast'); let t;
  function say(msg) {
    toast.textContent = msg; toast.classList.add('show');
    clearTimeout(t); t = setTimeout(() => toast.classList.remove('show'), 2400);
  }

  // Add to bag (demo)
  let count = 0;
  $$('.add').forEach(b => b.addEventListener('click', () => {
    count++; say(b.dataset.name + ' added to bag (' + count + ' item' + (count > 1 ? 's' : '') + ')');
  }));

  // Preselect service in form
  const select = $('#service');
  $$('[data-service]').forEach(a => a.addEventListener('click', () => {
    const match = [...select.options].find(o => o.text.startsWith(a.dataset.service));
    if (match) select.value = match.text;
  }));

  // Form validation
  const form = $('#booking'), status = $('.form-status');
  const rules = {
    name: v => v.trim().length < 2 ? 'Enter your full name.' : '',
    email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? '' : 'Enter a valid email address.',
    service: v => v ? '' : 'Choose a service.'
  };
  function check(field) {
    const msg = rules[field.name](field.value);
    $('.err[data-for="' + field.name + '"]').textContent = msg;
    field.classList.toggle('invalid', !!msg);
    field.setAttribute('aria-invalid', !!msg);
    return !msg;
  }
  Object.keys(rules).forEach(n => form.elements[n].addEventListener('blur', e => check(e.target)));
  form.addEventListener('submit', e => {
    e.preventDefault();
    const ok = Object.keys(rules).map(n => check(form.elements[n])).every(Boolean);
    if (!ok) { status.textContent = ''; const f = $('.invalid', form); f && f.focus(); return; }
    // Demo only: connect to your backend or a form service here.
    status.textContent = 'Thank you, ' + form.elements.name.value.trim().split(' ')[0] + '. We\'ll email you within one business day.';
    form.reset();
  });

  $('#year').textContent = new Date().getFullYear();
})();
