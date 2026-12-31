const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];

// Navigation
const nav = $('#nav'), burger = $('#burger');
const setMenu = open => {
  nav.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', open);
};
burger.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
$$('#links a').forEach(a => a.addEventListener('click', () => setMenu(false)));
addEventListener('keydown', e => e.key === 'Escape' && setMenu(false));
const onScroll = () => nav.classList.toggle('solid', scrollY > 40);
addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Reveal on scroll
const io = new IntersectionObserver(entries => entries.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add('in');
  io.unobserve(e.target);
}), { threshold: 0.12 });
$$('.reveal').forEach(el => io.observe(el));

// Menu tabs (click and arrow keys)
const tabs = $$('[role="tab"]');
const select = tab => tabs.forEach(t => {
  const on = t === tab;
  t.setAttribute('aria-selected', on);
  t.tabIndex = on ? 0 : -1;
  document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
});
tabs.forEach((t, i) => {
  t.addEventListener('click', () => select(t));
  t.addEventListener('keydown', e => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    const next = tabs[(i + step + tabs.length) % tabs.length];
    select(next);
    next.focus();
  });
});

// Gallery lightbox
const box = $('#lightbox');
$$('.tile').forEach(tile => tile.addEventListener('click', () => {
  const src = $('img', tile), big = $('img', box);
  big.src = src.src;
  big.alt = src.alt;
  box.showModal();
}));
box.addEventListener('click', e => e.target.tagName !== 'IMG' && box.close());

// Reservation form (demo only: nothing is sent)
const form = $('#form'), msg = $('#msg');
const now = new Date();
form.date.min = new Date(now - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
form.addEventListener('submit', e => {
  e.preventDefault();
  const field = form.elements.name, name = field.value.trim();
  if (!name) { field.value = ''; msg.textContent = 'Please type your name.'; field.reportValidity(); return; }
  msg.textContent = `Thank you, ${name}. This is a demo, so no booking has been sent.`;
  form.reset();
});

$('#year').textContent = now.getFullYear();
