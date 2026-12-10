// Переключение страниц без перезагрузки: #/nopole, #/college, #/hall
const ROUTES = ['nopole', 'college', 'hall'];
function currentRoute() {
  const m = location.hash.match(/^#\/(\w+)/);
  return m && ROUTES.includes(m[1]) ? m[1] : ROUTES[0];
}
function show(scrollTop) {
  const r = currentRoute();
  document.querySelectorAll('.page').forEach(p => p.classList.toggle('on', p.id === 'page-' + r));
  document.querySelectorAll('[data-route]').forEach(a => {
    const on = a.dataset.route === r;
    a.classList.toggle('active', on);
    if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  });
  document.title = document.getElementById('page-' + r).dataset.title + ' — Музей НГАЭК';
  if (scrollTop) window.scrollTo(0, 0);
}
// Высота шапки -> --hh, чтобы подменю прилегало к ней без зазора
const bar = document.querySelector('.top');
function setHeaderHeight() {
  document.documentElement.style.setProperty('--hh', bar.getBoundingClientRect().height + 'px');
}
setHeaderHeight();
window.addEventListener('resize', setHeaderHeight);
window.addEventListener('load', setHeaderHeight);
if (document.fonts && document.fonts.ready) document.fonts.ready.then(setHeaderHeight);
if (window.ResizeObserver) new ResizeObserver(setHeaderHeight).observe(bar);

window.addEventListener('hashchange', () => show(true));
show(false);

// Переходы к разделам внутри страницы
document.addEventListener('click', e => {
  const b = e.target.closest('[data-go]');
  if (!b) return;
  const el = document.getElementById(b.dataset.go);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
});

// Увеличение фотографий
const box = document.createElement('dialog');
box.innerHTML = '<img alt=""><p></p>';
document.body.append(box);
box.addEventListener('click', () => box.close());
document.addEventListener('click', e => {
  const a = e.target.closest('a.zoom');
  if (!a || !box.showModal) return;
  e.preventDefault();
  const img = box.querySelector('img');
  img.src = a.getAttribute('href');
  img.alt = a.dataset.cap;
  box.querySelector('p').textContent = a.dataset.cap;
  box.showModal();
});
