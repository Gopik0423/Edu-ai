const Quiz = require('../models/Quiz');
const Progress = require('../models/Progress');
const User = require('../models/User');
const { asyncHandler } = require('../middleware/errorHandler');
const aiService = require('../services/aiService');
const gamificationService = require('../services/gamificationService');
const { getQuizPrompt } = require('../utils/promptTemplates');
const logger = require('../utils/logger');

// @desc    Generate AI quiz
// @route   POST /api/quiz/generate
// @access  Private
const generateQuiz = asyncHandler(async (req, res) => {
  const {
    subject, class: classLevel, topic, board = 'CBSE',
    language = 'English', difficultyLevel = 'mixed',
    questionCount = 10, lessonId,
  } = req.body;

  const prompt = getQuizPrompt({
    subject, classLevel, topic, board, language,
    difficultyLevel, questionCount,
  });

  const { data: questions, tokensUsed } = await aiService.generateQuiz(prompt);

  if (!questions || questions.length === 0) {
    return res.status(500).json({ success: false, message: 'Failed to generate quiz questions.' });
  }

  const quiz = await Quiz.create({
    title: `${topic} Quiz - Class ${classLevel} ${subject}`,
    subject,
    class: classLevel,
    topic,
    board,
    language,
    difficultyLevel,
    questions,
    timeLimit: questionCount * 60, // 1 min per question
    createdBy: req.user._id,
    associatedLesson: lessonId || null,
    isPublic: true,
  });

  res.status(201).json({
    success: true,
    message: 'Quiz generated successfully!',
    data: { quiz },
  });
});

// @desc    Get all quizzes
// @route   GET /api/quiz
// @access  Private
const getQuizzes = asyncHandler(async (req, res) => {
  const { subject, class: classLevel, page = 1, limit = 10 } = req.query;
  const filter = { isPublic: true };
  if (subject) filter.subject = subject;
  if (classLevel) filter.class = parseInt(classLevel);

  const skip = (parseInt(page) - 1) * parseInt(limit);

  const [quizzes, total] = await Promise.all([
    Quiz.find(filter)
      .populate('createdBy', 'name avatar')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit))
      .select('-questions.options.isCorrect -questions.options.explanation'),
    Quiz.countDocuments(filter),
  ]);

  res.status(200).json({
    success: true,
    data: { quizzes, total, page: parseInt(page), pages: Math.ceil(total / parseInt(limit)) },
  });
});

// @desc    Get single quiz (with answers hidden)
// @route   GET /api/quiz/:id
// @access  Private
const getQuizById = asyncHandler(async (req, res) => {
  const quiz = await Quiz.findById(req.params.id)
    .populate('createdBy', 'name avatar');

  if (!quiz) {
    return res.status(404).json({ success: false, message: 'Quiz not found.' });
  }

  const quizData = quiz.toObject();

  res.status(200).json({ success: true, data: { quiz: quizData } });
});

// @desc    Submit quiz answers
// @route   POST /api/quiz/:id/submit
// @access  Private
const submitQuiz = asyncHandler(async (req, res) => {
  const { answers, timeTaken } = req.body;
  // answers: [{ questionId, selectedOptionId }]

  const quiz = await Quiz.findById(req.params.id);
  if (!quiz) {
    return res.status(404).json({ success: false, message: 'Quiz not found.' });
  }

  // Evaluate answers
  let totalScore = 0;
  const evaluatedAnswers = [];

  for (const answer of answers) {
    const question = quiz.questions.id(answer.questionId);
    if (!question) continue;

    const selectedOption = question.options.id(answer.selectedOptionId);
    const isCorrect = selectedOption?.isCorrect || false;
    const correctOption = question.options.find(o => o.isCorrect);

    if (isCorrect) totalScore += question.points || 10;

    evaluatedAnswers.push({
      questionId: answer.questionId,
      questionText: question.questionText,
      selectedAnswer: selectedOption?.text || 'Not answered',
      correctAnswer: correctOption?.text || '',
      isCorrect,
      explanation: question.explanation,
      points: isCorrect ? (question.points || 10) : 0,
    });
  }

  const percentage = Math.round((totalScore / quiz.totalPoints) * 100);
  const passed = percentage >= quiz.passingScore;

  // Save progress
  let progress = await Progress.findOne({ userId: req.user._id });
  if (!progress) {
    progress = await Progress.create({ userId: req.user._id });
  }

  progress.quizAttempts.push({
    quizId: quiz._id,
    score: totalScore,
    totalPoints: quiz.totalPoints,
    percentage,
    passed,
    timeTaken: timeTaken || 0,
    answers: evaluatedAnswers.map(a => ({
      questionId: a.questionId,
      selectedAnswer: a.selectedAnswer,
      isCorrect: a.isCorrect,
    })),
    completedAt: new Date(),
  });
  progress.totalQuizzes += 1;

  // Recalculate average score
  const allScores = progress.quizAttempts.map(a => a.percentage);
  progress.averageQuizScore = Math.round(allScores.reduce((sum, s) => sum + s, 0) / allScores.length);

  // Update subject-level quiz count
  const subIdx = progress.subjectProgress.findIndex(s => s.subject === quiz.subject);
  if (subIdx >= 0) {
    progress.subjectProgress[subIdx].quizzesTaken += 1;
    const subScores = progress.quizAttempts
      .filter(a => { const q = a.quizId?.toString(); return q === quiz._id.toString() || quiz.subject === quiz.subject; })
      .map(a => a.percentage);
    progress.subjectProgress[subIdx].averageScore = Math.round(subScores.reduce((s, v) => s + v, 0) / subScores.length);
  } else {
    progress.subjectProgress.push({ subject: quiz.subject, quizzesTaken: 1, averageScore: percentage });
  }

  // Weekly activity
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const wIdx = progress.weeklyActivity.findIndex(w => new Date(w.date).toDateString() === today.toDateString());
  if (wIdx >= 0) {
    progress.weeklyActivity[wIdx].quizzesTaken += 1;
  } else {
    progress.weeklyActivity.push({ date: today, lessonsCompleted: 0, quizzesTaken: 1, xpEarned: 0 });
  }

  await progress.save();

  // Award XP
  const xpActivity = passed && percentage === 100 ? 'perfectQuizScore' : 'completeQuiz';
  const xpResult = await gamificationService.awardXP(req.user._id, xpActivity,
    Math.floor(percentage / 10));

  await User.findByIdAndUpdate(req.user._id, { $inc: { totalQuizzesTaken: 1 } });
  await Quiz.findByIdAndUpdate(quiz._id, { $inc: { attemptCount: 1 } });

  const newAchievements = await gamificationService.checkAndAwardAchievements(req.user._id);

  logger.info(`Quiz submitted: User ${req.user._id}, Score: ${percentage}%, Quiz: ${quiz._id}`);

  res.status(200).json({
    success: true,
    message: passed ? 'Congratulations! You passed!' : 'Quiz completed!',
    data: {
      score: totalScore,
      totalPoints: quiz.totalPoints,
      percentage,
      passed,
      timeTaken: timeTaken || 0,
      evaluatedAnswers,
      xpEarned: xpResult?.xpAwarded || 0,
      leveledUp: xpResult?.leveledUp || false,
      newAchievements,
    },
  });
});

// @desc    Get user's quiz history
// @route   GET /api/quiz/history
// @access  Private
const getQuizHistory = asyncHandler(async (req, res) => {
  const progress = await Progress.findOne({ userId: req.user._id })
    .populate('quizAttempts.quizId', 'title subject topic class');

  res.status(200).json({
    success: true,
    data: {
      attempts: progress?.quizAttempts?.reverse() || [],
      totalAttempts: progress?.totalQuizzes || 0,
    },
  });
});

module.exports = { generateQuiz, getQuizzes, getQuizById, submitQuiz, getQuizHistory };
