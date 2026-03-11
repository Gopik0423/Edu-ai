import { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import contentService from '../services/contentService';
import { SUBJECTS, BOARDS } from '../utils/constants';
import SkeletonLoader from '../components/common/SkeletonLoader';
import { formatRelativeTime, getDifficultyColor } from '../utils/helpers';

const LessonsPage = () => {
  const [lessons, setLessons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [filters, setFilters] = useState({ subject: '', board: '', difficulty: '' });

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const params = { page, limit: 12, ...Object.fromEntries(Object.entries(filters).filter(([, v]) => v)) };
      const res = await contentService.getLessons(params);
      setLessons(res.data.data?.lessons || []);
      setTotalPages(res.data.data?.pagination?.pages || 1);
    } catch {
      setLessons([]);
    } finally {
      setLoading(false);
    }
  }, [page, filters]);

  useEffect(() => { load(); }, [load]);

  const setFilter = (k, v) => { setFilters(p => ({ ...p, [k]: v })); setPage(1); };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">All Lessons</h1>
        <Link to="/generate" className="btn-primary text-sm">+ Generate New</Link>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        <select
          value={filters.subject}
          onChange={e => setFilter('subject', e.target.value)}
          className="input-field w-auto text-sm"
        >
          <option value="">All Subjects</option>
          {SUBJECTS.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
        <select
          value={filters.board}
          onChange={e => setFilter('board', e.target.value)}
          className="input-field w-auto text-sm"
        >
          <option value="">All Boards</option>
          {BOARDS.map(b => <option key={b} value={b}>{b}</option>)}
        </select>
        <select
          value={filters.difficulty}
          onChange={e => setFilter('difficulty', e.target.value)}
          className="input-field w-auto text-sm"
        >
          <option value="">Any Difficulty</option>
          <option value="beginner">Beginner</option>
          <option value="intermediate">Intermediate</option>
          <option value="advanced">Advanced</option>
        </select>
        {(filters.subject || filters.board || filters.difficulty) && (
          <button
            onClick={() => setFilters({ subject: '', board: '', difficulty: '' })}
            className="btn-secondary text-sm"
          >
            Clear Filters
          </button>
        )}
      </div>

      {/* Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(6)].map((_, i) => <SkeletonLoader key={i} variant="lesson" />)}
        </div>
      ) : lessons.length === 0 ? (
        <div className="text-center py-20 card">
          <span className="text-5xl mb-4 block">📚</span>
          <p className="text-gray-500 dark:text-gray-400">No lessons found. Try changing filters or generate a new lesson.</p>
          <Link to="/generate" className="btn-primary mt-4 inline-block">Generate Lesson</Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {lessons.map((lesson, i) => (
            <motion.div
              key={lesson._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
            >
              <Link to={`/lessons/${lesson._id}`} className="block card p-5 hover:-translate-y-1 transition-transform duration-200">
                <div className="flex items-start justify-between mb-3">
                  <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${getDifficultyColor(lesson.difficultyLevel)}`}>
                    {lesson.difficultyLevel}
                  </span>
                  <span className="text-xs text-gray-400 dark:text-gray-500">{formatRelativeTime(lesson.createdAt)}</span>
                </div>
                <h3 className="font-bold text-gray-900 dark:text-white mb-1 line-clamp-2">{lesson.topic}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">{lesson.subject} · Class {lesson.class} · {lesson.board}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">{lesson.summary}</p>
                {lesson.language && lesson.language !== 'English' && (
                  <span className="mt-3 inline-block text-xs bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 px-2 py-0.5 rounded-full">
                    {lesson.language}
                  </span>
                )}
              </Link>
            </motion.div>
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center gap-2">
          <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} className="btn-secondary text-sm disabled:opacity-40">← Prev</button>
          <span className="px-4 py-2 text-sm text-gray-600 dark:text-gray-400">Page {page} / {totalPages}</span>
          <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages} className="btn-secondary text-sm disabled:opacity-40">Next →</button>
        </div>
      )}
    </div>
  );
};

export default LessonsPage;
