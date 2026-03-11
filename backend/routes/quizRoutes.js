const express = require('express');
const router = express.Router();
const {
  generateQuiz, getQuizzes, getQuizById, submitQuiz, getQuizHistory,
} = require('../controllers/quizController');
const { protect } = require('../middleware/auth');
const { aiLimiter } = require('../middleware/rateLimiter');
const { quizGeneratorValidator, validate } = require('../middleware/validate');

router.use(protect);

router.post('/generate', aiLimiter, quizGeneratorValidator, validate, generateQuiz);
router.get('/', getQuizzes);
router.get('/history', getQuizHistory);
router.get('/:id', getQuizById);
router.post('/:id/submit', submitQuiz);

module.exports = router;
