import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Brain, Filter, Clock, BarChart2, Search, ChevronRight, Plus } from 'lucide-react';
import quizService from '../services/quizService';
import AppLayout from '../components/common/AppLayout';
import LoadingSpinner from '../components/common/LoadingSpinner';
import SkeletonLoader from '../components/common/SkeletonLoader';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const SUBJECTS = ['Mathematics', 'Science', 'English', 'Social Studies', 'History', 'Geography', 'Physics', 'Chemistry', 'Biology', 'Computer Science'];
const CLASSES = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
const DIFFICULTY_COLORS = {
  easy: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
  medium: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
  hard: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
  mixed: 'bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-400',
};

const QuizCard = ({ quiz, onStart }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    whileHover={{ y: -4 }}
    className="card p-5 cursor-pointer group"
    onClick={() => onStart(quiz._id)}
  >
    <div className="flex items-start justify-between gap-3 mb-3">
      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-blue-600 flex items-center justify-center shrink-0">
        <Brain className="w-5 h-5 text-white" />
      </div>
      <span className={`text-xs font-medium px-2 py-1 rounded-full ${DIFFICULTY_COLORS[quiz.difficultyLevel] || DIFFICULTY_COLORS.mixed}`}>
        {quiz.difficultyLevel || 'Mixed'}
      </span>
    </div>

    <h3 className="font-semibold text-gray-900 dark:text-white text-sm leading-tight mb-1 group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors">
      {quiz.title}
    </h3>
    <p className="text-xs text-gray-500 dark:text-gray-400 mb-3">
      {quiz.subject} &bull; Class {quiz.class} &bull; {quiz.board || 'CBSE'}
    </p>

    <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
      <span className="flex items-center gap-1">
        <BarChart2 className="w-3.5 h-3.5" />
        {quiz.questions?.length || 0} Qs
      </span>
      <span className="flex items-center gap-1">
        <Clock className="w-3.5 h-3.5" />
        {Math.round((quiz.timeLimit || 600) / 60)} min
      </span>
      <span className="flex items-center gap-1 text-violet-500 font-medium">
        Start <ChevronRight className="w-3.5 h-3.5" />
      </span>
    </div>
  </motion.div>
);

const QuizListPage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState('');
  const [subject, setSubject] = useState(user?.subjects?.[0] || '');
  const [classLevel, setClassLevel] = useState(user?.class || '');

  const fetchQuizzes = async (p = 1, sub = subject, cls = classLevel) => {
    setLoading(true);
    try {
      const params = { page: p, limit: 12 };
      if (sub) params.subject = sub;
      if (cls) params.class = cls;
      const res = await quizService.getQuizzes(params);
      const { quizzes: list, pages } = res.data.data;
      setQuizzes(list || []);
      setTotalPages(pages || 1);
      setPage(p);
    } catch {
      toast.error('Failed to load quizzes');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuizzes(1, subject, classLevel);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [subject, classLevel]);

  const filtered = search.trim()
    ? quizzes.filter(q =>
        q.title?.toLowerCase().includes(search.toLowerCase()) ||
        q.topic?.toLowerCase().includes(search.toLowerCase())
      )
    : quizzes;

  return (
    <AppLayout>
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-heading font-bold text-gray-900 dark:text-white flex items-center gap-2">
              <Brain className="w-7 h-7 text-violet-500" /> Quizzes
            </h1>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              Browse and take AI-generated assessments
            </p>
          </div>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => navigate('/generate')}
            className="btn-primary flex items-center gap-2 self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" /> Generate New Quiz
          </motion.button>
        </div>

        {/* Filters */}
        <div className="card p-4 mb-6 flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search quizzes..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="input-field pl-9 w-full text-sm"
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-gray-400 shrink-0" />
            <select
              value={subject}
              onChange={e => setSubject(e.target.value)}
              className="input-field text-sm"
            >
              <option value="">All Subjects</option>
              {/* user's subjects first */}
              {user?.subjects?.map(s => (
                <option key={s} value={s}>{s}</option>
              ))}
              {SUBJECTS.filter(s => !user?.subjects?.includes(s)).map(s => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
            <select
              value={classLevel}
              onChange={e => setClassLevel(e.target.value)}
              className="input-field text-sm"
            >
              <option value="">All Classes</option>
              {CLASSES.map(c => (
                <option key={c} value={c}>Class {c}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Quiz Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <SkeletonLoader key={i} className="h-40 rounded-2xl" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20">
            <Brain className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
            <p className="text-gray-500 dark:text-gray-400 text-lg font-medium">No quizzes found</p>
            <p className="text-gray-400 dark:text-gray-500 text-sm mt-1 mb-6">
              {search ? 'Try a different search term' : 'Be the first to generate one!'}
            </p>
            <button
              onClick={() => navigate('/generate')}
              className="btn-primary inline-flex items-center gap-2"
            >
              <Plus className="w-4 h-4" /> Generate a Quiz
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-6">
              {filtered.map((quiz, i) => (
                <QuizCard key={quiz._id} quiz={quiz} onStart={id => navigate(`/quiz/${id}`)} />
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2">
                <button
                  disabled={page <= 1}
                  onClick={() => fetchQuizzes(page - 1)}
                  className="btn-secondary text-sm disabled:opacity-40"
                >
                  Previous
                </button>
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  Page {page} of {totalPages}
                </span>
                <button
                  disabled={page >= totalPages}
                  onClick={() => fetchQuizzes(page + 1)}
                  className="btn-secondary text-sm disabled:opacity-40"
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </AppLayout>
  );
};

export default QuizListPage;
