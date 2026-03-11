import { motion } from 'framer-motion';

const StreakCounter = ({ streak, longestStreak }) => {
  const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  const today = new Date().getDay();
  // Map Sunday=0 to index 6, Monday=1 to index 0
  const todayIdx = today === 0 ? 6 : today - 1;

  return (
    <div className="card p-5">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-semibold text-gray-900 dark:text-white">Learning Streak</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">Keep it going!</p>
        </div>
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="text-4xl streak-fire"
        >
          🔥
        </motion.div>
      </div>

      <div className="flex items-end gap-6 mb-4">
        <div>
          <p className="text-5xl font-black text-orange-500">{streak}</p>
          <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">day streak</p>
        </div>
        <div className="mb-1">
          <p className="text-2xl font-bold text-gray-700 dark:text-gray-300">{longestStreak}</p>
          <p className="text-xs text-gray-500 dark:text-gray-400">best streak</p>
        </div>
      </div>

      {/* Week indicator */}
      <div className="flex gap-2">
        {days.map((day, idx) => {
          // Mark the last `streak` days up to and including today as active
          const isActive = streak > 0 && idx <= todayIdx && idx >= todayIdx - (streak - 1);
          const isToday = idx === todayIdx;
          return (
            <div key={idx} className="flex-1 flex flex-col items-center gap-1">
              <motion.div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold
                  ${isToday
                    ? 'bg-orange-500 text-white shadow-lg shadow-orange-200 dark:shadow-orange-900/50'
                    : isActive
                    ? 'bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-400 dark:text-gray-600'
                  }`}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: idx * 0.05 }}
              >
                {isActive ? '✓' : day}
              </motion.div>
              <span className="text-xs text-gray-400">{day}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default StreakCounter;
