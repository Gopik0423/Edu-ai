const { validationResult, body, param, query } = require('express-validator');

// Validation result middleware
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array().map(e => ({ field: e.path, message: e.msg })),
    });
  }
  next();
};

// Auth validators
const registerValidator = [
  body('name')
    .trim()
    .notEmpty().withMessage('Name is required')
    .isLength({ min: 2, max: 50 }).withMessage('Name must be 2-50 characters'),
  body('email')
    .trim()
    .isEmail().withMessage('Please provide a valid email')
    .normalizeEmail(),
  body('password')
    .isLength({ min: 6 }).withMessage('Password must be at least 6 characters')
    .matches(/\d/).withMessage('Password must contain at least one number'),
  body('role')
    .optional()
    .isIn(['student', 'teacher']).withMessage('Role must be student or teacher'),
];

const loginValidator = [
  body('email').trim().isEmail().withMessage('Please provide a valid email').normalizeEmail(),
  body('password').notEmpty().withMessage('Password is required'),
];

// Content generation validators
const contentGeneratorValidator = [
  body('subject').trim().notEmpty().withMessage('Subject is required'),
  body('class')
    .isInt({ min: 1, max: 12 }).withMessage('Class must be between 1 and 12'),
  body('topic').trim().notEmpty().withMessage('Topic is required')
    .isLength({ min: 2, max: 200 }).withMessage('Topic must be 2-200 characters'),
  body('language')
    .optional()
    .isIn(['English', 'Hindi', 'Tamil', 'Telugu', 'Kannada', 'Marathi', 'Bengali', 'Gujarati'])
    .withMessage('Invalid language selection'),
  body('difficultyLevel')
    .optional()
    .isIn(['beginner', 'intermediate', 'advanced'])
    .withMessage('Invalid difficulty level'),
  body('board')
    .optional()
    .isIn(['CBSE', 'ICSE', 'State Board', 'IB', 'General'])
    .withMessage('Invalid board selection'),
];

// Quiz generation validators
const quizGeneratorValidator = [
  body('subject').trim().notEmpty().withMessage('Subject is required'),
  body('class').isInt({ min: 1, max: 12 }).withMessage('Class must be between 1 and 12'),
  body('topic').trim().notEmpty().withMessage('Topic is required'),
  body('questionCount')
    .optional()
    .isInt({ min: 3, max: 20 }).withMessage('Question count must be between 3 and 20'),
  body('difficultyLevel')
    .optional()
    .isIn(['easy', 'medium', 'hard', 'mixed'])
    .withMessage('Invalid difficulty level'),
];

module.exports = {
  validate,
  registerValidator,
  loginValidator,
  contentGeneratorValidator,
  quizGeneratorValidator,
};
