'use strict';
const area = document.querySelector('[data-guest-post]');
if (area && /^[a-z0-9][a-z0-9-]{0,89}$/.test(area.dataset.guestPost)) {
  const list = area.querySelector('ol');
  const form = area.querySelector('form');
  const status = area.querySelector('[role="status"]');
  const button = form.querySelector('button');
  const endpoint = 'https://kommentare.raspi0.blog/kommentar-api/' + encodeURIComponent(area.dataset.guestPost);

  async function request(options = {}) {
    return fetch(endpoint, { credentials: 'omit', signal: AbortSignal.timeout(10000), ...options });
  }
  async function load() {
    status.textContent = 'Kommentare werden geladen …';
    try {
      const r = await request();
      if (!r.ok) throw new Error();
      const items = await r.json();
      if (!Array.isArray(items)) throw new Error();
      for (const item of items) {
        const li = document.createElement('li');
        const name = document.createElement('strong');
        const body = document.createElement('p');
        name.textContent = item.name;
        body.textContent = item.body;
        li.append(name, body);
        list.append(li);
      }
      status.textContent = items.length ? '' : 'Noch keine freigegebenen Kommentare.';
      form.hidden = false;
    } catch {
      status.textContent = 'Der Kommentardienst ist gerade nicht erreichbar. Bitte versuche es später erneut.';
    }
  }
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (button.disabled) return;
    button.disabled = true;
    try {
      const r = await request({ method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form))) });
      if (r.status !== 202) {
        const data = await r.json().catch(() => ({}));
        status.textContent = typeof data.error === 'string' ? data.error : 'Senden fehlgeschlagen. Dein Text bleibt im Formular.';
        return;
      }
      form.reset();
      status.textContent = 'Danke! Dein Kommentar wartet auf Freigabe.';
    } catch {
      status.textContent = 'Senden nicht möglich. Dein Text bleibt im Formular.';
    } finally { button.disabled = false; }
  });
  load();
}

