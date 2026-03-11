const mongoose = require('mongoose');

const quizAttemptSchema = new mongoose.Schema({
  quizId: { type: mongoose.Schema.Types.ObjectId, ref: 'Quiz', required: true },
  score: { type: Number, required: true },
  totalPoints: { type: Number, required: true },
  percentage: { type: Number, required: true },
  passed: { type: Boolean, required: true },
  timeTaken: { type: Number }, // seconds
  answers: [
    {
      questionId: String,
      selectedAnswer: String,
      isCorrect: Boolean,
    },
  ],
  completedAt: { type: Date, default: Date.now },
});

const lessonActivitySchema = new mongoose.Schema({
  lessonId: { type: mongoose.Schema.Types.ObjectId, ref: 'Lesson', required: true },
  subject: { type: String, required: true },
  topic: { type: String, required: true },
  timeSpent: { type: Number, default: 0 }, // minutes
  completedAt: { type: Date, default: Date.now },
});

const progressSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },
    completedLessons: [lessonActivitySchema],
    quizAttempts: [quizAttemptSchema],
    // Subject-level progress
    subjectProgress: [
      {
        subject: { type: String, required: true },
        lessonsCompleted: { type: Number, default: 0 },
        quizzesTaken: { type: Number, default: 0 },
        averageScore: { type: Number, default: 0 },
        timeSpent: { type: Number, default: 0 }, // minutes
        lastStudied: { type: Date },
      },
    ],
    // Aggregate stats
    totalLessons: { type: Number, default: 0 },
    totalQuizzes: { type: Number, default: 0 },
    totalTimeSpent: { type: Number, default: 0 }, // minutes
    averageQuizScore: { type: Number, default: 0 },
    // Weekly activity for heatmap
    weeklyActivity: [
      {
        date: { type: Date, required: true },
        lessonsCompleted: { type: Number, default: 0 },
        quizzesTaken: { type: Number, default: 0 },
        timeSpent: { type: Number, default: 0 },
        xpEarned: { type: Number, default: 0 },
      },
    ],
    // Study plan
    studyPlan: [
      {
        subject: String,
        topic: String,
        scheduledDate: Date,
        isCompleted: { type: Boolean, default: false },
      },
    ],
  },
  {
    timestamps: true,
  }
);

// Method: add lesson completion
progressSchema.methods.addLessonActivity = function (lessonData) {
  this.completedLessons.push(lessonData);
  this.totalLessons += 1;

  // Update subject progress
  const subjectIdx = this.subjectProgress.findIndex(s => s.subject === lessonData.subject);
  if (subjectIdx >= 0) {
    this.subjectProgress[subjectIdx].lessonsCompleted += 1;
    this.subjectProgress[subjectIdx].lastStudied = new Date();
    this.subjectProgress[subjectIdx].timeSpent += (lessonData.timeSpent || 0);
  } else {
    this.subjectProgress.push({
      subject: lessonData.subject,
      lessonsCompleted: 1,
      lastStudied: new Date(),
      timeSpent: lessonData.timeSpent || 0,
    });
  }
};

progressSchema.index({ userId: 1 });

module.exports = mongoose.model('Progress', progressSchema);
