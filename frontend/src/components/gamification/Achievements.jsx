import { useState } from 'react';
import { motion } from 'framer-motion';
import BadgeCard from './BadgeCard';

const categories = ['All', 'lessons', 'quizzes', 'streaks', 'levels', 'xp'];

const Achievements = ({ achievements = [], userAchievements = [] }) => {
  const [filter, setFilter] = useState('All');

  const earnedIds = new Set(userAchievements.map(a => a.achievementId || a._id));

  const filtered = filter === 'All'
    ? achievements
    : achievements.filter(a => a.category === filter);

  const earnedCount = achievements.filter(a => earnedIds.has(a._id || a.badgeId)).length;

  return (
    <div>
      {/* Stats */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            <span className="font-bold text-gray-900 dark:text-white">{earnedCount}</span> / {achievements.length} unlocked
          </p>
          <div className="h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full mt-1 w-32">
            <div
              className="h-full bg-indigo-500 rounded-full transition-all"
              style={{ width: `${achievements.length ? (earnedCount / achievements.length) * 100 : 0}%` }}
            />
          </div>
        </div>
      </div>

      {/* Category filter */}
      <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1 mb-5">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`flex-shrink-0 px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
              filter === cat
                ? 'bg-indigo-500 text-white'
                : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
            }`}
          >
            {cat.charAt(0).toUpperCase() + cat.slice(1)}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
        {filtered.map((achievement, i) => (
          <motion.div
            key={achievement._id || achievement.badgeId}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.04 }}
          >
            <BadgeCard
              achievement={achievement}
              earned={earnedIds.has(achievement._id || achievement.badgeId)}
            />
          </motion.div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-8 text-gray-500 dark:text-gray-400">
          No achievements in this category yet.
        </div>
      )}
    </div>
  );
};

export default Achievements;
