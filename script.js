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