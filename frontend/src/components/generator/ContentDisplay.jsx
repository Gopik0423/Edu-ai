import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { exportToPDF } from '../../utils/helpers';
import VideoSuggestions from '../common/VideoSuggestions';

const tabs = [
  { key: 'explanation', label: '📖 Explanation' },
  { key: 'keyPoints', label: '🔑 Key Points' },
  { key: 'examples', label: '💡 Examples' },
  { key: 'practiceQuestions', label: '✏️ Practice' },
  { key: 'summary', label: '📋 Summary' },
];

const ContentDisplay = ({ lesson, onGenerateQuiz, quizLoading }) => {
  const [activeTab, setActiveTab] = useState('explanation');
  const [bookmarked, setBookmarked] = useState(false);

  if (!lesson) return null;

  const handleExport = () => {
    const content = `
${lesson.topic} — ${lesson.subject} | Class ${lesson.class} | ${lesson.board}

EXPLANATION
${lesson.explanation}

KEY POINTS
${lesson.keyPoints?.map((p, i) => `${i + 1}. ${p}`).join('\n') || ''}

EXAMPLES
${lesson.examples?.map((e, i) => `${i + 1}. ${e}`).join('\n') || ''}

PRACTICE QUESTIONS
${lesson.practiceQuestions?.map((q, i) => `${i + 1}. ${q}`).join('\n') || ''}

SUMMARY
${lesson.summary}
    `.trim();
    exportToPDF(content, `${lesson.topic}-${lesson.subject}`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="card overflow-hidden"
    >
      {/* Header */}
      <div className="p-5 bg-gradient-to-r from-indigo-500 to-purple-600 text-white">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold">{lesson.topic}</h2>
            <div className="flex flex-wrap items-center gap-2 mt-2">
              <span className="bg-white/20 px-2.5 py-0.5 rounded-full text-xs">{lesson.subject}</span>
              <span className="bg-white/20 px-2.5 py-0.5 rounded-full text-xs">Class {lesson.class}</span>
              <span className="bg-white/20 px-2.5 py-0.5 rounded-full text-xs">{lesson.board}</span>
              {lesson.language && lesson.language !== 'English' && (
                <span className="bg-white/20 px-2.5 py-0.5 rounded-full text-xs">{lesson.language}</span>
              )}
              <span className="bg-white/20 px-2.5 py-0.5 rounded-full text-xs capitalize">{lesson.difficultyLevel}</span>
            </div>
          </div>
          <div className="flex items-center gap-2 flex-shrink-0">
            <button
              onClick={() => setBookmarked(b => !b)}
              className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
              title="Bookmark"
            >
              {bookmarked ? '🔖' : '📌'}
            </button>
            <button
              onClick={handleExport}
              className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
              title="Export PDF"
            >
              📥
            </button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex overflow-x-auto scrollbar-hide border-b border-gray-200 dark:border-gray-700">
        {tabs.map(tab => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`flex-shrink-0 px-4 py-3 text-sm font-medium transition-colors ${
              activeTab === tab.key
                ? 'border-b-2 border-indigo-500 text-indigo-600 dark:text-indigo-400'
                : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="p-5">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.15 }}
          >
            {activeTab === 'explanation' && (
              <div className="lesson-content text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-wrap">
                {lesson.explanation}
              </div>
            )}

            {activeTab === 'keyPoints' && (
              <ul className="space-y-2">
                {(lesson.keyPoints || []).map((point, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="flex items-start gap-3 text-gray-700 dark:text-gray-300"
                  >
                    <span className="w-6 h-6 rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 flex items-center justify-center flex-shrink-0 text-xs font-bold mt-0.5">
                      {i + 1}
                    </span>
                    <span>{point}</span>
                  </motion.li>
                ))}
              </ul>
            )}

            {activeTab === 'examples' && (
              <div className="space-y-3">
                {(lesson.examples || []).map((ex, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="bg-amber-50 dark:bg-amber-900/10 border border-amber-200 dark:border-amber-800/30 rounded-xl p-3"
                  >
                    <p className="text-sm text-amber-800 dark:text-amber-300">
                      <span className="font-semibold">Example {i + 1}:</span> {ex}
                    </p>
                  </motion.div>
                ))}
              </div>
            )}

            {activeTab === 'practiceQuestions' && (
              <div className="space-y-3">
                {(lesson.practiceQuestions || []).map((q, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="bg-green-50 dark:bg-green-900/10 border border-green-200 dark:border-green-800/30 rounded-xl p-3"
                  >
                    <p className="text-sm text-green-800 dark:text-green-300">
                      <span className="font-semibold">Q{i + 1}.</span> {q}
                    </p>
                  </motion.div>
                ))}
              </div>
            )}

            {activeTab === 'summary' && (
              <div>
                <div className="bg-blue-50 dark:bg-blue-900/10 border border-blue-200 dark:border-blue-800/30 rounded-xl p-4 mb-4">
                  <p className="text-gray-700 dark:text-gray-300">{lesson.summary}</p>
                </div>
                {lesson.funFacts && lesson.funFacts.length > 0 && (
                  <div>
                    <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">💡 Fun Facts</h4>
                    <ul className="space-y-1.5">
                      {lesson.funFacts.map((fact, i) => (
                        <li key={i} className="text-sm text-gray-600 dark:text-gray-400 flex items-start gap-2">
                          <span className="text-yellow-500">⭐</span> {fact}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Footer Actions */}
      <div className="px-5 pb-5">
        <motion.button
          onClick={() => onGenerateQuiz && onGenerateQuiz(lesson)}
          disabled={quizLoading}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-50"
        >
          {quizLoading ? '⏳ Generating Quiz...' : '🧠 Generate Quiz for This Topic'}
        </motion.button>
      </div>

      {/* Auto Video Suggestions */}
      <div className="px-5 pb-5">
        <VideoSuggestions
          topic={lesson.topic}
          subject={lesson.subject}
          classLevel={lesson.class}
          board={lesson.board}
        />
      </div>
    </motion.div>
  );
};

export default ContentDisplay;
