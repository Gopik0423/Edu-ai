import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Brain, CheckCircle, XCircle, Trophy, ArrowRight, BookOpen, Target, Zap } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import userService from '../services/userService';
import quizService from '../services/quizService';
import StatsCard from '../components/dashboard/StatsCard';
import StreakCounter from '../components/dashboard/StreakCounter';
import RecommendedTopics from '../components/dashboard/RecommendedTopics';
import ProgressChart from '../components/dashboard/ProgressChart';
import ActivityFeed from '../components/dashboard/ActivityFeed';
import SkeletonLoader from '../components/common/SkeletonLoader';

const DashboardPage = () => {
  const { user } = useAuth();
  const [dashData, setDashData] = useState(null);
  const [quizHistory, setQuizHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const [dashRes, quizRes] = await Promise.all([
          userService.getDashboard(),
          quizService.getQuizHistory(),
        ]);
        setDashData(dashRes.data.data);
        setQuizHistory(quizRes.data?.data?.attempts?.slice(0, 5) || []);
      } catch {
        // Non-critical — show fallback data
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const stats = dashData ? [
    { title: 'Lessons Completed', value: dashData.lessonsCompleted ?? 0, icon: BookOpen, color: 'blue', trend: undefined },
    { title: 'Quizzes Taken', value: dashData.quizzesTaken ?? 0, icon: Brain, color: 'violet', trend: undefined },
    { title: 'Average Score', value: `${dashData.averageScore ?? 0}%`, icon: Target, color: 'green', trend: undefined },
    { title: 'Total XP', value: (dashData.xp ?? user?.xp ?? 0).toLocaleString(), icon: Zap, color: 'orange', trend: undefined },
  ] : [];

  return (
    <div className="space-y-6">
      {/* Greeting */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Good {new Date().getHours() < 12 ? 'Morning' : new Date().getHours() < 18 ? 'Afternoon' : 'Evening'}, {user?.name?.split(' ')[0]}! 👋
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">
          {user?.board} · {user?.class ? `Class ${user.class}` : 'Teacher'} · Level {user?.level || 1}
        </p>
      </motion.div>

      {/* Stats row */}
      {loading ? (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => <SkeletonLoader key={i} variant="card" />)}
        </div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((s, i) => (
            <StatsCard key={s.title} title={s.title} value={s.value} icon={s.icon} color={s.color} trend={s.trend} delay={i * 0.08} />
          ))}
        </div>
      )}

      {/* Main content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left column */}
        <div className="lg:col-span-2 space-y-6">
          <ProgressChart
            subjectProgress={dashData?.subjectProgress}
            weeklyData={dashData?.weeklyActivity}
          />
          <ActivityFeed
            recentActivity={dashData?.recentActivity || []}
            recentQuizzes={dashData?.recentQuizzes || []}
          />
        </div>

        {/* Right column */}
        <div className="space-y-6">
          <StreakCounter
            streak={dashData?.streak ?? user?.streak ?? 0}
            longestStreak={dashData?.longestStreak ?? user?.longestStreak ?? 0}
          />
          <RecommendedTopics
            recommendations={dashData?.recommendations || []}
            loading={loading}
          />
        </div>
      </div>

      {/* Assessment History */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="card"
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Brain className="w-5 h-5 text-indigo-500" />
            <h2 className="text-lg font-bold text-gray-900 dark:text-white">Recent Assessments</h2>
          </div>
          <Link to="/quiz" className="flex items-center gap-1 text-sm text-indigo-500 hover:text-indigo-400">
            Take Quiz <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {quizHistory.length === 0 ? (
          <div className="text-center py-8">
            <Trophy className="w-10 h-10 text-gray-300 dark:text-gray-600 mx-auto mb-3" />
            <p className="text-gray-500 dark:text-gray-400 text-sm">No assessments yet. Take your first quiz!</p>
            <Link to="/generate" className="mt-3 inline-block px-4 py-2 bg-indigo-500 text-white text-sm rounded-xl hover:bg-indigo-600 transition-colors">
              Generate a Quiz
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {quizHistory.map((attempt, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center gap-4 p-3 rounded-xl bg-gray-50 dark:bg-gray-800/50 border border-gray-100 dark:border-gray-700"
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                  attempt.passed ? 'bg-green-100 dark:bg-green-900/30' : 'bg-red-100 dark:bg-red-900/30'
                }`}>
                  {attempt.passed
                    ? <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
                    : <XCircle className="w-5 h-5 text-red-500 dark:text-red-400" />
                  }
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">
                    {attempt.quizId?.title || 'Quiz'}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {attempt.quizId?.subject} · {new Date(attempt.completedAt).toLocaleDateString()}
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <p className={`text-lg font-bold ${
                    attempt.percentage >= 80 ? 'text-green-600 dark:text-green-400'
                    : attempt.percentage >= 50 ? 'text-yellow-600 dark:text-yellow-400'
                    : 'text-red-600 dark:text-red-400'
                  }`}>{attempt.percentage}%</p>
                  <p className="text-xs text-gray-400">{attempt.score}/{attempt.totalPoints} pts</p>
                </div>
                <div className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                  attempt.passed
                    ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                    : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                }`}>
                  {attempt.passed ? 'Passed' : 'Failed'}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default DashboardPage;
