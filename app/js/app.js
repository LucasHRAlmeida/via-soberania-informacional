import { openDatabase } from './db.js';

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js');
  });
}

async function initialize() {
  await openDatabase();
  document.documentElement.dataset.ready = 'true';
}

initialize();
