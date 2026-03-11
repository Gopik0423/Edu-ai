import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import api from '../services/api';
import toast from 'react-hot-toast';

const AdminPage = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [seeding, setSeeding] = useState(false);

  useEffect(() => {
    api.get('/admin/analytics')
      .then(res => setStats(res.data))
      .catch(() => toast.error('Failed to load admin stats'))
      .finally(() => setLoading(false));
  }, []);

  const handleSeedAchievements = async () => {
    setSeeding(true);
    try {
      await api.post('/admin/seed-achievements');
      toast.success('Achievements seeded successfully!');
    } catch {
      toast.error('Failed to seed achievements');
    } finally {
      setSeeding(false);
    }
  };

  if (loading) {
    return (
      <div className="space-y-4 animate-pulse">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="h-20 bg-gray-200 dark:bg-gray-700 rounded-xl" />
        ))}
      </div>
    );
  }

  const statCards = stats ? [
    { label: 'Total Users', value: stats.totalUsers, icon: '👥' },
    { label: 'Total Lessons', value: stats.totalLessons, icon: '📖' },
    { label: 'Total Quizzes', value: stats.totalQuizzes, icon: '🧠' },
    { label: 'Today Registrations', value: stats.todayRegistrations || 0, icon: '✨' },
  ] : [];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Admin Dashboard</h1>
        <button
          onClick={handleSeedAchievements}
          disabled={seeding}
          className="btn-secondary text-sm"
        >
          {seeding ? 'Seeding...' : '🌱 Seed Achievements'}
        </button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="card p-5"
          >
            <span className="text-3xl">{s.icon}</span>
            <p className="text-2xl font-bold text-gray-900 dark:text-white mt-2">{s.value?.toLocaleString()}</p>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">{s.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Board distribution */}
      {stats?.boardDistribution && (
        <div className="card p-5">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Users by Board</h3>
          <div className="space-y-3">
            {stats.boardDistribution.map(b => (
              <div key={b._id} className="flex items-center gap-3">
                <span className="w-16 text-sm text-gray-600 dark:text-gray-400">{b._id || 'Other'}</span>
                <div className="flex-1 h-2.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-indigo-500 rounded-full transition-all duration-500"
                    style={{ width: `${stats.totalUsers ? (b.count / stats.totalUsers) * 100 : 0}%` }}
                  />
                </div>
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300 w-10 text-right">{b.count}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Top subjects */}
      {stats?.topSubjects && (
        <div className="card p-5">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Top Subjects by Lesson Count</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {stats.topSubjects.map((s, i) => (
              <div key={s._id} className="flex items-center gap-2 p-3 bg-gray-50 dark:bg-gray-800/50 rounded-xl">
                <span className="text-lg font-bold text-indigo-500">#{i + 1}</span>
                <div>
                  <p className="text-sm font-medium text-gray-900 dark:text-white">{s._id}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{s.count} lessons</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPage;
