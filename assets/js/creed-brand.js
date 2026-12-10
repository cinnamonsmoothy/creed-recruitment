(function () {
  window.CreedConfigureContacts = function (root) {
    const config = window.CREED_CONFIG || {};
    root.querySelectorAll('[data-contact]').forEach(function (link) {
      const kind = link.dataset.contact;
      const value = config[kind];
      if (!value || !['email', 'phone', 'whatsapp'].includes(kind)) return;
      const display = config[kind + 'Display'] || value;
      if (kind === 'email') {
        link.href = 'mailto:' + value + (link.dataset.subject ? '?' + link.dataset.subject : '');
      } else if (kind === 'phone') {
        link.href = 'tel:' + value.replace(/[^+\d]/g, '');
      } else {
        link.href = 'https://wa.me/' + value.replace(/\D/g, '');
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
      }
      link.hidden = false;
      link.querySelectorAll('[data-contact-value], strong').forEach(function (label) {
        if (label.hasAttribute('data-contact-value') || /to be confirmed/i.test(label.textContent)) label.textContent = display;
      });
      if (!link.children.length && /to be confirmed/i.test(link.textContent)) link.textContent = display;
    });
  };

  let whatsapp = document.querySelector('.whatsapp-float');
  if (!whatsapp) {
    whatsapp = document.createElement('a');
    whatsapp.className = 'whatsapp-float';
    whatsapp.dataset.contact = 'whatsapp';
    whatsapp.href = '#contact';
    whatsapp.setAttribute('aria-label', 'Chat with Creed on WhatsApp');
    whatsapp.innerHTML = '<svg aria-hidden="true" viewBox="0 0 32 32"><path fill="currentColor" d="M16.03 3.2A12.7 12.7 0 0 0 5.25 22.62L3.4 29.4l6.94-1.82A12.7 12.7 0 1 0 16.03 3.2Zm0 22.97c-1.97 0-3.9-.53-5.57-1.52l-.4-.24-4.12 1.08 1.1-4.01-.26-.41a10.25 10.25 0 1 1 9.25 5.1Zm5.62-7.68c-.31-.15-1.82-.9-2.1-1-.28-.1-.49-.15-.69.16-.2.3-.8 1-.98 1.2-.18.2-.36.23-.67.08-.3-.16-1.3-.48-2.47-1.53a9.27 9.27 0 0 1-1.71-2.13c-.18-.31-.02-.48.13-.63.14-.14.31-.36.46-.54.15-.18.2-.3.31-.51.1-.2.05-.39-.03-.54-.08-.16-.69-1.67-.95-2.29-.25-.6-.5-.52-.69-.53h-.59c-.2 0-.54.08-.82.39-.28.3-1.08 1.05-1.08 2.57 0 1.51 1.1 2.98 1.26 3.18.15.2 2.17 3.31 5.25 4.64.73.32 1.3.5 1.75.64.74.23 1.4.2 1.93.12.59-.09 1.82-.75 2.08-1.47.26-.72.26-1.34.18-1.47-.08-.13-.28-.2-.59-.36Z"/></svg><span>WhatsApp us</span>';
    document.body.appendChild(whatsapp);
  }
  whatsapp.hidden = false;
  window.CreedConfigureContacts(document);
  document.querySelectorAll('[data-site-header]').forEach(function (header) {
    if (header.shadowRoot) window.CreedConfigureContacts(header.shadowRoot);
  });
})();