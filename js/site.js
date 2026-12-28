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
  addEventListener('load', () => setTimeout(() => show(false)));   // undo the browser's own jump to the hash

  // Which session matters most
  const first = () => {
    const [a, b, c] = ['q1', 'q2', 'q3'].map(i => $(i).checked);
    $('level').textContent = !a ? 'Session 1 matters most for you. Every reply depends on that sheet.'
      : !b ? 'Session 2 is your quickest win. Your information is already in order.'
      : !c ? 'Session 3 is where you’ll gain most.'
      : 'You already do most of this well. Try the demo first, because you may not need the course.';
  };
  $('checks').addEventListener('change', first);
  first();

  // Contact: writes a message, never stores or sends it
  $('form').addEventListener('submit', e => {
    e.preventDefault();
    const text = `Hello, I'm ${$('c-name').value.trim()}, a ${$('c-role').value} (${$('c-biz').value.trim()}). Please tell me about the next class.`;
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
