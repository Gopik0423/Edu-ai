const express = require('express');
const router = express.Router();
const {
  getAnalytics, getAllUsers, updateUser, runSeedAchievements, getContentStats,
} = require('../controllers/adminController');
const { protect } = require('../middleware/auth');
const { authorize } = require('../middleware/roleCheck');

router.use(protect);
router.use(authorize('admin'));

router.get('/analytics', getAnalytics);
router.get('/users', getAllUsers);
router.put('/users/:id', updateUser);
router.get('/content-stats', getContentStats);
router.post('/seed-achievements', runSeedAchievements);

module.exports = router;
