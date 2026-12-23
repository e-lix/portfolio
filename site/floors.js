// Shows which floor you're on, and which way you're travelling. The links work without it.
const links = [...document.querySelectorAll('.panel a')];
const floors = links.map((a) => document.querySelector(a.getAttribute('href')));
let last = scrollY, waiting = false;
function update() {
  waiting = false;
  const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
  let i = atEnd ? floors.length - 1 : 0;
  if (!atEnd) floors.forEach((f, n) => { if (f.getBoundingClientRect().top < innerHeight * 0.4) i = n; });
  links.forEach((a, n) => (n === i ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
  document.getElementById('floor').textContent = floors.length - 1 - i;
  if (scrollY !== last) document.getElementById('arrow').textContent = i === floors.length - 1 || scrollY < last ? '▲' : '▼';
  if (scrollY <= 0) document.getElementById('arrow').textContent = '▼';
  last = scrollY;
}
addEventListener('scroll', () => { if (!waiting) { waiting = true; requestAnimationFrame(update); } }, { passive: true });
addEventListener('resize', update);
update();
