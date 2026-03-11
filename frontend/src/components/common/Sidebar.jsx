import { NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, Sparkles, BookOpen, Brain, Trophy, User,
  Zap, Target, ChevronRight, X, Shield,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { getXPProgress } from '../../utils/helpers';

const navItems = [
  { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/generate', label: 'AI Generator', icon: Sparkles, badge: 'AI' },
  { path: '/lessons', label: 'My Lessons', icon: BookOpen },
  { path: '/quiz', label: 'Quizzes', icon: Brain },
  { path: '/leaderboard', label: 'Leaderboard', icon: Trophy },
  { path: '/profile', label: 'Profile', icon: User },
];

const Sidebar = ({ isOpen, onClose }) => {
  const { user } = useAuth();
  const location = useLocation();
  const xpProgress = getXPProgress(user?.xp || 0, user?.level || 1);

  return (
    <>
      {/* Mobile overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{ x: isOpen ? 0 : '-100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="fixed top-0 left-0 h-full w-64 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 z-40 flex flex-col lg:translate-x-0 lg:static lg:z-auto"
      >
        {/* Logo */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-gray-200 dark:border-gray-800">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-violet-600 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span className="font-heading font-bold text-xl text-gray-900 dark:text-white">
              Edu<span className="gradient-text">AI</span>
            </span>
          </div>
          <button onClick={onClose} className="p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 lg:hidden">
            <X className="w-4 h-4 text-gray-500" />
          </button>
        </div>

        {/* User XP Card */}
        {user && (
          <div className="mx-3 mt-4 p-3 rounded-xl bg-gradient-to-br from-blue-50 to-violet-50 dark:from-blue-900/20 dark:to-violet-900/20 border border-blue-100 dark:border-blue-800/50">
            <div className="flex items-center justify-between mb-2">
              <div>
                <p className="text-sm font-semibold text-gray-900 dark:text-white">{user.name?.split(' ')[0]}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Level {user.level}</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold text-violet-600 dark:text-violet-400">⭐ {user.xp} XP</p>
                <p className="text-xs text-orange-500">🔥 {user.streak} streak</p>
              </div>
            </div>
            <div className="progress-bar">
              <motion.div
                className="progress-fill"
                initial={{ width: 0 }}
                animate={{ width: `${xpProgress}%` }}
                transition={{ duration: 1, ease: 'easeOut' }}
              />
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              {user.xp % (user.level * 500)} / {user.level * 500} XP to next level
            </p>
          </div>
        )}

        {/* Navigation */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto no-scrollbar">
          {navItems.map(({ path, label, icon: Icon, badge }) => (
            <NavLink
              key={path}
              to={path}
              onClick={onClose}
              className={({ isActive }) =>
                isActive ? 'sidebar-item-active' : 'sidebar-item'
              }
            >
              <Icon className="w-5 h-5 shrink-0" />
              <span className="flex-1">{label}</span>
              {badge && (
                <span className="px-1.5 py-0.5 rounded text-xs font-bold bg-blue-600 text-white">
                  {badge}
                </span>
              )}
              {location.pathname === path && (
                <ChevronRight className="w-4 h-4 ml-auto" />
              )}
            </NavLink>
          ))}

          {user?.role === 'admin' && (
            <NavLink
              to="/admin"
              onClick={onClose}
              className={({ isActive }) =>
                isActive ? 'sidebar-item-active' : 'sidebar-item'
              }
            >
              <Shield className="w-5 h-5 shrink-0" />
              <span>Admin Panel</span>
            </NavLink>
          )}
        </nav>

        {/* Bottom stats */}
        <div className="mx-3 mb-4 p-3 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-700">
          <div className="grid grid-cols-2 gap-3 text-center">
            <div>
              <div className="flex items-center justify-center gap-1">
                <Target className="w-3.5 h-3.5 text-blue-500" />
                <p className="text-sm font-bold text-gray-900 dark:text-white">{user?.totalLessonsCompleted || 0}</p>
              </div>
              <p className="text-xs text-gray-500">Lessons</p>
            </div>
            <div>
              <div className="flex items-center justify-center gap-1">
                <Zap className="w-3.5 h-3.5 text-yellow-500" />
                <p className="text-sm font-bold text-gray-900 dark:text-white">{user?.totalQuizzesTaken || 0}</p>
              </div>
              <p className="text-xs text-gray-500">Quizzes</p>
            </div>
          </div>
        </div>
      </motion.aside>
    </>
  );
};

export default Sidebar;
