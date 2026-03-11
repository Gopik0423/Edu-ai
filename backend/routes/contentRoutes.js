const express = require('express');
const router = express.Router();
const {
  generateContent, getLessons, getLessonById, getMyLessons,
  generateStudyNotes, getRecommendations, generateLessonPlan,
  chatTutor, bookmarkLesson,
} = require('../controllers/contentController');
const { protect } = require('../middleware/auth');
const { authorize } = require('../middleware/roleCheck');
const { aiLimiter } = require('../middleware/rateLimiter');
const { contentGeneratorValidator, validate } = require('../middleware/validate');
const { body } = require('express-validator');

// All routes require authentication
router.use(protect);

router.post('/generate', aiLimiter, contentGeneratorValidator, validate, generateContent);
router.get('/lessons', getLessons);
router.get('/lessons/my', getMyLessons);
router.get('/lessons/:id', getLessonById);
router.post('/bookmark/:id', bookmarkLesson);
router.post('/study-notes', aiLimiter, contentGeneratorValidator, validate, generateStudyNotes);
router.post('/recommendations', getRecommendations);
router.post('/chat', aiLimiter, [
  body('message').trim().notEmpty().withMessage('Message is required')
    .isLength({ max: 500 }).withMessage('Message too long'),
  validate,
], chatTutor);
router.post('/lesson-plan', aiLimiter, authorize('teacher', 'admin'), contentGeneratorValidator, validate, generateLessonPlan);

module.exports = router;
