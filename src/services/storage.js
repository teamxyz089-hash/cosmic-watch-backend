// In-memory storage service
const data = [];
const wishlist = [];

function addAsteroids(asteroids) {
  if (!Array.isArray(asteroids)) return 0;
  let added = 0;
  asteroids.forEach(a => {
    const id = a.id || a.neo_reference_id || a.name;
    const exists = data.find(x => x.id === id || x.name === a.name);
    if (!exists) {
      data.push({ ...a, id: id });
      added++;
    }
  });
  if (added) console.log(`${added} asteroids added to storage`);
  return added;
}

function getAllAsteroids() {
  return data;
}

function getAsteroidByName(name) {
  return data.find(a => a.name === name || a.id === name);
}

function addToWishlist(item) {
  const id = item.id || item.neo_reference_id || item.name;
  const exists = wishlist.find(w => w.id === id || w.name === item.name);
  if (exists) return false;
  wishlist.push({ ...item, id });
  return true;
}

function getWishlist() {
  return wishlist;
}

function removeFromWishlist(nameOrId) {
  const idx = wishlist.findIndex(w => w.name === nameOrId || w.id === nameOrId);
  if (idx === -1) return null;
  return wishlist.splice(idx, 1)[0];
}

module.exports = {
  addAsteroids,
  getAllAsteroids,
  getAsteroidByName,
  addToWishlist,
  getWishlist,
  removeFromWishlist,
  data,
  wishlist
};
