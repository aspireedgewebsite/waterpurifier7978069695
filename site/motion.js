const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const revealGroups = [
  '.strip > .it',
  '.about > *',
  '.cta .row > *',
  '.panel > h2, .panel > p',
  '.cards3 > *',
  '.steps > *, .steps li',
  '.service-faq > *',
  '.sub .row > *',
  '.svc > *',
  '.bar > *',
  '.blue-band h2, .blue-band .card',
  '.contact-hero p',
  '.contact-layout > *',
  '.fgrid > *, .copy',
];

if ('IntersectionObserver' in window && !reducedMotion.matches) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    }
  });

  for (const selector of revealGroups) {
    document.querySelectorAll(selector).forEach((element, index) => {
      element.style.setProperty('--reveal-delay', Math.min(index, 3) * 65 + 'ms');
      observer.observe(element);
    });
  }
}

const menuButton = document.querySelector('.burger');
const navigation = document.getElementById('site-nav');

function setMenuOpen(open) {
  navigation.classList.toggle('open', open);
  menuButton.setAttribute('aria-expanded', String(open));
}

menuButton.addEventListener('click', () => {
  setMenuOpen(menuButton.getAttribute('aria-expanded') === 'false');
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
    setMenuOpen(false);
    menuButton.focus();
  }
});
window.matchMedia('(max-width: 820px)').addEventListener('change', () => setMenuOpen(false));
