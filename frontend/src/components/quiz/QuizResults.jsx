import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const ScoreCircle = ({ percentage }) => {
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const color = percentage >= 80 ? '#22c55e' : percentage >= 50 ? '#f97316' : '#ef4444';

  return (
    <div className="relative w-36 h-36 mx-auto">
      <svg width="144" height="144" className="rotate-[-90deg]">
        <circle cx="72" cy="72" r={radius} fill="none" stroke="currentColor" strokeWidth="10"
          className="text-gray-200 dark:text-gray-700" />
        <motion.circle
          cx="72" cy="72" r={radius} fill="none" stroke={color} strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: circumference - (percentage / 100) * circumference }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <motion.span
          className="text-3xl font-bold text-gray-900 dark:text-white"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6 }}
        >
          {percentage}%
        </motion.span>
      </div>
    </div>
  );
};

const QuizResults = ({ results, quiz, onRetry }) => {
  const navigate = useNavigate();
  const { percentage, evaluatedAnswers, xpEarned, answers, score, totalPoints } = results;
  const correctAnswers = evaluatedAnswers ? evaluatedAnswers.filter(a => a.isCorrect).length : score || 0;
  const totalQuestions = evaluatedAnswers ? evaluatedAnswers.length : (quiz?.questions?.length || 0);

  const grade = percentage >= 90 ? 'A+' : percentage >= 80 ? 'A' : percentage >= 70 ? 'B' :
    percentage >= 60 ? 'C' : percentage >= 50 ? 'D' : 'F';
  const message = percentage === 100 ? '🏆 Perfect Score!' : percentage >= 80 ? '🌟 Excellent!' :
    percentage >= 60 ? '👍 Good job!' : percentage >= 40 ? '📚 Keep practicing!' : '😅 Don\'t give up!';

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-2xl mx-auto space-y-5"
    >
      {/* Score card */}
      <div className="card p-8 text-center">
        <motion.p className="text-2xl font-bold text-gray-900 dark:text-white mb-2"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
          {message}
        </motion.p>
        <ScoreCircle percentage={percentage} />
        <div className="mt-4 flex justify-center gap-8">
          <div>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">{correctAnswers}/{totalQuestions}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">Correct</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">+{xpEarned}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">XP Earned</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">{grade}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">Grade</p>
          </div>
        </div>
      </div>

      {/* Question review */}
      {answers && answers.length > 0 && (
        <div className="card p-5">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Review Answers</h3>
          <div className="space-y-3">
            {quiz?.questions?.map((q, i) => {
              const userAnswer = answers[i];
              const correct = q.options[userAnswer]?.isCorrect;
              const correctOption = q.options.findIndex(o => o.isCorrect);
              return (
                <div key={i} className={`p-3 rounded-xl border ${correct ? 'border-green-300 bg-green-50 dark:bg-green-900/10 dark:border-green-800/30' : 'border-red-300 bg-red-50 dark:bg-red-900/10 dark:border-red-800/30'}`}>
                  <div className="flex items-start gap-2">
                    <span className="text-lg flex-shrink-0">{correct ? '✅' : '❌'}</span>
                    <div>
                      <p className="text-sm font-medium text-gray-900 dark:text-white">{q.questionText}</p>
                      <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                        Your answer: <span className={correct ? 'text-green-600 dark:text-green-400 font-medium' : 'text-red-600 dark:text-red-400 font-medium line-through'}>
                          {q.options[userAnswer]?.text || 'Not answered'}
                        </span>
                      </p>
                      {!correct && (
                        <p className="text-xs text-green-600 dark:text-green-400 mt-0.5">
                          Correct: <span className="font-medium">{q.options[correctOption]?.text}</span>
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-3">
        {onRetry && (
          <button onClick={onRetry} className="btn-secondary flex-1">
            🔄 Retry Quiz
          </button>
        )}
        <button onClick={() => navigate('/generate')} className="btn-primary flex-1">
          📖 New Lesson
        </button>
      </div>
    </motion.div>
  );
};

export default QuizResults;
