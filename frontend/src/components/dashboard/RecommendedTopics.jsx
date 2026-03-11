import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Sparkles, ChevronRight, Clock, BookOpen } from 'lucide-react';
import { getSubjectColor, getDifficultyColor } from '../../utils/helpers';

const RecommendedTopics = ({ recommendations, isLoading, subject }) => {
  if (isLoading) {
    return (
      <div className="card p-5">
        <div className="skeleton h-5 w-40 mb-4" />
        {[1, 2, 3].map(i => (
          <div key={i} className="flex gap-3 mb-3">
            <div className="skeleton w-10 h-10 rounded-xl" />
            <div className="flex-1 space-y-2">
              <div className="skeleton h-4 w-3/4" />
              <div className="skeleton h-3 w-1/2" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (!recommendations || recommendations.length === 0) {
    return (
      <div className="card p-5 text-center">
        <BookOpen className="w-8 h-8 text-gray-400 mx-auto mb-2" />
        <p className="text-gray-500 dark:text-gray-400 text-sm">
          Generate content to get personalized recommendations!
        </p>
      </div>
    );
  }

  return (
    <div className="card p-5">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-blue-600 dark:text-blue-400" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white">Recommended Next</h3>
            <p className="text-xs text-gray-500 dark:text-gray-400">AI-curated for you</p>
          </div>
        </div>
        <Link to="/generate" className="text-sm text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1">
          Explore <ChevronRight className="w-3 h-3" />
        </Link>
      </div>

      <div className="space-y-3">
        {recommendations.slice(0, 4).map((rec, idx) => {
          const subjectColor = getSubjectColor(subject || 'Default');
          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800/50 cursor-pointer group transition-colors"
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg shrink-0
                ${subjectColor.bg} ${subject ? '' : 'bg-gradient-to-br from-blue-100 to-violet-100 dark:from-blue-900/30 dark:to-violet-900/30'}`}>
                {['📐', '🔬', '📝', '🌍', '💻'][idx % 5]}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-gray-900 dark:text-white text-sm truncate">{rec.topic}</p>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className={`text-xs px-1.5 py-0.5 rounded ${getDifficultyColor(rec.difficulty)}`}>
                    {rec.difficulty}
                  </span>
                  <span className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
                    <Clock className="w-3 h-3" /> {rec.estimatedTime}m
                  </span>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-blue-500 transition-colors shrink-0" />
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default RecommendedTopics;
