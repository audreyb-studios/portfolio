// Reveal each .rv frame as it scrolls into view; siblings in a row stagger slightly.
{
  document.querySelectorAll('.row').forEach(row => {
    [...row.children].forEach((el, i) => el.style.setProperty('--d', (i * 0.12) + 's'));
  });
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in');
    io.unobserve(e.target);
  }), { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.rv').forEach(el => io.observe(el));
}
