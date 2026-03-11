const Lesson = require('../models/Lesson');
const Progress = require('../models/Progress');
const User = require('../models/User');
const { asyncHandler } = require('../middleware/errorHandler');
const aiService = require('../services/aiService');
const gamificationService = require('../services/gamificationService');
const {
  getLessonPrompt,
  getStudyNotesPrompt,
  getRecommendationsPrompt,
  getLessonPlanPrompt,
  getChatTutorPrompt,
} = require('../utils/promptTemplates');
const logger = require('../utils/logger');

// @desc    Generate AI lesson content
// @route   POST /api/content/generate
// @access  Private
const generateContent = asyncHandler(async (req, res) => {
  const {
    subject, class: classLevel, topic, board = 'CBSE',
    language = 'English', difficultyLevel = 'intermediate',
  } = req.body;

  const prompt = getLessonPrompt({ subject, classLevel, topic, board, language, difficultyLevel });

  const { data, tokensUsed, generationTime } = await aiService.generateLesson(prompt);

  // Save lesson to DB
  const lesson = await Lesson.create({
    title: data.title || `${topic} - Class ${classLevel} ${subject}`,
    subject,
    class: classLevel,
    topic,
    board,
    language,
    difficultyLevel,
    explanation: data.explanation,
    keyPoints: data.keyPoints || [],
    examples: data.examples || [],
    practiceQuestions: data.practiceQuestions || [],
    summary: data.summary,
    funFacts: data.funFacts || [],
    realWorldApplications: data.realWorldApplications || [],
    prerequisites: data.prerequisites || [],
    createdBy: req.user._id,
    promptTokensUsed: tokensUsed,
    generationTime,
  });

  // Award XP for generating content
  const xpResult = await gamificationService.awardXP(req.user._id, 'generateContent');

  // Update User aggregate counter
  await User.findByIdAndUpdate(req.user._id, { $inc: { totalLessonsCompleted: 1 } });

  // Track in Progress
  let progress = await Progress.findOne({ userId: req.user._id });
  if (!progress) progress = await Progress.create({ userId: req.user._id });

  progress.completedLessons.push({
    lessonId: lesson._id,
    subject,
    topic,
    timeSpent: 10,
    completedAt: new Date(),
  });
  progress.totalLessons += 1;

  // Subject-level progress
  const subIdx = progress.subjectProgress.findIndex(s => s.subject === subject);
  if (subIdx >= 0) {
    progress.subjectProgress[subIdx].lessonsCompleted += 1;
    progress.subjectProgress[subIdx].lastStudied = new Date();
  } else {
    progress.subjectProgress.push({ subject, lessonsCompleted: 1, lastStudied: new Date() });
  }

  // Weekly activity
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const wIdx = progress.weeklyActivity.findIndex(w => new Date(w.date).toDateString() === today.toDateString());
  const xpAwarded = xpResult?.xpAwarded || 10;
  if (wIdx >= 0) {
    progress.weeklyActivity[wIdx].lessonsCompleted += 1;
    progress.weeklyActivity[wIdx].xpEarned += xpAwarded;
  } else {
    progress.weeklyActivity.push({ date: today, lessonsCompleted: 1, quizzesTaken: 0, xpEarned: xpAwarded });
  }

  await progress.save();

  const newAchievements = await gamificationService.checkAndAwardAchievements(req.user._id);

  res.status(201).json({
    success: true,
    message: 'Lesson generated successfully!',
    data: {
      lesson,
      xpEarned: xpAwarded,
      newAchievements,
      leveledUp: xpResult?.leveledUp || false,
    },
  });
});

// @desc    Get all public lessons (with filters)
// @route   GET /api/content/lessons
// @access  Private
const getLessons = asyncHandler(async (req, res) => {
  const {
    subject, class: classLevel, board, language,
    page = 1, limit = 12, search, sortBy = 'createdAt',
  } = req.query;

  const filter = { isPublic: true };
  if (subject) filter.subject = subject;
  if (classLevel) filter.class = parseInt(classLevel);
  if (board) filter.board = board;
  if (language) filter.language = language;
  if (search) filter.$text = { $search: search };

  const skip = (parseInt(page) - 1) * parseInt(limit);
  const sort = sortBy === 'popular' ? { viewCount: -1 } : { createdAt: -1 };

  const [lessons, total] = await Promise.all([
    Lesson.find(filter)
      .populate('createdBy', 'name avatar role')
      .sort(sort)
      .skip(skip)
      .limit(parseInt(limit))
      .select('-promptTokensUsed'),
    Lesson.countDocuments(filter),
  ]);

  res.status(200).json({
    success: true,
    data: {
      lessons,
      pagination: {
        total,
        page: parseInt(page),
        pages: Math.ceil(total / parseInt(limit)),
        limit: parseInt(limit),
      },
    },
  });
});

// @desc    Get single lesson
// @route   GET /api/content/lessons/:id
// @access  Private
const getLessonById = asyncHandler(async (req, res) => {
  const lesson = await Lesson.findById(req.params.id)
    .populate('createdBy', 'name avatar role');

  if (!lesson) {
    return res.status(404).json({ success: false, message: 'Lesson not found.' });
  }

  // Increment view count
  await Lesson.findByIdAndUpdate(req.params.id, { $inc: { viewCount: 1 } });

  res.status(200).json({ success: true, data: { lesson } });
});

// @desc    Get user's own generated lessons
// @route   GET /api/content/my-lessons
// @access  Private
const getMyLessons = asyncHandler(async (req, res) => {
  const { page = 1, limit = 10 } = req.query;
  const skip = (parseInt(page) - 1) * parseInt(limit);

  const [lessons, total] = await Promise.all([
    Lesson.find({ createdBy: req.user._id })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit)),
    Lesson.countDocuments({ createdBy: req.user._id }),
  ]);

  res.status(200).json({
    success: true,
    data: { lessons, total, page: parseInt(page), pages: Math.ceil(total / parseInt(limit)) },
  });
});

// @desc    Generate study notes
// @route   POST /api/content/study-notes
// @access  Private
const generateStudyNotes = asyncHandler(async (req, res) => {
  const { subject, class: classLevel, topic, board = 'CBSE', language = 'English' } = req.body;

  const prompt = getStudyNotesPrompt({ subject, classLevel, topic, board, language });
  const { data } = await aiService.generateStudyNotes(prompt);

  await gamificationService.awardXP(req.user._id, 'generateContent');

  res.status(200).json({ success: true, data: { notes: data } });
});

// @desc    Get AI topic recommendations
// @route   POST /api/content/recommendations
// @access  Private
const getRecommendations = asyncHandler(async (req, res) => {
  const { subject, class: classLevel, board = 'CBSE' } = req.body;

  const progress = await Progress.findOne({ userId: req.user._id });
  const completedTopics = (progress?.completedLessons || [])
    .filter(l => l.subject === subject)
    .map(l => l.topic)
    .slice(-10);

  const prompt = getRecommendationsPrompt({
    subject,
    classLevel: classLevel || req.user.class || 10,
    board,
    completedTopics,
    language: req.user.preferredLanguage || 'English',
  });

  const { data } = await aiService.generateRecommendations(prompt);

  res.status(200).json({ success: true, data: { recommendations: data } });
});

// @desc    Generate lesson plan (teacher feature)
// @route   POST /api/content/lesson-plan
// @access  Private (teacher/admin)
const generateLessonPlan = asyncHandler(async (req, res) => {
  const { subject, class: classLevel, topic, board = 'CBSE', duration, language = 'English' } = req.body;

  const prompt = getLessonPlanPrompt({ subject, classLevel, topic, board, duration, language });
  const { data } = await aiService.generateStudyNotes(prompt);

  res.status(200).json({ success: true, data: { lessonPlan: data } });
});

// @desc    AI chat tutor
// @route   POST /api/content/chat
// @access  Private
const chatTutor = asyncHandler(async (req, res) => {
  const { message, subject, conversationContext } = req.body;

  if (!message || message.trim().length === 0) {
    return res.status(400).json({ success: false, message: 'Message is required.' });
  }

  // Sanitize input
  const sanitizedMessage = message.trim().substring(0, 500);

  const prompt = getChatTutorPrompt({
    userMessage: sanitizedMessage,
    subject: subject || 'General',
    classLevel: req.user.class || 10,
    board: req.user.board || 'CBSE',
    conversationContext,
    language: req.user.preferredLanguage || 'English',
  });

  const { message: aiResponse } = await aiService.generateChatResponse(prompt);

  res.status(200).json({ success: true, data: { response: aiResponse } });
});

// @desc    Bookmark a lesson
// @route   POST /api/content/bookmark/:id
// @access  Private
const bookmarkLesson = asyncHandler(async (req, res) => {
  const lesson = await Lesson.findById(req.params.id);
  if (!lesson) {
    return res.status(404).json({ success: false, message: 'Lesson not found.' });
  }

  const user = await User.findById(req.user._id);
  const alreadyBookmarked = user.bookmarks.includes(req.params.id);

  if (alreadyBookmarked) {
    user.bookmarks = user.bookmarks.filter(id => id.toString() !== req.params.id);
    await Lesson.findByIdAndUpdate(req.params.id, { $inc: { bookmarkCount: -1 } });
    await user.save();
    return res.status(200).json({ success: true, message: 'Bookmark removed.', bookmarked: false });
  }

  user.bookmarks.push(req.params.id);
  await Lesson.findByIdAndUpdate(req.params.id, { $inc: { bookmarkCount: 1 } });
  await gamificationService.awardXP(req.user._id, 'bookmarkLesson');
  await user.save();

  res.status(200).json({ success: true, message: 'Lesson bookmarked!', bookmarked: true });
});

module.exports = {
  generateContent,
  getLessons,
  getLessonById,
  getMyLessons,
  generateStudyNotes,
  getRecommendations,
  generateLessonPlan,
  chatTutor,
  bookmarkLesson,
};
