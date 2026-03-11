import { motion } from 'framer-motion';

const QuizCard = ({ question, questionNumber, totalQuestions, selectedAnswer, onSelect, revealed }) => {
  const getOptionStyle = (optionIndex) => {
    const isSelected = selectedAnswer === optionIndex;
    if (!revealed) {
      return isSelected
        ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/30'
        : 'border-gray-200 dark:border-gray-700 hover:border-indigo-300 dark:hover:border-indigo-600';
    }
    if (question.options[optionIndex].isCorrect) {
      return 'border-green-500 bg-green-50 dark:bg-green-900/30';
    }
    if (isSelected && !question.options[optionIndex].isCorrect) {
      return 'border-red-500 bg-red-50 dark:bg-red-900/30';
    }
    return 'border-gray-200 dark:border-gray-700 opacity-60';
  };

  const getOptionLabel = (idx) => String.fromCharCode(65 + idx);

  return (
    <motion.div
      key={question._id || questionNumber}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="card p-6"
    >
      {/* Progress */}
      <div className="flex items-center justify-between mb-4">
        <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
          Question {questionNumber} of {totalQuestions}
        </span>
        <span className={`text-xs px-2.5 py-1 rounded-full capitalize font-medium
          ${question.difficulty === 'easy' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' :
            question.difficulty === 'hard' ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' :
            'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400'}`}>
          {question.difficulty || 'medium'}
        </span>
      </div>

      {/* Progress bar */}
      <div className="h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full mb-6">
        <div
          className="h-full bg-indigo-500 rounded-full transition-all duration-300"
          style={{ width: `${(questionNumber / totalQuestions) * 100}%` }}
        />
      </div>

      {/* Question */}
      <p className="text-lg font-semibold text-gray-900 dark:text-white mb-6 leading-relaxed">
        {question.questionText}
      </p>

      {/* Options */}
      <div className="space-y-3">
        {question.options.map((option, idx) => (
          <motion.button
            key={idx}
            onClick={() => !revealed && onSelect(idx)}
            whileHover={{ scale: revealed ? 1 : 1.01 }}
            whileTap={{ scale: revealed ? 1 : 0.99 }}
            disabled={revealed}
            className={`w-full text-left flex items-center gap-3 p-3.5 rounded-xl border-2 transition-all duration-200 ${getOptionStyle(idx)}`}
          >
            <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0
              ${selectedAnswer === idx ? 'bg-indigo-500 text-white' : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400'}`}>
              {revealed && question.options[idx].isCorrect ? '✓' :
               revealed && selectedAnswer === idx && !question.options[idx].isCorrect ? '✗' :
               getOptionLabel(idx)}
            </span>
            <span className="text-gray-800 dark:text-gray-200 text-sm">{option.text}</span>
          </motion.button>
        ))}
      </div>

      {/* Explanation (after reveal) */}
      {revealed && question.options[selectedAnswer]?.explanation && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="mt-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800/30 rounded-xl p-4"
        >
          <p className="text-sm font-semibold text-blue-700 dark:text-blue-400 mb-1">Explanation</p>
          <p className="text-sm text-blue-600 dark:text-blue-300">
            {question.options.find(o => o.isCorrect)?.explanation || question.options[selectedAnswer].explanation}
          </p>
        </motion.div>
      )}
    </motion.div>
  );
};

export default QuizCard;
