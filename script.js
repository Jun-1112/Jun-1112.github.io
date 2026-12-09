// Highlight the current page in the header and fill the scroll bar.
const links = document.querySelectorAll('.nav-links a');
const sections = [...links].map(a => document.querySelector(a.getAttribute('href')));
const bar = document.querySelector('.scroll-progress span');

function onScroll() {
  const max = document.documentElement.scrollHeight - innerHeight;
  bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;

  const mark = scrollY + innerHeight * 0.35;
  let current = sections[0];
  sections.forEach(s => { if (s.offsetTop <= mark) current = s; });
  if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) {
    current = sections[sections.length - 1];
  }
  links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + current.id));
}
addEventListener('scroll', onScroll, { passive: true });
addEventListener('resize', onScroll);
onScroll();

// Show the headline frame's live size, like Figma does for a selected layer.
const sel = document.getElementById('selection');
const size = document.getElementById('sel-size');
new ResizeObserver(() => {
  size.textContent = `${Math.round(sel.offsetWidth)} × ${Math.round(sel.offsetHeight)}`;
}).observe(sel);
