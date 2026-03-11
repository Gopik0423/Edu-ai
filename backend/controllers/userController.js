const User = require('../models/User');
const Progress = require('../models/Progress');
const Achievement = require('../models/Achievement');
const { asyncHandler } = require('../middleware/errorHandler');

// @desc    Get user profile
// @route   GET /api/users/profile
// @access  Private
const getProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id)
    .populate('bookmarks', 'title subject topic class');

  const progress = await Progress.findOne({ userId: req.user._id });

  res.status(200).json({
    success: true,
    data: {
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        class: user.class,
        board: user.board,
        level: user.level,
        xp: user.xp,
        xpForNextLevel: user.level * 500,
        xpProgress: user.xpProgress,
        streak: user.streak,
        longestStreak: user.longestStreak,
        avatar: user.avatar,
        achievements: user.achievements,
        subjects: user.subjects,
        preferredLanguage: user.preferredLanguage,
        bookmarks: user.bookmarks,
        totalLessonsCompleted: user.totalLessonsCompleted,
        totalQuizzesTaken: user.totalQuizzesTaken,
        weeklyXP: user.weeklyXP,
        createdAt: user.createdAt,
      },
      progress: {
        subjectProgress: progress?.subjectProgress || [],
        totalLessons: progress?.totalLessons || 0,
        totalQuizzes: progress?.totalQuizzes || 0,
        totalTimeSpent: progress?.totalTimeSpent || 0,
        averageQuizScore: progress?.averageQuizScore || 0,
        recentActivity: progress?.completedLessons?.slice(-5).reverse() || [],
      },
    },
  });
});

// @desc    Update user profile
// @route   PUT /api/users/profile
// @access  Private
const updateProfile = asyncHandler(async (req, res) => {
  const allowedUpdates = ['name', 'class', 'board', 'preferredLanguage', 'subjects', 'avatar'];
  const updates = {};

  allowedUpdates.forEach(field => {
    if (req.body[field] !== undefined) {
      updates[field] = req.body[field];
    }
  });

  const user = await User.findByIdAndUpdate(
    req.user._id,
    updates,
    { new: true, runValidators: true }
  );

  res.status(200).json({
    success: true,
    message: 'Profile updated successfully.',
    data: { user },
  });
});

// @desc    Get leaderboard
// @route   GET /api/users/leaderboard
// @access  Private
const getLeaderboard = asyncHandler(async (req, res) => {
  const { type = 'all' } = req.query; // 'all' | 'weekly'
  const sortField = type === 'weekly' ? 'weeklyXP' : 'xp';

  const leaders = await User.find({ isActive: true })
    .sort({ [sortField]: -1 })
    .limit(100)
    .select('name avatar level xp weeklyXP streak class board role');

  const rankedLeaders = leaders.map((user, index) => ({
    rank: index + 1,
    id: user._id,
    name: user.name,
    avatar: user.avatar,
    level: user.level,
    xp: type === 'weekly' ? user.weeklyXP : user.xp,
    streak: user.streak,
    class: user.class,
    board: user.board,
    isCurrentUser: user._id.toString() === req.user._id.toString(),
  }));

  // Find current user's rank
  const currentUserRank = rankedLeaders.find(l => l.isCurrentUser);

  res.status(200).json({
    success: true,
    data: { leaderboard: rankedLeaders, currentUserRank },
  });
});

// @desc    Get user progress dashboard data
// @route   GET /api/users/dashboard
// @access  Private
const getDashboard = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);
  const progress = await Progress.findOne({ userId: req.user._id });

  // Recent activity (last 5 entries)
  const recentActivity = progress?.completedLessons?.slice(-5).reverse() || [];
  const recentQuizzes = progress?.quizAttempts?.slice(-5).reverse() || [];

  // Build weekly activity for the chart (last 7 days)
  const dayNames = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const today = new Date();
  const weeklyActivity = Array.from({ length: 7 }, (_, i) => {
    const date = new Date(today);
    date.setDate(today.getDate() - (6 - i));
    const dayIdx = date.getDay() === 0 ? 6 : date.getDay() - 1;
    const stored = progress?.weeklyActivity?.find(w => {
      const wDate = new Date(w.date);
      return wDate.toDateString() === date.toDateString();
    });
    return {
      day: dayNames[dayIdx],
      lessons: stored?.lessonsCompleted || 0,
      xp: stored?.xpEarned || 0,
    };
  });

  // AI-style recommendations based on user's subjects
  const subjects = user.subjects?.length ? user.subjects : ['Mathematics', 'Science', 'English'];
  const difficulties = ['Easy', 'Medium', 'Hard'];
  const times = [10, 15, 20, 25];
  const recommendations = subjects.slice(0, 4).map((subject, idx) => ({
    topic: `${subject} - Practice Problems`,
    subject,
    difficulty: difficulties[idx % 3],
    estimatedTime: times[idx % 4],
  }));

  res.status(200).json({
    success: true,
    data: {
      lessonsCompleted: user.totalLessonsCompleted || 0,
      quizzesTaken: user.totalQuizzesTaken || 0,
      averageScore: Math.round(progress?.averageQuizScore || 0),
      xp: user.xp || 0,
      level: user.level || 1,
      streak: user.streak || 0,
      longestStreak: user.longestStreak || 0,
      weeklyXP: user.weeklyXP || 0,
      weeklyActivity,
      subjectProgress: progress?.subjectProgress || [],
      recentActivity,
      recentQuizzes,
      recommendations,
    },
  });
});

// @desc    Get all achievements (with earned status)
// @route   GET /api/users/achievements
// @access  Private
const getAchievements = asyncHandler(async (req, res) => {
  const [allAchievements, user] = await Promise.all([
    Achievement.find({ isActive: true }).sort({ order: 1, rarity: 1 }),
    User.findById(req.user._id),
  ]);

  const earnedBadgeIds = user.achievements.map(a => a.badgeId);

  const achievementsWithStatus = allAchievements.map(ach => ({
    ...ach.toObject(),
    earned: earnedBadgeIds.includes(ach.badgeId),
    earnedAt: user.achievements.find(a => a.badgeId === ach.badgeId)?.earnedAt || null,
  }));

  res.status(200).json({
    success: true,
    data: {
      achievements: achievementsWithStatus,
      earned: earnedBadgeIds.length,
      total: allAchievements.length,
    },
  });
});

module.exports = { getProfile, updateProfile, getLeaderboard, getDashboard, getAchievements };
