const express = require('express');
const asteroidRoutes = require('./asteroidRoutes');
const authRoutes = require('./authRoutes');
const router = express.Router();

router.use('/', asteroidRoutes);
router.use('/auth', authRoutes);

module.exports = router;

