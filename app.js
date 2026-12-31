(() => {
  'use strict';

  const WHATSAPP_NUMBER = '905322144530';
  const orderNote = document.getElementById('order-note');
  const whatsappLink = document.getElementById('whatsapp-link');
  const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
  const menuRows = Array.from(document.querySelectorAll('.menu-row'));

  function updateWhatsAppHref() {
    if (!whatsappLink) return;
    const note = orderNote ? orderNote.value.trim() : '';
    const message = note
      ? `Merhaba Rosemolina Patisserie, ${note}`
      : 'Merhaba Rosemolina Patisserie, güncel menü ve bilgi için yazıyorum.';
    whatsappLink.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  }

  function applyFilter(category) {
    for (const btn of filterButtons) {
      btn.setAttribute('aria-pressed', String(btn.dataset.filter === category));
    }
    for (const row of menuRows) {
      const match = category === 'all' || row.dataset.category === category;
      row.hidden = !match;
    }
  }

  for (const btn of filterButtons) {
    btn.addEventListener('click', () => {
      applyFilter(btn.dataset.filter);
    });
  }

  if (orderNote) {
    orderNote.addEventListener('input', updateWhatsAppHref);
  }

  applyFilter('tost');
  updateWhatsAppHref();
})();
