'use strict';

const panel = document.querySelector('.comments[data-issue]');
if (panel && /^[1-9][0-9]*$/.test(panel.dataset.issue)) {
  const details = panel.querySelector('details');
  const status = details.querySelector('[role="status"]');
  const list = details.querySelector('ol');
  let loaded = false;
  let loading = false;
  details.addEventListener('toggle', async () => {
    if (!details.open || loaded || loading) return;
    loading = true;
    status.textContent = 'Kommentare werden geladen …';
    try {
      const url = 'https://api.github.com/repos/BugDevelopments/laborbuch-null/issues/'
        + panel.dataset.issue + '/comments?per_page=20';
      const response = await fetch(url, { credentials: 'omit', signal: AbortSignal.timeout(8000) });
      if (!response.ok) throw new Error('GitHub API ' + response.status);
      const data = await response.json();
      if (!Array.isArray(data)) throw new Error('Unerwartete Antwort');
      const items = data.filter(x => x && !x.minimized && typeof x.body === 'string').slice(0,20);
      for (const comment of items) {
        const row = document.createElement('li');
        const name = document.createElement('strong');
        const body = document.createElement('p');
        name.textContent = comment.user?.login || 'GitHub-Konto';
        body.textContent = comment.body.length > 2000 ? comment.body.slice(0,2000) + ' …' : comment.body;
        row.append(name, body);
        list.append(row);
      }
      status.textContent = items.length ? 'Den vollständigen Thread findest du auf GitHub.' : 'Noch keine Kommentare.';
      loaded = true;
    } catch {
      status.textContent = 'GitHub liefert die Kommentare gerade nicht. Der Link oben öffnet den öffentlichen Thread.';
    } finally { loading = false; }
  });
}
