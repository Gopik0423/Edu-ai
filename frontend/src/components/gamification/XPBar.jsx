import { motion } from 'framer-motion';
import { getXPProgress } from '../../utils/helpers';

const XPBar = ({ xp, level, compact = false }) => {
  const { current, needed, percentage } = getXPProgress(xp);

  if (compact) {
    return (
      <div className="space-y-1">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold text-indigo-600 dark:text-indigo-400">Lv. {level}</span>
          <span className="text-gray-500 dark:text-gray-400">{current}/{needed} XP</span>
        </div>
        <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${percentage}%` }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="card p-5">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-lg shadow-md">
            {level}
          </div>
          <div>
            <p className="font-bold text-gray-900 dark:text-white">Level {level}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              {level < 5 ? 'Beginner' : level < 10 ? 'Learner' : level < 20 ? 'Scholar' : 'Expert'}
            </p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-xl font-bold text-indigo-600 dark:text-indigo-400">{xp.toLocaleString()}</p>
          <p className="text-xs text-gray-500 dark:text-gray-400">Total XP</p>
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-600 dark:text-gray-400">Progress to Level {level + 1}</span>
          <span className="font-medium text-gray-900 dark:text-white">{current}/{needed} XP</span>
        </div>
        <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-full relative"
            initial={{ width: 0 }}
            animate={{ width: `${percentage}%` }}
            transition={{ duration: 1, ease: 'easeOut' }}
          >
            <div className="absolute inset-0 bg-white/30 rounded-full animate-pulse" />
          </motion.div>
        </div>
        <p className="text-xs text-gray-500 dark:text-gray-400 text-right">
          {needed - current} XP to next level
        </p>
      </div>
    </div>
  );
};

export default XPBar;
