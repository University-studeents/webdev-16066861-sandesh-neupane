const photos = {'hero': '1527529482837-4698179dc6ce', 'mental': '1573497019940-1c28c88b4f3e', 'family': '1519689680058-324335c77eba', 'event': '1511578314322-379afb476865', 'activity': '1517836357463-d25dfeac3438', 'news': '1559027615-cd4628902d4a', 'story': '1523580494863-6f3031224c94'};
const photo = key => `https://images.unsplash.com/photo-${photos[key]}?auto=format&fit=crop&w=800&q=80`;
// Community Wellbeing Hub prototype. All data is fictional.
const $ = (s, e = document) => e.querySelector(s);
const $$ = (s, e = document) => [...e.querySelectorAll(s)];