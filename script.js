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