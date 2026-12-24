// Brouillon partagé entre l’administration et l’aperçu, sur cet appareil.
window.CgtDraftStore = (() => {
  const name = 'cgt-editor:' + new URL('.', location.href).pathname;
  function open() {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(name, 1);
      request.onupgradeneeded = () => request.result.createObjectStore('draft');
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }
  async function run(mode, value) {
    const db = await open();
    return new Promise((resolve, reject) => {
      const tx = db.transaction('draft', mode);
      const store = tx.objectStore('draft');
      const req = mode === 'readonly' ? store.get('current') : store.put(value, 'current');
      tx.oncomplete = () => { db.close(); resolve(req.result); };
      tx.onerror = () => { db.close(); reject(tx.error); };
      tx.onabort = () => { db.close(); reject(tx.error || new Error('Brouillon non enregistré')); };
    });
  }
  return { read: () => run('readonly'), write: value => run('readwrite', value) };
})();
