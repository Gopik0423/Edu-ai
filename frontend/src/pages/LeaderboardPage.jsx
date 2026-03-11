import { useEffect, useState } from 'react';
import userService from '../services/userService';
import Leaderboard from '../components/gamification/Leaderboard';

const LeaderboardPage = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [period, setPeriod] = useState('weekly');

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const res = await userService.getLeaderboard(period);
        setUsers(res.data.leaderboard || []);
      } catch {
        // silently fail
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [period]);

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Leaderboard</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Compete with students across India</p>
        </div>
        <div className="flex gap-2">
          {['weekly', 'alltime'].map(p => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                period === p ? 'bg-indigo-500 text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'
              }`}
            >
              {p === 'weekly' ? '📅 This Week' : '🏆 All Time'}
            </button>
          ))}
        </div>
      </div>

      <Leaderboard users={users} loading={loading} />
    </div>
  );
};

export default LeaderboardPage;
