// Sample demo: scripted templates and made-up customers. Nothing is sent.
const TRADES = {
  boutique: { label: 'Boutique or tailor', name: 'Meera Boutique', item: 'Blouse stitching', price: '850', time: 'Mon to Sat, 11 am to 8 pm',
    ask: 'Hi, how much for blouse stitching? When can I come for measurements?', dues: [['Mrs Sharma', 1700, 4], ['Ms Gowda', 850, 9], ['Mrs Khan', 2550, 16]], who: 'Lakshmi', about: 'your silk blouse' },
  bakery: { label: 'Home bakery', name: 'Nisha Bakes', item: 'Chocolate cake (1 kg)', price: '1100', time: 'Tue to Sun, 10 am to 7 pm',
    ask: 'Hello, what does a 1 kg chocolate cake cost? When can I collect it?', dues: [['Mr Rao', 1100, 2], ['Ms Fernandes', 2200, 6], ['Mrs Iyer', 1500, 11]], who: 'Priya', about: 'your birthday cake' },
  salon: { label: 'Salon', name: 'Glow Salon', item: 'Haircut and blow-dry', price: '600', time: 'Every day, 10 am to 8 pm',
    ask: 'Hi, how much is a haircut and blow-dry? Are you open in the evening?', dues: [['Ms Reddy', 1200, 3], ['Mrs Das', 600, 8], ['Ms Thomas', 3500, 14]], who: 'Divya', about: 'your Saturday appointment' },
  repair: { label: 'Repair service', name: 'QuickFix Services', item: 'AC service', price: '700', time: 'Mon to Sat, 9 am to 6 pm',
    ask: 'What do you charge for AC service? When can someone come?', dues: [['Mr Kumar', 700, 5], ['Mrs Patil', 2400, 10], ['Mr Joseph', 1400, 18]], who: 'Arun', about: 'your AC repair' },
  tuition: { label: 'Tuition centre', name: 'Sunrise Tuitions', item: 'Class 10 maths (monthly)', price: '2500', time: 'Mon, Wed, Fri, 6 to 7:30 pm',
    ask: 'Hi, what are the fees for Class 10 maths? Any evening batch?', dues: [['Mrs Sharma', 2500, 4], ['Mr Gowda', 2500, 9], ['Mrs Khan', 5000, 16]], who: 'Mr Nair', about: 'the maths progress report' },
  tiffin: { label: 'Tiffin or catering', name: 'Annapurna Tiffins', item: 'Veg lunch tiffin (monthly)', price: '3200', time: 'Mon to Sat, 12 to 1:30 pm delivery',
    ask: 'Hi, how much is a monthly veg lunch tiffin? What time do you deliver?', dues: [['Mr Verma', 3200, 3], ['Ms Pillai', 1600, 7], ['Mr Bose', 3200, 12]], who: 'Sanjay', about: 'your office lunch order' },
  fitness: { label: 'Yoga or fitness', name: 'Prana Yoga Studio', item: 'Yoga classes (monthly)', price: '1800', time: 'Mon to Fri, 6:30 am and 6:30 pm',
    ask: 'Hello, what are the monthly yoga fees? Do you have a morning class?', dues: [['Mrs Menon', 1800, 5], ['Mr Shetty', 1800, 9], ['Ms Jain', 3600, 15]], who: 'Kavya', about: 'your membership card' },
  photo: { label: 'Photographer', name: 'Lumen Studio', item: 'Family photo shoot', price: '4500', time: 'Tue to Sun, 10 am to 6 pm',
    ask: 'Hi, what do you charge for a family photo shoot? Which days are you free?', dues: [['Mr Hegde', 4500, 4], ['Mrs Roy', 9000, 10], ['Ms Ali', 2500, 17]], who: 'Rohit', about: 'your photo album' }
};
{
  const preset = t => ({ trade: t, name: TRADES[t].name, item: TRADES[t].item, price: TRADES[t].price, time: TRADES[t].time });
  const S = { ...preset('boutique'), lang: 'en', ...(store.get('demo-v2') || {}) };
  if (!Object.hasOwn(TRADES, S.trade)) S.trade = 'boutique';
  const T = () => TRADES[S.trade];
  const fields = { 'd-trade': 'trade', 'd-name': 'name', 'd-item': 'item', 'd-price': 'price', 'd-time': 'time', 'd-lang': 'lang' };
  const rupees = n => '₹' + (Number(String(n).replace(/\D/g, '')) || 0).toLocaleString('en-IN');

  const asks = [
    { q: 'Price and timings?', p: () => T().ask, a: {
      en: () => `Hello! ${S.item}: ${rupees(S.price)}. Timings: ${S.time}. Would you like me to book it for you?`,
      hi: () => `नमस्ते! ${S.item}: ${rupees(S.price)}। समय: ${S.time}। क्या आपके लिए बुक कर दें?`,
      kn: () => `ನಮಸ್ಕಾರ! ${S.item}: ${rupees(S.price)}. ಸಮಯ: ${S.time}. ನಿಮಗಾಗಿ ಬುಕ್ ಮಾಡಬೇಕೇ?` } },
    { q: 'How do I pay?', p: () => 'How can I pay? Is UPI okay?', a: {
      en: () => `Yes, UPI is fine, and so is cash. The amount is ${rupees(S.price)}. Please send a screenshot once it’s done.`,
      hi: () => `जी हाँ, UPI या नकद, दोनों चलेंगे। राशि ${rupees(S.price)} है। भुगतान के बाद कृपया स्क्रीनशॉट भेज दें।`,
      kn: () => `ಹೌದು, UPI ಅಥವಾ ನಗದು ಎರಡೂ ಆಗುತ್ತದೆ. ಮೊತ್ತ ${rupees(S.price)}. ಪಾವತಿಸಿದ ನಂತರ ದಯವಿಟ್ಟು ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ಕಳುಹಿಸಿ.` } },
    { q: 'Any discount?', p: () => 'That’s a bit high. Any discount?', a: {
      en: () => `I understand. The price is ${rupees(S.price)}. Let me check with the owner and get back to you today.`,
      hi: () => `हम समझ सकते हैं। कीमत ${rupees(S.price)} है। मालिक से पूछकर आज ही आपको बताते हैं।`,
      kn: () => `ಅರ್ಥವಾಯಿತು. ಬೆಲೆ ${rupees(S.price)}. ಮಾಲೀಕರನ್ನು ಕೇಳಿ ಇಂದೇ ನಿಮಗೆ ತಿಳಿಸುತ್ತೇವೆ.` }, note: 'Discounts are your decision, so the draft makes no offer.' }
  ];
  const remind = ([p, amt]) => ({
    en: `Hello ${p}, a gentle reminder that ${rupees(amt)} is pending. Please pay when convenient. If you have already paid, please ignore this message.\n${S.name}`,
    hi: `नमस्ते ${p}, आपकी ${rupees(amt)} की राशि बाकी है। कृपया सुविधा अनुसार भुगतान करें। यदि आप भुगतान कर चुके हैं, तो इस संदेश को अनदेखा करें।\n${S.name}`,
    kn: `ನಮಸ್ಕಾರ ${p}, ನಿಮ್ಮ ${rupees(amt)} ಪಾವತಿ ಬಾಕಿ ಇದೆ. ದಯವಿಟ್ಟು ಅನುಕೂಲವಾದಾಗ ಪಾವತಿಸಿ. ಈಗಾಗಲೇ ಪಾವತಿಸಿದ್ದರೆ ಈ ಸಂದೇಶವನ್ನು ನಿರ್ಲಕ್ಷಿಸಿ.\n${S.name}`
  })[S.lang];
  const news = {
    en: ['Good news, it’s ready. Our timings are {t}.', 'We’re sorry, this is running one day late. We’ll message you as soon as it’s ready.', 'We’d like to check one detail with you. When is a good time to call?'],
    hi: ['अच्छी खबर, यह तैयार है। हमारा समय: {t}।', 'क्षमा करें, इसमें एक दिन की देरी होगी। तैयार होते ही हम आपको संदेश भेजेंगे।', 'हमें आपसे एक बात पूछनी है। फ़ोन करने का सही समय क्या रहेगा?'],
    kn: ['ಒಳ್ಳೆಯ ಸುದ್ದಿ, ಇದು ಸಿದ್ಧವಾಗಿದೆ. ನಮ್ಮ ಸಮಯ: {t}.', 'ಕ್ಷಮಿಸಿ, ಇದು ಒಂದು ದಿನ ತಡವಾಗುತ್ತದೆ. ಸಿದ್ಧವಾದ ಕೂಡಲೇ ನಿಮಗೆ ಸಂದೇಶ ಕಳುಹಿಸುತ್ತೇವೆ.', 'ನಿಮ್ಮೊಂದಿಗೆ ಒಂದು ವಿವರ ಖಚಿತಪಡಿಸಬೇಕು. ಯಾವಾಗ ಕರೆ ಮಾಡಬಹುದು?']
  };
  const report = (n, about, k) => {
    const hi = { en: 'Hello', hi: 'नमस्ते', kn: 'ನಮಸ್ಕಾರ' }[S.lang], re = { hi: 'विषय:', kn: 'ವಿಷಯ:' }[S.lang];
    const dot = S.lang === 'hi' ? '।' : '.';
    return `${hi} ${n}${S.lang === 'en' ? ', this is about ' + about : `, ${re} ${about}`}${dot} ${news[S.lang][k].replace('{t}', () => S.time)}\n${S.name}`;
  };

  let chat, sent, updated;
  const approve = (label, done, fn) => {
    const b = el('button', 'small go', done ? 'Approved (sample)' : label);
    b.type = 'button'; b.disabled = done; b.onclick = fn;
    return b;
  };

  const drawChat = () => {
    const log = $('log');
    log.replaceChildren();
    chat.forEach(c => {
      const a = asks[c.i];
      log.append(el('div', 'msg', c.p || a.p()));
      const d = el('div', 'msg us' + (c.ok ? '' : ' draft'), c.text || a.a[S.lang]());
      if (!c.ok && a.note) d.append(el('small', '', a.note));
      log.append(d);
      if (!c.ok) {
        const b = approve('Approve reply', false, () => { c.p = a.p(); c.text = a.a[S.lang](); c.ok = true; drawChat(); });
        b.style.alignSelf = 'flex-end';
        log.append(b);
      }
    });
    log.scrollTop = log.scrollHeight;
  };
  const drawFees = () => {
    const paid = sent.filter(Boolean).length;
    const dues = T().dues, total = dues.reduce((n, d) => n + d[1], 0);
    $('fees').replaceChildren(el('p', '', `${dues.length} payments due, ${rupees(total)} in total. ${paid} reminder${paid === 1 ? '' : 's'} approved.`),
      ...dues.map((d, i) => {
        const box = el('div', 'due'), row = el('div', 'row'), who = el('p');
        who.append(el('b', '', d[0]), document.createElement('br'), `${rupees(d[1])}, ${d[2]} days late`);
        row.append(who);
        if (sent[i]) row.append(approve('', true));
        else {
          const b = el('button', 'small', openFee === i ? 'Hide' : 'Draft reminder');
          b.type = 'button'; b.onclick = () => { openFee = openFee === i ? -1 : i; drawFees(); };
          row.append(b);
        }
        box.append(row);
        if (openFee === i && !sent[i]) box.append(el('div', 'msg', remind(d)), approve('Approve reminder', false, () => { sent[i] = true; openFee = -1; drawFees(); }));
        return box;
      }));
  };
  const drawUpdate = () => $('update').replaceChildren(
    el('div', 'msg', report($('u-name').value.trim(), $('u-about').value.trim() || 'your order', +$('u-state').value)),
    approve('Approve update', updated, () => { updated = true; drawUpdate(); }));
  let openFee;
  const draw = () => { drawChat(); drawFees(); drawUpdate(); };
  const fill = () => Object.entries(fields).forEach(([id, k]) => { $(id).value = S[k]; });
  const fresh = () => { chat = [{ i: 0 }]; sent = []; updated = false; openFee = 0; $('u-name').value = T().who; $('u-about').value = T().about; $('u-state').value = '0'; };
  const setTrade = t => { Object.assign(S, preset(t)); store.set('demo-v2', S); fill(); fresh(); draw(); };
  Object.entries(TRADES).forEach(([id, t]) => {
    const o = el('option', '', t.label); o.value = id; $('d-trade').append(o);
    const a = el('a', '', t.label); a.href = '#for-' + id; $('trades').append(a);
  });

  $('chips').append(...asks.map((a, i) => {
    const b = el('button', 'small', a.q);
    b.type = 'button'; b.onclick = () => { chat.push({ i }); drawChat(); };
    return b;
  }));
  $('setup').addEventListener('submit', e => e.preventDefault());
  $('setup').addEventListener('input', e => {
    const k = fields[e.target.id];
    if (!k) return;
    if (k === 'trade') return setTrade(e.target.value);
    S[k] = e.target.value; store.set('demo-v2', S); draw();
  });
  $('d-reset').onclick = () => setTrade(S.trade);
  ['u-name', 'u-about', 'u-state'].forEach(id => $(id).addEventListener('input', () => { updated = false; drawUpdate(); }));

  const tabs = [...document.querySelectorAll('.tabs button')];
  const pick = t => tabs.forEach(x => {
    x.setAttribute('aria-selected', x === t); x.tabIndex = x === t ? 0 : -1;
    $(x.getAttribute('aria-controls')).hidden = x !== t;
  });
  tabs.forEach((t, i) => {
    t.onclick = () => pick(t);
    t.onkeydown = e => {
      const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (d) { const n = tabs[(i + d + tabs.length) % tabs.length]; pick(n); n.focus(); }
    };
  });
  pick(tabs[0]);
  fill(); fresh(); draw();
  const fromLink = () => {
    const t = location.hash.slice(5);
    if (location.hash.startsWith('#for-') && Object.hasOwn(TRADES, t)) setTrade(t);
  };
  addEventListener('hashchange', fromLink);
  fromLink();
}
