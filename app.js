const apiBase = '/api/news';

async function fetchNews(language) {
  const q = language ? `?language=${encodeURIComponent(language)}` : '';
  const res = await fetch(`${apiBase}${q}`);
  if (!res.ok) throw new Error('Failed to fetch');
  return res.json();
}

async function addNews(payload) {
  const res = await fetch(apiBase, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  if (!res.ok) throw new Error('Failed to add');
  return res.json();
}

async function deleteNews(id) {
  const res = await fetch(`${apiBase}/${id}`, { method: 'DELETE' });
  if (!res.ok) throw new Error('Failed to delete');
  return res.json();
}

// DOM helpers
function el(tag, attrs = {}, ...children) {
  const e = document.createElement(tag);
  Object.entries(attrs).forEach(([k, v]) => e.setAttribute(k, v));
  children.forEach(c => { if (typeof c === 'string') e.appendChild(document.createTextNode(c)); else e.appendChild(c); });
  return e;
}

async function loadAndRender() {
  const lang = document.getElementById('filterLang').value;
  try {
    const items = await fetchNews(lang);
    const list = document.getElementById('newsList');
    list.innerHTML = '';
    if (items.length === 0) {
      list.appendChild(el('li', {}, 'No items')); return;
    }
    items.forEach(item => {
      const li = el('li', { 'data-id': item._id },
        el('h3', {}, item.title + ` (${item.language})`),
        el('p', {}, item.content || ''),
        el('p', {}, `Source: ${item.source || '—'}`),
        el('p', {}, `Published: ${item.publishedAt ? new Date(item.publishedAt).toLocaleString() : '—'}`),
        el('div', {},
          el('button', { 'data-id': item._id, 'class': 'delete' }, 'Delete')
        )
      );
      list.appendChild(li);
    });
    // attach delete handlers
    document.querySelectorAll('button.delete').forEach(btn => {
      btn.addEventListener('click', async (e) => {
        const id = e.target.getAttribute('data-id');
        if (!confirm('Delete this item?')) return;
        try {
          await deleteNews(id);
          await loadAndRender();
        } catch (err) { alert('Delete failed'); }
      });
    });
  } catch (err) {
    console.error(err); alert('Failed to load news');
  }
}

document.getElementById('newsForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const payload = {
    title: document.getElementById('title').value.trim(),
    content: document.getElementById('content').value.trim(),
    language: document.getElementById('language').value,
    source: document.getElementById('source').value.trim(),
    url: document.getElementById('url').value.trim(),
    publishedAt: document.getElementById('publishedAt').value || undefined
  };
  try {
    await addNews(payload);
    document.getElementById('newsForm').reset();
    await loadAndRender();
  } catch (err) {
    console.error(err); alert('Failed to add news');
  }
});

document.getElementById('refresh').addEventListener('click', loadAndRender);
document.getElementById('filterLang').addEventListener('change', loadAndRender);

// initial load
loadAndRender();
