const photos = {'hero': '1527529482837-4698179dc6ce', 'mental': '1573497019940-1c28c88b4f3e', 'family': '1519689680058-324335c77eba', 'event': '1511578314322-379afb476865', 'activity': '1517836357463-d25dfeac3438', 'news': '1559027615-cd4628902d4a', 'story': '1523580494863-6f3031224c94'};
const photo = key => `https://images.unsplash.com/photo-${photos[key]}?auto=format&fit=crop&w=800&q=80`;
// Community Wellbeing Hub prototype. All data is fictional.
const $ = (s, e = document) => e.querySelector(s);
const $$ = (s, e = document) => [...e.querySelectorAll(s)];
const esc = t => String(t).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* ---------- Data ---------- */
const services = [
  {id:1, name:'Talk It Through Counselling', cat:'Mental health', sum:'Free one-to-one counselling for anxiety and low mood.', how:'Phone or walk-in', lang:'Arabic, Polish, English', cost:'Free', detail:'Open to adults 18+. Self-referral. Your details stay confidential.'},
  {id:2, name:'Steady Steps Walking Group', cat:'Physical activity', sum:'Gentle weekly walks for all fitness levels.', how:'Just turn up', lang:'English', cost:'Free', detail:'Meet at the Hub Centre. Benches and rest stops on the route.'},
  {id:3, name:'Family Matters Drop-in', cat:'Family support', sum:'Advice on parenting, school worries and carer support.', how:'Walk-in or phone', lang:'English, Urdu', cost:'Free', detail:'Children welcome. Play area available.'},
  {id:4, name:'Mindful Mornings', cat:'Mental health', sum:'Short guided sessions to manage stress.', how:'Book online', lang:'English', cost:'Free', detail:'Online and in person. No experience needed.'},
  {id:5, name:'Chair Yoga', cat:'Physical activity', sum:'Seated stretching for strength and balance.', how:'Book online', lang:'English', cost:'£3 or free if on benefits', detail:'Suitable for older adults and limited mobility.'},
  {id:6, name:'Young Carers Club', cat:'Family support', sum:'A relaxed space for young carers aged 8–16.', how:'Phone', lang:'English', cost:'Free', detail:'Parent or guardian should call first.'}
];
const day = n => { const d = new Date(); d.setHours(0,0,0,0); d.setDate(d.getDate() + n); return d; };
const events = [
  {id:1, title:'Stress Less Workshop', off:2, time:'6:00pm', place:'Hub Centre', online:false, drop:false},
  {id:2, title:'Community Walk', off:4, time:'10:00am', place:'Riverside Park', online:false, drop:true},
  {id:3, title:'Mindful Mornings (online)', off:5, time:'9:30am', place:'Online', online:true, drop:false},
  {id:4, title:'Family Fun Afternoon', off:12, time:'2:00pm', place:'Hub Centre', online:false, drop:false},
  {id:5, title:'Chair Yoga Taster', off:15, time:'11:00am', place:'Library Hall', online:false, drop:false}
];
const stories = [
  ['Walking back to life','Stories','A fictional group of neighbours found friendship on Thursday walks.'],
  ['Hub opens its doors','News','The new Wellbeing Hub opens with free drop-in sessions.'],
  ['A parent finds support','Stories','One parent explains how the Family Matters drop-in helped.'],
  ['New online sessions','News','Mindful Mornings now runs online for people who cannot travel.'],
  ['Young carers have their say','Stories','Young carers shape the activities at their new club.'],
  ['Winter wellbeing tips','News','Simple ways to look after yourself when the days get shorter.']
];
const catImg = {'Mental health':'mental','Physical activity':'activity','Family support':'family'};
const fmt = d => d.toLocaleDateString('en-GB', {weekday:'short', day:'numeric', month:'short'});

/* ---------- Navigation (hash routing) ---------- */
const views = $$('[data-view]');
function show() {
  let v = location.hash.slice(1) || 'home';
  if (!views.some(s => s.dataset.view === v)) v = 'home';
  views.forEach(s => s.hidden = s.dataset.view !== v);
  $$('nav a').forEach(a => a.getAttribute('href') === '#' + v ? a.setAttribute('aria-current','page') : a.removeAttribute('aria-current'));
  $('nav').classList.remove('open'); $('.menu-btn').setAttribute('aria-expanded','false');
  document.title = v[0].toUpperCase() + v.slice(1) + ' | Community Wellbeing Hub';
  window.scrollTo(0, 0);
  $(`[data-view=${v}] h1`).focus(); // moves focus for keyboard and screen reader users
}
addEventListener('hashchange', show);
$('.menu-btn').onclick = e => { const o = $('nav').classList.toggle('open'); e.target.setAttribute('aria-expanded', o); };

/* ---------- Services: filter, search, save ---------- */
let svcCat = 'All', svcQ = '';
let saved = []; try { saved = JSON.parse(localStorage.getItem('saved') || '[]'); } catch (e) {}
const cats = ['All', ...new Set(services.map(s => s.cat))];
function chips(el, items, current, onPick) {
  el.innerHTML = items.map(c => `<button type="button" aria-pressed="${c === current}">${esc(c)}</button>`).join('');
  $$('button', el).forEach(b => b.onclick = () => onPick(b.textContent.replace('✓ ', '')));
}
function renderServices() {
  chips($('#svcFilters'), cats, svcCat, c => { svcCat = c; renderServices(); });
  const list = services.filter(s => (svcCat === 'All' || s.cat === svcCat) && (s.name + s.sum + s.cat).toLowerCase().includes(svcQ));
  $('#svcCount').innerHTML = list.length ? `${list.length} services shown. ${saved.length} saved.` :
    `No services match. <button class="btn btn-ghost" id="clr">Clear filters</button>`;
  $('#svcList').innerHTML = list.map(s => `<article class="card"><img class="pic" src="${photo(catImg[s.cat])}" onerror="this.onerror=null;this.src='images/${catImg[s.cat]}.svg'" alt="">
    <span class="tag">${esc(s.cat)}</span><h2>${esc(s.name)}</h2><p>${esc(s.sum)}</p>
    <p><strong>How to reach us:</strong> ${esc(s.how)}<br><strong>Languages:</strong> ${esc(s.lang)}<br><strong>Cost:</strong> ${esc(s.cost)}</p>
    <details><summary>More details</summary><p>${esc(s.detail)}</p></details>
    <div class="acts"><a class="btn" href="#contact">Contact about this</a>
    <button class="btn btn-ghost" data-save="${s.id}" aria-pressed="${saved.includes(s.id)}">${saved.includes(s.id) ? 'Saved' : 'Save for later'}</button></div></article>`).join('');
  $$('[data-save]').forEach(b => b.onclick = () => {
    const id = +b.dataset.save;
    saved = saved.includes(id) ? saved.filter(x => x !== id) : [...saved, id];
    try { localStorage.setItem('saved', JSON.stringify(saved)); } catch (e) {}
    renderServices();
  });
  const c = $('#clr'); if (c) c.onclick = () => { svcCat = 'All'; svcQ = ''; $('#q1').value = ''; renderServices(); };
}
$('#q1').oninput = e => { svcQ = e.target.value.toLowerCase(); renderServices(); };
$('#homeSearch').onsubmit = e => { e.preventDefault(); svcQ = $('#q0').value.toLowerCase(); $('#q1').value = $('#q0').value; svcCat = 'All'; renderServices(); location.hash = 'services'; };
$$('[data-filter]').forEach(a => a.addEventListener('click', () => { svcCat = a.dataset.filter; svcQ = ''; $('#q1').value = ''; renderServices(); }));

/* ---------- Events ---------- */
let evF = 'All events';
const evOpts = ['All events', 'This week', 'Online only'];
function renderEvents() {
  chips($('#evFilters'), evOpts, evF, c => { evF = c; renderEvents(); });
  const list = events.filter(e => evF === 'All events' || (evF === 'This week' && e.off <= 7) || (evF === 'Online only' && e.online));
  $('#evCount').textContent = `${list.length} events shown, in date order.`;
  $('#evList').innerHTML = list.length ? list.map(e => `<li><img class="thumb" src="${photo(e.online ? 'mental' : e.drop ? 'activity' : 'event')}" onerror="this.onerror=null;this.src='images/${e.online ? 'mental' : e.drop ? 'activity' : 'event'}.svg'" alt=""><span class="date">${fmt(day(e.off))}<br>${e.time}</span>
    <div><h2>${esc(e.title)}</h2><span>${esc(e.place)}${e.drop ? ' · Drop-in, no booking needed' : ''}</span></div>
    ${e.drop ? '' : `<a class="btn" href="#book" data-ev="${e.id}">Book a place</a>`}</li>`).join('') : '<li>No events match. Choose All events to see everything.</li>';
  $$('[data-ev]').forEach(a => a.addEventListener('click', () => { $('#be').value = a.dataset.ev; step = 0; showStep(); }));
}

/* ---------- Booking wizard ---------- */
let step = 0;
$('#be').innerHTML = '<option value="">Choose an event</option>' + events.filter(e => !e.drop).map(e => `<option value="${e.id}">${esc(e.title)}, ${fmt(day(e.off))}</option>`).join('');
function showStep() {
  $$('.step').forEach(s => s.hidden = +s.dataset.step !== step);
  $$('#steps li').forEach((li, i) => { li.className = i === step ? 'on' : i < step ? 'done' : ''; i === step ? li.setAttribute('aria-current','step') : li.removeAttribute('aria-current'); });
  $('#bBack').hidden = step === 0;
  $('#bNext').textContent = step === 2 ? 'Confirm booking' : 'Next';
  $('#bErr').textContent = ''; $('#bDone').hidden = true; $('#bookForm').hidden = false;
  if (step === 2) $('#review').innerHTML = `<dt>Name</dt><dd>${esc($('#bn').value)}</dd><dt>Contact</dt><dd>${esc($('#bc').value)}</dd><dt>Event</dt><dd>${esc($('#be').selectedOptions[0].text)}</dd><dt>Support needs</dt><dd>${esc($('#bs').value || 'None')}</dd>`;
}
function check(id, msg) { const f = $(id); const bad = !f.value.trim(); f.setAttribute('aria-invalid', bad); if (bad) { $('#bErr').textContent = msg; f.focus(); } return !bad; }
$('#bBack').onclick = () => { step--; showStep(); };
$('#bookForm').onsubmit = e => {
  e.preventDefault();
  if (step === 0 && !(check('#bn', 'Enter your name.') && check('#bc', 'Enter an email or phone number so we can confirm your place.'))) return;
  if (step === 1 && !check('#be', 'Choose an event to continue.')) return;
  if (step < 2) { step++; showStep(); return; }
  $('#bookForm').hidden = true;
  $('#bDone').hidden = false;
  $('#bDone').innerHTML = `<div class="ok"><h2>Your place is booked</h2><p>Reference HUB-${Math.floor(1000 + Math.random() * 9000)}. This is a simulated booking, so no confirmation was sent.</p><a class="btn" href="#events">Back to events</a></div>`;
  $('#bookForm').reset();
};

/* ---------- News ---------- */
let shown = 3;
function renderNews() {
  $('#newsList').innerHTML = stories.slice(0, shown).map(s => `<article class="card"><img class="pic" src="${photo(s[1] === 'News' ? 'news' : 'story')}" onerror="this.onerror=null;this.src='images/${s[1] === 'News' ? 'news' : 'story'}.svg'" alt=""><span class="tag">${s[1]}</span><h2>${esc(s[0])}</h2><p>${esc(s[2])}</p></article>`).join('');
  $('#more').hidden = shown >= stories.length;
}
$('#more').onclick = () => { shown += 3; renderNews(); };

/* ---------- Contact ---------- */
$('#cForm').onsubmit = e => {
  e.preventDefault();
  const bad = ['#cn', '#cm'].find(id => !$(id).value.trim());
  if (bad) { $('#cErr').textContent = bad === '#cn' ? 'Enter your name.' : 'Tell us how we can help.'; $(bad).focus(); return; }
  $('#cErr').textContent = ''; $('#cOk').hidden = false; e.target.reset();
};

renderServices(); renderEvents(); renderNews(); showStep(); show();