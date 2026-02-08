const { getNasaData } = require('../axios');
const storage = require('../services/storage');
const User = require('../../models/model');

async function fetchData(req, res, next) {
  try {
    const saved = await getNasaData();
    return res.status(200).json({ message: 'Fetched', count: Array.isArray(saved) ? saved.length : 0 });
  } catch (err) {
    next(err);
  }
}

function getAll(req, res) {
  const items = storage.getAllAsteroids();
  res.status(200).json({ total: items.length, asteroids: items });
}

function getOne(req, res) {
  const item = storage.getAsteroidByName(req.params.name);
  if (!item) return res.status(404).json({ error: 'Not found' });
  res.status(200).json(item);
}

async function addToWishlist(req, res) {
  try {
    const { asteroid } = req.body;
    if (!asteroid) return res.status(400).json({ error: 'Asteroid data required' });

    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ error: 'User not found' });

    const asteroidId = asteroid.id || asteroid.neo_reference_id;
    const exists = user.wishlist.find(w => w.id === asteroidId);
    if (exists) return res.status(409).json({ message: 'Already in wishlist' });

    user.wishlist.push({
      id: asteroidId,
      name: asteroid.name,
      diameter_m: asteroid.diameter_m || asteroid.estimated_diameter?.meters?.estimated_diameter_max,
      hazardous: asteroid.hazardous || asteroid.is_potentially_hazardous_asteroid,
      closest_approach_date: asteroid.closest_approach_date || asteroid.close_approach_data?.[0]?.close_approach_date,
      closest_approach_km: asteroid.closest_approach_km || asteroid.close_approach_data?.[0]?.miss_distance?.kilometers,
      nasa_jpl_url: asteroid.nasa_jpl_url || asteroid.nasaUrl,
      riskLevel: asteroid.riskLevel
    });

    await user.save();
    res.status(201).json({ message: 'Added to wishlist', wishlist: user.wishlist });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

async function getWishlist(req, res) {
  try {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.status(200).json({ total: user.wishlist.length, wishlist: user.wishlist });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

async function removeWishlist(req, res) {
  try {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ error: 'User not found' });

    const initialLength = user.wishlist.length;
    user.wishlist = user.wishlist.filter(w => w.id !== req.params.name && w.name !== req.params.name);

    if (user.wishlist.length === initialLength) {
      return res.status(404).json({ error: 'Item not found in wishlist' });
    }

    await user.save();
    res.status(200).json({ message: 'Removed from wishlist', wishlist: user.wishlist });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

function getAlerts(req, res) {
  const threshold = Number(process.env.CLOSE_THRESHOLD_KM) || 75000;
  const close = storage.getAllAsteroids().filter(a => typeof a.closest_approach_km === 'number' && a.closest_approach_km < threshold);
  res.status(200).json({ threshold_km: threshold, count: close.length, items: close });
}

module.exports = {
  fetchData,
  getAll,
  getOne,
  addToWishlist,
  getWishlist,
  removeWishlist,
  getAlerts
};
