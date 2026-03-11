import { motion } from 'framer-motion';
import { generateAvatarInitials } from '../../utils/helpers';
import { useAuth } from '../../context/AuthContext';

const medalColors = { 1: '🥇', 2: '🥈', 3: '🥉' };

const Leaderboard = ({ users = [], loading }) => {
  const { user } = useAuth();

  if (loading) {
    return (
      <div className="card p-5 space-y-3">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="flex items-center gap-3 animate-pulse">
            <div className="w-8 h-8 bg-gray-200 dark:bg-gray-700 rounded-full" />
            <div className="w-10 h-10 bg-gray-200 dark:bg-gray-700 rounded-full" />
            <div className="flex-1 h-4 bg-gray-200 dark:bg-gray-700 rounded" />
            <div className="w-16 h-4 bg-gray-200 dark:bg-gray-700 rounded" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="card overflow-hidden">
      <div className="p-5 border-b border-gray-200 dark:border-gray-700">
        <h3 className="font-bold text-gray-900 dark:text-white text-lg">🏆 Leaderboard</h3>
        <p className="text-sm text-gray-500 dark:text-gray-400">Top learners this week</p>
      </div>
      <div className="divide-y divide-gray-100 dark:divide-gray-800">
        {users.map((u, i) => {
          const isMe = u._id === user?._id || u.isCurrentUser;
          return (
            <motion.div
              key={u._id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className={`flex items-center gap-3 px-5 py-3.5 transition-colors ${isMe ? 'bg-indigo-50 dark:bg-indigo-900/20' : 'hover:bg-gray-50 dark:hover:bg-gray-800/50'}`}
            >
              {/* Rank */}
              <div className="w-8 text-center">
                {medalColors[i + 1] ? (
                  <span className="text-xl">{medalColors[i + 1]}</span>
                ) : (
                  <span className="text-sm font-bold text-gray-500 dark:text-gray-400">#{i + 1}</span>
                )}
              </div>

              {/* Avatar */}
              <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white flex-shrink-0 ${isMe ? 'ring-2 ring-indigo-500' : ''}`}
                style={{ background: `hsl(${(u.name?.charCodeAt(0) || 65) * 7}, 65%, 50%)` }}>
                {generateAvatarInitials(u.name)}
              </div>

              {/* Name + class */}
              <div className="flex-1 min-w-0">
                <p className={`text-sm font-semibold truncate ${isMe ? 'text-indigo-700 dark:text-indigo-300' : 'text-gray-900 dark:text-white'}`}>
                  {u.name} {isMe && <span className="text-xs font-normal">(You)</span>}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Lv. {u.level} · {u.board || 'CBSE'}
                </p>
              </div>

              {/* XP */}
              <div className="text-right">
                <p className="text-sm font-bold text-indigo-600 dark:text-indigo-400">{u.weeklyXP?.toLocaleString() || u.xp?.toLocaleString()} XP</p>
                <p className="text-xs text-gray-400 dark:text-gray-500">this week</p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default Leaderboard;
