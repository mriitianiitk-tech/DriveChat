const CACHE_NAME = 'drivechat-pwa-v7';
const APP_SHELL = [
  './',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png'
];

const SHARE_DB_NAME = 'drivechat_share_db';
const SHARE_STORE_NAME = 'incoming_share';

function openShareDb() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(SHARE_DB_NAME, 1);
    req.onupgradeneeded = (e) => {
      const db = e.target.result;
      if (!db.objectStoreNames.contains(SHARE_STORE_NAME)) {
        db.createObjectStore(SHARE_STORE_NAME, { keyPath: 'id' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function saveSharePayload(text, files) {
  const fileRecords = [];
  for (let i = 0; i < files.length; i++) {
    const f = files[i];
    const buffer = await f.arrayBuffer();
    fileRecords.push({
      name: f.name || `WhatsApp_File_${Date.now()}_${i + 1}`,
      type: f.type || 'application/octet-stream',
      size: f.size || buffer.byteLength,
      buffer
    });
  }
  const db = await openShareDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(SHARE_STORE_NAME, 'readwrite');
    const store = tx.objectStore(SHARE_STORE_NAME);
    store.put({
      id: `share_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      text: text || '',
      files: fileRecords,
      receivedAt: Date.now()
    });
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((c) => c.addAll(APP_SHELL)));
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);

  if (event.request.method === 'POST' && url.pathname.endsWith('/share-target')) {
    event.respondWith(
      (async () => {
        try {
          const formData = await event.request.formData();
          const title = (formData.get('title') || '').toString().trim();
          const text = (formData.get('text') || '').toString().trim();
          const sharedUrl = (formData.get('url') || '').toString().trim();
          const combinedText = [title, text, sharedUrl].filter(Boolean).join('\n');

          let files = formData.getAll('attachments').filter((v) => v instanceof File);
          if (files.length === 0) {
            for (const [, val] of formData.entries()) {
              if (val instanceof File) files.push(val);
            }
          }

          if (files.length > 0) {
            await saveSharePayload('', files);
          } else if (combinedText) {
            await saveSharePayload(combinedText, []);
          }
          return Response.redirect('./?shared=1', 303);
        } catch (err) {
          console.error('DriveChat v2 share-target error:', err);
          return Response.redirect('./?share_error=1', 303);
        }
      })()
    );
    return;
  }

  if (event.request.method === 'GET' && (url.origin === self.location.origin || url.hostname === 'cdn.jsdelivr.net')) {
    event.respondWith(
      caches.match(event.request).then((cached) => {
        const net = fetch(event.request)
          .then((resp) => {
            if (resp && resp.status === 200) {
              const copy = resp.clone();
              caches.open(CACHE_NAME).then((c) => c.put(event.request, copy));
            }
            return resp;
          })
          .catch(() => cached);
        return cached || net;
      })
    );
  }
});
