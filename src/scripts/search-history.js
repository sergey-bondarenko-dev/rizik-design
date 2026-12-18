const key = 'rizhik-search-history-v1';

export function readSearchHistory() {
  try {
    const history = JSON.parse(localStorage.getItem(key) || '[]');
    return Array.isArray(history) ? history.filter(value => typeof value === 'string').slice(0, 5) : [];
  } catch { return []; }
}

export function rememberSearch(query) {
  const value = query.trim().slice(0, 160);
  if (!value) return;
  const history = [value, ...readSearchHistory().filter(item => item.toLocaleLowerCase('ru') !== value.toLocaleLowerCase('ru'))].slice(0, 5);
  try { localStorage.setItem(key, JSON.stringify(history)); } catch {}
  window.dispatchEvent(new Event('rizhik-search-history'));
}

export function clearSearchHistory() {
  try { localStorage.removeItem(key); } catch {}
  window.dispatchEvent(new Event('rizhik-search-history'));
}
