const mongoose = require('mongoose');

const achievementSchema = new mongoose.Schema(
  {
    badgeId: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    badgeName: {
      type: String,
      required: [true, 'Badge name is required'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
    },
    icon: { type: String, default: '🏆' },
    category: {
      type: String,
      enum: ['streak', 'lessons', 'quiz', 'subject', 'social', 'special', 'milestone'],
      required: true,
    },
    rarity: {
      type: String,
      enum: ['common', 'uncommon', 'rare', 'epic', 'legendary'],
      default: 'common',
    },
    xpReward: { type: Number, default: 50 },
    criteria: {
      type: { type: String }, // 'streak', 'lesson_count', 'quiz_score', etc.
      threshold: Number,
      subject: String,
      additionalCondition: String,
    },
    isActive: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Achievement', achievementSchema);
