const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const achievementSchema = new mongoose.Schema({
  badgeId: { type: String, required: true },
  badgeName: { type: String, required: true },
  description: { type: String },
  icon: { type: String },
  earnedAt: { type: Date, default: Date.now },
});

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      minlength: [2, 'Name must be at least 2 characters'],
      maxlength: [50, 'Name cannot exceed 50 characters'],
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please provide a valid email'],
    },
    password: {
      type: String,
      minlength: [6, 'Password must be at least 6 characters'],
      select: false,
    },
    googleId: { type: String, select: false },
    avatar: { type: String, default: '' },
    role: {
      type: String,
      enum: ['student', 'teacher', 'admin'],
      default: 'student',
    },
    class: {
      type: Number,
      min: 1,
      max: 12,
    },
    board: {
      type: String,
      enum: ['CBSE', 'ICSE', 'State Board', 'IB', 'Other'],
      default: 'CBSE',
    },
    preferredLanguage: {
      type: String,
      enum: ['English', 'Hindi', 'Tamil', 'Telugu', 'Kannada', 'Marathi', 'Bengali', 'Gujarati'],
      default: 'English',
    },
    // Gamification fields
    xp: { type: Number, default: 0 },
    level: { type: Number, default: 1 },
    streak: { type: Number, default: 0 },
    longestStreak: { type: Number, default: 0 },
    lastActiveDate: { type: Date },
    totalLessonsCompleted: { type: Number, default: 0 },
    totalQuizzesTaken: { type: Number, default: 0 },
    totalTimeSpent: { type: Number, default: 0 }, // in minutes
    achievements: [achievementSchema],
    weeklyXP: { type: Number, default: 0 },
    weeklyXPReset: { type: Date, default: Date.now },
    // Content preferences
    subjects: [{ type: String }],
    bookmarks: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Lesson' }],
    // Account status
    isActive: { type: Boolean, default: true },
    isEmailVerified: { type: Boolean, default: false },
    emailVerificationToken: { type: String, select: false },
    passwordResetToken: { type: String, select: false },
    passwordResetExpires: { type: Date, select: false },
    refreshToken: { type: String, select: false },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Virtual: XP needed for next level
userSchema.virtual('xpForNextLevel').get(function () {
  return this.level * 500;
});

// Virtual: XP progress percentage
userSchema.virtual('xpProgress').get(function () {
  const needed = this.level * 500;
  const current = this.xp % needed;
  return Math.floor((current / needed) * 100);
});

// Pre-save: hash password
userSchema.pre('save', async function (next) {
  if (!this.isModified('password') || !this.password) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

// Pre-save: calculate level from XP
userSchema.pre('save', function (next) {
  if (this.isModified('xp')) {
    this.level = Math.floor(this.xp / 500) + 1;
  }
  next();
});

// Method: compare password
userSchema.methods.comparePassword = async function (candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

// Method: update streak
userSchema.methods.updateStreak = function () {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (!this.lastActiveDate) {
    this.streak = 1;
  } else {
    const lastActive = new Date(this.lastActiveDate);
    lastActive.setHours(0, 0, 0, 0);
    const diffDays = Math.floor((today - lastActive) / (1000 * 60 * 60 * 24));

    if (diffDays === 0) {
      // Already active today
    } else if (diffDays === 1) {
      this.streak += 1;
    } else {
      this.streak = 1; // streak broken
    }
  }

  this.lastActiveDate = new Date();
  if (this.streak > this.longestStreak) {
    this.longestStreak = this.streak;
  }
};

// Index for leaderboard queries
userSchema.index({ xp: -1 });
userSchema.index({ weeklyXP: -1 });
userSchema.index({ email: 1 });

module.exports = mongoose.model('User', userSchema);
