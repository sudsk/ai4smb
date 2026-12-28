const $ = id => document.getElementById(id);
const el = (tag, cls, text) => {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text != null) n.textContent = text;
  return n;
};
const store = {
  get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
};
async function copyText(text, button) {
  try { await navigator.clipboard.writeText(text); button.textContent = 'Copied'; }
  catch { button.textContent = 'Select the text to copy'; }
}

{
  document.querySelectorAll('[data-c]').forEach(n => { if (SITE[n.dataset.c]) n.textContent = SITE[n.dataset.c]; });
  document.title = SITE.name;
  $('preview').hidden = $('closed').hidden = !SITE.preview;
  $('form').hidden = SITE.preview;

  // Views: one section shows at a time, chosen by the address hash
  const views = [...document.querySelectorAll('.view')];
  let current = 'home';
  const show = first => {
    let h = location.hash.slice(1);
    if (h.startsWith('for-')) h = 'demo';      // #for-bakery opens the demo for that trade
    if (h === 'main') return;
    if (views.some(v => v.id === h) || !h) current = h || 'home';
    views.forEach(v => { v.hidden = v.id !== current; });
    document.querySelectorAll('nav a').forEach(a => {
      if (a.hash === '#' + current) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    if (h === 'contact') $('contact').scrollIntoView();
    else if (!first || h) scrollTo(0, 0);
  };
  addEventListener('hashchange', () => show(false));
  show(true);

  // Starting level
  const level = () => {
    const [a, b, c] = ['q1', 'q2', 'q3'].map(i => $(i).checked);
    const l = !a ? 1 : !b ? 2 : 3;
    $('level').textContent = !a ? 'Start at Level 1. We’ll get your information in order first.'
      : !b ? 'Start at Level 2. Your information is ready, so we go straight to enquiry replies.'
      : !c ? 'Start at Level 3. Payment collection is where you’ll gain most.'
      : 'You may only need Level 3, session 4. Tell us on the call, and we’ll say so if the programme isn’t worth it for you.';
    document.querySelectorAll('#sessions article').forEach(n => n.classList.toggle('done', +n.dataset.l < l));
  };
  $('checks').addEventListener('change', level);
  level();

  // Contact: writes a message, never stores or sends it
  $('form').addEventListener('submit', e => {
    e.preventDefault();
    const text = `Hello, I'm ${$('c-name').value.trim()} from ${$('c-biz').value.trim()}. I'd like a 15-minute call. What takes most of my time: ${$('c-help').value.toLowerCase()}.`;
    const out = $('out');
    out.replaceChildren(el('p', 'msg', text));
    if (SITE.whatsapp) {
      const a = el('a', 'btn', 'Open in WhatsApp');
      a.href = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
      a.target = '_blank'; a.rel = 'noopener';
      out.append(a);
    } else {
      const b = el('button', 'small', 'Copy message');
      b.type = 'button';
      b.onclick = () => copyText(text, b);
      out.append(b, el('p', 'hint', 'Our WhatsApp number will be added here soon.'));
    }
  });
}
