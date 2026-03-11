const User = require('../models/User');
const Achievement = require('../models/Achievement');
const logger = require('../utils/logger');

// XP awards for various activities
const XP_REWARDS = {
  completeLesson: 50,
  completeQuiz: 30,
  perfectQuizScore: 100,
  dailyStreak: 20,
  weeklyStreak: 150,
  firstLesson: 200,
  firstQuiz: 100,
  generateContent: 10,
  bookmarkLesson: 5,
  shareContent: 15,
};

/**
 * Award XP to user and check for level up
 */
const awardXP = async (userId, activity, extraXP = 0) => {
  try {
    const xpAmount = (XP_REWARDS[activity] || 0) + extraXP;
    if (xpAmount <= 0) return null;

    const user = await User.findById(userId);
    if (!user) return null;

    const oldLevel = user.level;
    user.xp += xpAmount;
    user.weeklyXP = (user.weeklyXP || 0) + xpAmount;
    user.level = Math.floor(user.xp / 500) + 1;

    const leveledUp = user.level > oldLevel;

    await user.save();

    logger.info(`XP awarded: User ${userId} +${xpAmount}XP (${activity}). Total: ${user.xp}`);

    return {
      xpAwarded: xpAmount,
      totalXP: user.xp,
      newLevel: user.level,
      leveledUp,
      levelUpMessage: leveledUp ? `Congratulations! You reached Level ${user.level}!` : null,
    };
  } catch (error) {
    logger.error(`Error awarding XP: ${error.message}`);
    return null;
  }
};

/**
 * Check and award achievements
 */
const checkAndAwardAchievements = async (userId) => {
  try {
    const user = await User.findById(userId);
    if (!user) return [];

    const allAchievements = await Achievement.find({ isActive: true });
    const earnedBadgeIds = user.achievements.map(a => a.badgeId);
    const newlyEarned = [];

    for (const achievement of allAchievements) {
      if (earnedBadgeIds.includes(achievement.badgeId)) continue;

      let earned = false;
      const { type, threshold, subject } = achievement.criteria;

      switch (type) {
        case 'streak':
          earned = user.streak >= threshold;
          break;
        case 'lesson_count':
          earned = user.totalLessonsCompleted >= threshold;
          break;
        case 'quiz_count':
          earned = user.totalQuizzesTaken >= threshold;
          break;
        case 'level':
          earned = user.level >= threshold;
          break;
        case 'xp':
          earned = user.xp >= threshold;
          break;
        default:
          break;
      }

      if (earned) {
        user.achievements.push({
          badgeId: achievement.badgeId,
          badgeName: achievement.badgeName,
          description: achievement.description,
          icon: achievement.icon,
          earnedAt: new Date(),
        });

        // Award XP for earning achievement
        user.xp += achievement.xpReward || 50;
        user.level = Math.floor(user.xp / 500) + 1;

        newlyEarned.push(achievement);
        logger.info(`Achievement earned: User ${userId} earned "${achievement.badgeName}"`);
      }
    }

    if (newlyEarned.length > 0) {
      await user.save();
    }

    return newlyEarned;
  } catch (error) {
    logger.error(`Achievement check error: ${error.message}`);
    return [];
  }
};

/**
 * Update user streak
 */
const updateUserStreak = async (userId) => {
  try {
    const user = await User.findById(userId);
    if (!user) return null;

    const oldStreak = user.streak;
    user.updateStreak();

    // Award streak XP
    let xpBonus = 0;
    if (user.streak > oldStreak) {
      xpBonus = XP_REWARDS.dailyStreak;
      user.xp += xpBonus;
      // Weekly streak bonus
      if (user.streak % 7 === 0) {
        user.xp += XP_REWARDS.weeklyStreak;
        xpBonus += XP_REWARDS.weeklyStreak;
      }
      user.level = Math.floor(user.xp / 500) + 1;
    }

    await user.save();
    return { streak: user.streak, xpBonus };
  } catch (error) {
    logger.error(`Streak update error: ${error.message}`);
    return null;
  }
};

/**
 * Seed default achievements
 */
const seedAchievements = async () => {
  const defaults = [
    { badgeId: 'first_lesson', badgeName: 'First Step', description: 'Complete your first lesson', icon: '🎓', category: 'lessons', rarity: 'common', xpReward: 100, criteria: { type: 'lesson_count', threshold: 1 } },
    { badgeId: 'lessons_10', badgeName: 'Dedicated Learner', description: 'Complete 10 lessons', icon: '📚', category: 'lessons', rarity: 'common', xpReward: 200, criteria: { type: 'lesson_count', threshold: 10 } },
    { badgeId: 'lessons_50', badgeName: 'Scholar', description: 'Complete 50 lessons', icon: '🏆', category: 'lessons', rarity: 'rare', xpReward: 500, criteria: { type: 'lesson_count', threshold: 50 } },
    { badgeId: 'streak_3', badgeName: 'On Fire', description: '3-day learning streak', icon: '🔥', category: 'streak', rarity: 'common', xpReward: 75, criteria: { type: 'streak', threshold: 3 } },
    { badgeId: 'streak_7', badgeName: 'Week Warrior', description: '7-day learning streak', icon: '⚡', category: 'streak', rarity: 'uncommon', xpReward: 200, criteria: { type: 'streak', threshold: 7 } },
    { badgeId: 'streak_30', badgeName: 'Unstoppable', description: '30-day learning streak', icon: '🌟', category: 'streak', rarity: 'legendary', xpReward: 1000, criteria: { type: 'streak', threshold: 30 } },
    { badgeId: 'first_quiz', badgeName: 'Quiz Taker', description: 'Complete your first quiz', icon: '✅', category: 'quiz', rarity: 'common', xpReward: 50, criteria: { type: 'quiz_count', threshold: 1 } },
    { badgeId: 'quiz_20', badgeName: 'Quiz Master', description: 'Complete 20 quizzes', icon: '🎯', category: 'quiz', rarity: 'uncommon', xpReward: 300, criteria: { type: 'quiz_count', threshold: 20 } },
    { badgeId: 'level_5', badgeName: 'Rising Star', description: 'Reach Level 5', icon: '⭐', category: 'milestone', rarity: 'uncommon', xpReward: 250, criteria: { type: 'level', threshold: 5 } },
    { badgeId: 'level_10', badgeName: 'Expert', description: 'Reach Level 10', icon: '💎', category: 'milestone', rarity: 'epic', xpReward: 500, criteria: { type: 'level', threshold: 10 } },
    { badgeId: 'xp_1000', badgeName: 'XP Hunter', description: 'Earn 1000 XP', icon: '💰', category: 'milestone', rarity: 'common', xpReward: 100, criteria: { type: 'xp', threshold: 1000 } },
    { badgeId: 'xp_5000', badgeName: 'XP Legend', description: 'Earn 5000 XP', icon: '👑', category: 'milestone', rarity: 'epic', xpReward: 500, criteria: { type: 'xp', threshold: 5000 } },
  ];

  for (const ach of defaults) {
    await Achievement.findOneAndUpdate(
      { badgeId: ach.badgeId },
      ach,
      { upsert: true, new: true }
    );
  }
  logger.info('Default achievements seeded.');
};

module.exports = { awardXP, checkAndAwardAchievements, updateUserStreak, seedAchievements, XP_REWARDS };
