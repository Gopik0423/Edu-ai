const mongoose = require('mongoose');

const practiceQuestionSchema = new mongoose.Schema({
  question: { type: String, required: true },
  answer: { type: String, required: true },
  hint: { type: String },
  difficulty: { type: String, enum: ['easy', 'medium', 'hard'], default: 'medium' },
});

const lessonSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Lesson title is required'],
      trim: true,
      maxlength: [200, 'Title cannot exceed 200 characters'],
    },
    subject: {
      type: String,
      required: [true, 'Subject is required'],
      enum: ['Mathematics', 'Science', 'Physics', 'Chemistry', 'Biology', 'English',
             'Social Science', 'History', 'Geography', 'Computer Science', 'Economics',
             'Political Science', 'Sanskrit', 'Hindi', 'Other'],
    },
    class: {
      type: Number,
      required: [true, 'Class is required'],
      min: 1,
      max: 12,
    },
    topic: {
      type: String,
      required: [true, 'Topic is required'],
      trim: true,
    },
    board: {
      type: String,
      enum: ['CBSE', 'ICSE', 'State Board', 'IB', 'General'],
      default: 'CBSE',
    },
    language: {
      type: String,
      enum: ['English', 'Hindi', 'Tamil', 'Telugu', 'Kannada', 'Marathi', 'Bengali', 'Gujarati'],
      default: 'English',
    },
    difficultyLevel: {
      type: String,
      enum: ['beginner', 'intermediate', 'advanced'],
      default: 'intermediate',
    },
    // AI-generated content
    explanation: { type: String },
    keyPoints: [{ type: String }],
    examples: [
      {
        title: String,
        content: String,
        steps: [String],
      },
    ],
    practiceQuestions: [practiceQuestionSchema],
    summary: { type: String },
    funFacts: [{ type: String }],
    realWorldApplications: [{ type: String }],
    prerequisites: [{ type: String }],
    // Metadata
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    isPublic: { type: Boolean, default: true },
    tags: [{ type: String, lowercase: true }],
    viewCount: { type: Number, default: 0 },
    bookmarkCount: { type: Number, default: 0 },
    rating: { type: Number, default: 0, min: 0, max: 5 },
    ratingCount: { type: Number, default: 0 },
    promptTokensUsed: { type: Number, default: 0 },
    generationTime: { type: Number }, // milliseconds
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
  }
);

// Full-text search indexes
lessonSchema.index({ topic: 'text', title: 'text', subject: 'text', tags: 'text' });
lessonSchema.index({ subject: 1, class: 1, board: 1 });
lessonSchema.index({ createdBy: 1, createdAt: -1 });
lessonSchema.index({ isPublic: 1, subject: 1 });

module.exports = mongoose.model('Lesson', lessonSchema);
