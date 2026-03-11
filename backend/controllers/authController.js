const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Progress = require('../models/Progress');
const { asyncHandler } = require('../middleware/errorHandler');
const { updateUserStreak, checkAndAwardAchievements } = require('../services/gamificationService');
const logger = require('../utils/logger');

// Generate JWT tokens
const generateTokens = (userId) => {
  const accessToken = jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });
  const refreshToken = jwt.sign({ id: userId }, process.env.JWT_REFRESH_SECRET || process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '30d',
  });
  return { accessToken, refreshToken };
};

// @desc    Register new user
// @route   POST /api/auth/register
// @access  Public
const register = asyncHandler(async (req, res) => {
  const { name, email, password, role, class: classLevel, board, preferredLanguage } = req.body;

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return res.status(409).json({ success: false, message: 'Email already registered. Please login.' });
  }

  const user = await User.create({
    name,
    email,
    password,
    role: role || 'student',
    class: classLevel,
    board: board || 'CBSE',
    preferredLanguage: preferredLanguage || 'English',
  });

  // Create progress document for user
  await Progress.create({ userId: user._id });

  const { accessToken, refreshToken } = generateTokens(user._id);

  user.refreshToken = refreshToken;
  await user.save({ validateBeforeSave: false });

  // Award first login XP
  user.xp = 100;
  await user.save({ validateBeforeSave: false });

  logger.info(`New user registered: ${user.email} (${user.role})`);

  res.status(201).json({
    success: true,
    message: 'Registration successful! Welcome to EduAI.',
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
        streak: user.streak,
        avatar: user.avatar,
        preferredLanguage: user.preferredLanguage,
      },
      accessToken,
      refreshToken,
    },
  });
});

// @desc    Login user
// @route   POST /api/auth/login
// @access  Public
const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email }).select('+password');
  if (!user || !user.password) {
    return res.status(401).json({ success: false, message: 'Invalid email or password.' });
  }

  const isPasswordValid = await user.comparePassword(password);
  if (!isPasswordValid) {
    return res.status(401).json({ success: false, message: 'Invalid email or password.' });
  }

  if (!user.isActive) {
    return res.status(401).json({ success: false, message: 'Account is deactivated. Contact support.' });
  }

  // Update streak
  await updateUserStreak(user._id);

  // Check achievements
  const newAchievements = await checkAndAwardAchievements(user._id);

  const { accessToken, refreshToken } = generateTokens(user._id);

  user.refreshToken = refreshToken;
  await user.save({ validateBeforeSave: false });

  const updatedUser = await User.findById(user._id);

  logger.info(`User logged in: ${user.email}`);

  res.status(200).json({
    success: true,
    message: 'Login successful!',
    data: {
      user: {
        id: updatedUser._id,
        name: updatedUser.name,
        email: updatedUser.email,
        role: updatedUser.role,
        class: updatedUser.class,
        board: updatedUser.board,
        level: updatedUser.level,
        xp: updatedUser.xp,
        streak: updatedUser.streak,
        avatar: updatedUser.avatar,
        achievements: updatedUser.achievements,
        preferredLanguage: updatedUser.preferredLanguage,
        xpForNextLevel: updatedUser.level * 500,
      },
      accessToken,
      refreshToken,
      newAchievements,
    },
  });
});

// @desc    Get current logged-in user
// @route   GET /api/auth/me
// @access  Private
const getMe = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id).populate('bookmarks', 'title subject topic');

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
    },
  });
});

// @desc    Refresh access token
// @route   POST /api/auth/refresh
// @access  Public
const refreshToken = asyncHandler(async (req, res) => {
  const { refreshToken: token } = req.body;

  if (!token) {
    return res.status(401).json({ success: false, message: 'Refresh token required.' });
  }

  const decoded = jwt.verify(token, process.env.JWT_REFRESH_SECRET || process.env.JWT_SECRET);
  const user = await User.findById(decoded.id).select('+refreshToken');

  if (!user || user.refreshToken !== token) {
    return res.status(401).json({ success: false, message: 'Invalid refresh token.' });
  }

  const { accessToken, refreshToken: newRefreshToken } = generateTokens(user._id);
  user.refreshToken = newRefreshToken;
  await user.save({ validateBeforeSave: false });

  res.status(200).json({
    success: true,
    data: { accessToken, refreshToken: newRefreshToken },
  });
});

// @desc    Logout
// @route   POST /api/auth/logout
// @access  Private
const logout = asyncHandler(async (req, res) => {
  await User.findByIdAndUpdate(req.user._id, { refreshToken: null });
  res.status(200).json({ success: true, message: 'Logged out successfully.' });
});

module.exports = { register, login, getMe, refreshToken, logout };
