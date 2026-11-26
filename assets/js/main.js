// Chiude il menu mobile quando si sceglie una voce (anche per i link ad ancore)
const menu = document.getElementById('site-menu');
if (menu) {
  menu.addEventListener('click', (e) => {
    if (e.target.closest('a') && menu.matches(':popover-open')) menu.hidePopover();
  });
  // Se si passa a layout largo con il menu aperto, lo chiude
  matchMedia('(min-width: 1080px)').addEventListener('change', (e) => {
    if (e.matches && menu.matches(':popover-open')) menu.hidePopover();
  });
}

// Anno corrente nel footer
document.querySelectorAll('[data-year]').forEach((el) => (el.textContent = new Date().getFullYear()));

// Modulo contatti: compone una e-mail precompilata (sito statico, nessun backend).
// Per un invio diretto, impostare l'attributo data-endpoint (es. Formspree) sul <form>.
const form = document.getElementById('contact-form');
if (form) {
  const status = form.querySelector('.form-status');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const endpoint = form.dataset.endpoint;

    if (endpoint) {
      status.textContent = 'Invio in corso…';
      try {
        const res = await fetch(endpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
        if (!res.ok) throw new Error(res.statusText);
        form.reset();
        status.textContent = 'Grazie! Il messaggio è stato inviato, vi ricontatteremo a breve.';
      } catch {
        status.textContent = 'Invio non riuscito. Scriveteci a info@tecenergie.com o chiamate lo 030 8088470.';
      }
      return;
    }

    const subject = `Richiesta dal sito: ${data.get("settore") || "informazioni"}, ${data.get("ditta")}`;
    const body = [
      `Nome: ${data.get('nome')}`,
      `Ditta: ${data.get('ditta')}`,
      `E-mail: ${data.get('email')}`,
      `Telefono: ${data.get('telefono')}`,
      `Settore: ${data.get('settore')}`,
      '',
      data.get('messaggio'),
    ].join('\n');
    window.location.href = `mailto:info@tecenergie.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    status.textContent = 'Si è aperto il vostro programma di posta con il messaggio pronto da inviare.';
  });
}
