const User = require('../models/User');
const Lesson = require('../models/Lesson');
const Quiz = require('../models/Quiz');
const Progress = require('../models/Progress');
const { asyncHandler } = require('../middleware/errorHandler');
const { seedAchievements } = require('../services/gamificationService');

// @desc    Get platform analytics
// @route   GET /api/admin/analytics
// @access  Private (admin)
const getAnalytics = asyncHandler(async (req, res) => {
  const [
    totalUsers, totalStudents, totalTeachers,
    totalLessons, totalQuizzes,
    recentUsers, activeUsers,
  ] = await Promise.all([
    User.countDocuments(),
    User.countDocuments({ role: 'student' }),
    User.countDocuments({ role: 'teacher' }),
    Lesson.countDocuments(),
    Quiz.countDocuments(),
    User.find().sort({ createdAt: -1 }).limit(10).select('name email role createdAt level'),
    User.countDocuments({
      lastActiveDate: { $gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) },
    }),
  ]);

  // Top subjects
  const topSubjects = await Lesson.aggregate([
    { $group: { _id: '$subject', count: { $sum: 1 } } },
    { $sort: { count: -1 } },
    { $limit: 10 },
  ]);

  // Daily registrations (last 30 days)
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

  const dailyRegistrations = await User.aggregate([
    { $match: { createdAt: { $gte: thirtyDaysAgo } } },
    {
      $group: {
        _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
        count: { $sum: 1 },
      },
    },
    { $sort: { _id: 1 } },
  ]);

  // Board distribution
  const boardDistribution = await User.aggregate([
    { $group: { _id: '$board', count: { $sum: 1 } } },
  ]);

  res.status(200).json({
    success: true,
    data: {
      totalUsers,
      totalStudents,
      totalTeachers,
      totalLessons,
      totalQuizzes,
      activeUsers,
      recentUsers,
      topSubjects,
      dailyRegistrations,
      boardDistribution,
    },
  });
});

// @desc    Get all users (paginated)
// @route   GET /api/admin/users
// @access  Private (admin)
const getAllUsers = asyncHandler(async (req, res) => {
  const { page = 1, limit = 20, search, role, isActive } = req.query;
  const skip = (parseInt(page) - 1) * parseInt(limit);

  const filter = {};
  if (role) filter.role = role;
  if (isActive !== undefined) filter.isActive = isActive === 'true';
  if (search) {
    filter.$or = [
      { name: { $regex: search, $options: 'i' } },
      { email: { $regex: search, $options: 'i' } },
    ];
  }

  const [users, total] = await Promise.all([
    User.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit))
      .select('-password -refreshToken'),
    User.countDocuments(filter),
  ]);

  res.status(200).json({
    success: true,
    data: { users, total, page: parseInt(page), pages: Math.ceil(total / parseInt(limit)) },
  });
});

// @desc    Update user (admin)
// @route   PUT /api/admin/users/:id
// @access  Private (admin)
const updateUser = asyncHandler(async (req, res) => {
  const { role, isActive, level, xp } = req.body;

  // Prevent admin from modifying themselves
  if (req.params.id === req.user._id.toString()) {
    return res.status(400).json({ success: false, message: 'Cannot modify your own account via admin.' });
  }

  const updates = {};
  if (role !== undefined) updates.role = role;
  if (isActive !== undefined) updates.isActive = isActive;
  if (level !== undefined) updates.level = level;
  if (xp !== undefined) updates.xp = xp;

  const user = await User.findByIdAndUpdate(req.params.id, updates, {
    new: true, runValidators: true,
  }).select('-password -refreshToken');

  if (!user) {
    return res.status(404).json({ success: false, message: 'User not found.' });
  }

  res.status(200).json({ success: true, message: 'User updated.', data: { user } });
});

// @desc    Seed achievements
// @route   POST /api/admin/seed-achievements
// @access  Private (admin)
const runSeedAchievements = asyncHandler(async (req, res) => {
  await seedAchievements();
  res.status(200).json({ success: true, message: 'Achievements seeded successfully.' });
});

// @desc    Get content statistics
// @route   GET /api/admin/content-stats
// @access  Private (admin)
const getContentStats = asyncHandler(async (req, res) => {
  const [
    lessonsBySubject, lessonsByClass, lessonsByLanguage,
    quizzesBySubject, topLessons,
  ] = await Promise.all([
    Lesson.aggregate([{ $group: { _id: '$subject', count: { $sum: 1 } } }, { $sort: { count: -1 } }]),
    Lesson.aggregate([{ $group: { _id: '$class', count: { $sum: 1 } } }, { $sort: { _id: 1 } }]),
    Lesson.aggregate([{ $group: { _id: '$language', count: { $sum: 1 } } }]),
    Quiz.aggregate([{ $group: { _id: '$subject', count: { $sum: 1 } } }, { $sort: { count: -1 } }]),
    Lesson.find().sort({ viewCount: -1 }).limit(10).select('title subject class viewCount bookmarkCount'),
  ]);

  res.status(200).json({
    success: true,
    data: { lessonsBySubject, lessonsByClass, lessonsByLanguage, quizzesBySubject, topLessons },
  });
});

module.exports = { getAnalytics, getAllUsers, updateUser, runSeedAchievements, getContentStats };
