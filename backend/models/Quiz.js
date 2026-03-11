const mongoose = require('mongoose');

const optionSchema = new mongoose.Schema({
  text: { type: String, required: true },
  isCorrect: { type: Boolean, required: true, default: false },
  explanation: { type: String },
});

const questionSchema = new mongoose.Schema({
  questionText: { type: String, required: true },
  questionType: {
    type: String,
    enum: ['mcq', 'true_false', 'fill_blank', 'short_answer'],
    default: 'mcq',
  },
  options: [optionSchema],
  correctAnswer: { type: String },
  explanation: { type: String },
  difficulty: { type: String, enum: ['easy', 'medium', 'hard'], default: 'medium' },
  points: { type: Number, default: 10 },
  topic: { type: String },
});

const quizSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Quiz title is required'],
      trim: true,
    },
    subject: {
      type: String,
      required: [true, 'Subject is required'],
    },
    class: {
      type: Number,
      required: true,
      min: 1,
      max: 12,
    },
    topic: {
      type: String,
      required: true,
    },
    board: {
      type: String,
      enum: ['CBSE', 'ICSE', 'State Board', 'IB', 'General'],
      default: 'CBSE',
    },
    language: {
      type: String,
      default: 'English',
    },
    difficultyLevel: {
      type: String,
      enum: ['easy', 'medium', 'hard', 'mixed'],
      default: 'mixed',
    },
    questions: [questionSchema],
    totalQuestions: { type: Number },
    totalPoints: { type: Number },
    timeLimit: { type: Number, default: 600 }, // seconds (10 minutes default)
    passingScore: { type: Number, default: 60 }, // percentage
    // Metadata
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    isPublic: { type: Boolean, default: true },
    associatedLesson: { type: mongoose.Schema.Types.ObjectId, ref: 'Lesson' },
    attemptCount: { type: Number, default: 0 },
    averageScore: { type: Number, default: 0 },
    tags: [{ type: String }],
  },
  {
    timestamps: true,
  }
);

// Pre-save: compute totalQuestions and totalPoints
quizSchema.pre('save', function (next) {
  if (this.questions && this.questions.length > 0) {
    this.totalQuestions = this.questions.length;
    this.totalPoints = this.questions.reduce((sum, q) => sum + (q.points || 10), 0);
  }
  next();
});

quizSchema.index({ subject: 1, class: 1, topic: 1 });
quizSchema.index({ createdBy: 1 });

module.exports = mongoose.model('Quiz', quizSchema);
