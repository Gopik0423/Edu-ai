import { motion } from 'framer-motion';
import { formatRelativeTime } from '../../utils/helpers';

const ActivityIcon = ({ type }) => {
  const map = {
    lesson: { icon: '📖', bg: 'bg-blue-100 dark:bg-blue-900/30', text: 'text-blue-600 dark:text-blue-400' },
    quiz: { icon: '🧠', bg: 'bg-purple-100 dark:bg-purple-900/30', text: 'text-purple-600 dark:text-purple-400' },
    achievement: { icon: '🏆', bg: 'bg-yellow-100 dark:bg-yellow-900/30', text: 'text-yellow-600 dark:text-yellow-400' },
    streak: { icon: '🔥', bg: 'bg-orange-100 dark:bg-orange-900/30', text: 'text-orange-600 dark:text-orange-400' },
  };
  const { icon, bg, text } = map[type] || map.lesson;
  return (
    <div className={`w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 ${bg}`}>
      <span className="text-base">{icon}</span>
    </div>
  );
};

const ActivityFeed = ({ recentActivity = [], recentQuizzes = [] }) => {
  // Merge and sort activities by date
  const activities = [
    ...recentActivity.map(a => ({
      id: a._id || a.lessonId,
      type: 'lesson',
      title: a.title || 'Completed a lesson',
      subject: a.subject,
      xp: 50,
      date: a.completedAt || a.createdAt,
    })),
    ...recentQuizzes.map(q => ({
      id: q._id || q.quizId,
      type: 'quiz',
      title: q.title || 'Completed a quiz',
      subject: q.subject,
      xp: q.xpEarned || 30,
      score: q.percentage,
      date: q.completedAt || q.createdAt,
    })),
  ].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 8);

  if (activities.length === 0) {
    return (
      <div className="card p-5">
        <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Recent Activity</h3>
        <div className="flex flex-col items-center justify-center py-8 text-center">
          <span className="text-4xl mb-3">📚</span>
          <p className="text-gray-500 dark:text-gray-400 text-sm">No activity yet. Start learning!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="card p-5">
      <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Recent Activity</h3>
      <div className="space-y-3">
        {activities.map((item, index) => (
          <motion.div
            key={item.id || index}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
            className="flex items-center gap-3"
          >
            <ActivityIcon type={item.type} />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{item.title}</p>
              <div className="flex items-center gap-2 mt-0.5">
                {item.subject && (
                  <span className="text-xs text-gray-500 dark:text-gray-400">{item.subject}</span>
                )}
                {item.score !== undefined && (
                  <span className={`text-xs font-medium ${item.score >= 70 ? 'text-green-600' : 'text-red-500'}`}>
                    {item.score}%
                  </span>
                )}
              </div>
            </div>
            <div className="text-right flex-shrink-0">
              <p className="text-xs font-medium text-indigo-600 dark:text-indigo-400">+{item.xp} XP</p>
              <p className="text-xs text-gray-400 dark:text-gray-500">
                {item.date ? formatRelativeTime(item.date) : ''}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default ActivityFeed;
