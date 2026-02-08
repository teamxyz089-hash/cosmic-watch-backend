const express = require('express');
const controller = require('../controllers/asteroidController');
const router = express.Router();

const { protect } = require('../middleware/authMiddleware');

const { validateWishlist } = require('../middleware/validationMiddleware');

router.get('/fetch', controller.fetchData);
router.get('/data', controller.getAll);
router.get('/data/:name', controller.getOne);

router.post('/wishlist', protect, validateWishlist, controller.addToWishlist);
router.get('/wishlist', protect, controller.getWishlist);
router.delete('/wishlist/:name', protect, controller.removeWishlist);

router.get('/alerts', controller.getAlerts);

module.exports = router;
