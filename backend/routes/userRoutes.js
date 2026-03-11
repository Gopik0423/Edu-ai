const express = require('express');
const router = express.Router();
const {
  getProfile, updateProfile, getLeaderboard, getDashboard, getAchievements,
} = require('../controllers/userController');
const { protect } = require('../middleware/auth');

router.use(protect);

router.get('/profile', getProfile);
router.put('/profile', updateProfile);
router.get('/leaderboard', getLeaderboard);
router.get('/dashboard', getDashboard);
router.get('/achievements', getAchievements);

module.exports = router;
