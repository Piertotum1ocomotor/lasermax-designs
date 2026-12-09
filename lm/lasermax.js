const booking = document.querySelector('[data-lm-book]');
if (booking) {
  const selector = booking.querySelector('[data-lm-zone]');
  const place = booking.querySelector('[data-lm-place]');
  const calendar = booking.querySelector('[data-lm-calendar]');
  const chat = booking.querySelector('[data-lm-chat]');
  const terms = booking.querySelector('[data-lm-terms]');
  const links = JSON.parse(booking.querySelector('[data-lm-links]').textContent);
  const requested = new URL(location.href).searchParams.get('zone');

  if (requested && Object.hasOwn(links, requested)) selector.value = requested;

  function refresh() {
    const zone = selector.value;
    const label = selector.selectedOptions[0].textContent.trim();
    calendar.href = links[zone]?.url || booking.dataset.calendar;
    terms.hidden = links[zone]?.prepay !== 'forbidden';
    terms.textContent = terms.hidden ? '' : 'В календаре для этой услуги онлайн-предоплата не предусмотрена.';
    const message = `Здравствуйте! Хочу записаться на первый визит в LaserMax ${booking.dataset.city}.`;
    chat.href = booking.dataset.telegram + '?text=' + encodeURIComponent(message + (zone ? ` Зона: ${label}.` : ''));
    const current = new URL(location.href);
    if (zone) current.searchParams.set('zone', zone);
    else current.searchParams.delete('zone');
    if (current.href !== location.href) history.replaceState(history.state, '', current);
    document.querySelectorAll('[data-keep-zone]').forEach(link => {
      const url = new URL(link.href);
      if (zone) url.searchParams.set('zone', zone);
      else url.searchParams.delete('zone');
      link.href = url;
    });
  }

  selector.addEventListener('change', refresh);
  place.addEventListener('change', () => {
    const branch = new URL(place.value, location.href);
    if (selector.value) branch.searchParams.set('zone', selector.value);
    location.href = branch;
  });
  refresh();
}

if (document.body.classList.contains('lm-inner')) {
  const menu = document.querySelector('.menu, .mobile-menu, .mobile-nav');
  if (menu) {
    menu.addEventListener('click', event => {
      if (event.target.closest('a')) menu.open = false;
    });
    document.addEventListener('keydown', event => {
      if (event.key !== 'Escape' || !menu.open) return;
      menu.open = false;
      menu.querySelector('summary').focus();
    });
  }
}
