// Saves rides in Chrome's IndexedDB on this Mac. Demo rides go to a separate database.
const RIDE_Q = new URLSearchParams(location.search);
const RIDE_DB = RIDE_Q.has('demo') || RIDE_Q.has('sim') ? 'bikeRidesDemo' : 'bikeRides';

function openRideDb() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(RIDE_DB, 1);
    req.onupgradeneeded = () => req.result.createObjectStore('rides', { keyPath: 'id', autoIncrement: true });
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}
async function rideTx(mode, fn) {
  const db = await openRideDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction('rides', mode);
    const req = fn(tx.objectStore('rides'));
    tx.oncomplete = () => resolve(req.result);
    tx.onerror = () => reject(tx.error);
  });
}
const saveRide = (record) => rideTx('readwrite', (s) => s.add(record));   // resolves to the new id
const getRide = (id) => rideTx('readonly', (s) => s.get(id));
const listRides = () => rideTx('readonly', (s) => s.getAll());
const deleteRide = (id) => rideTx('readwrite', (s) => s.delete(id));
