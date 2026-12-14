// Give the sticky navbar a soft shadow once the page has scrolled.
{
  const nav = document.querySelector('.site-nav');
  if (nav) {
    const set = () => nav.classList.toggle('scrolled', scrollY > 4);
    addEventListener('scroll', set, { passive: true });
    set();
  }
}
