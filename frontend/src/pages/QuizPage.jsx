import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import quizService from '../services/quizService';
import QuizCard from '../components/quiz/QuizCard';
import QuizTimer from '../components/quiz/QuizTimer';
import QuizResults from '../components/quiz/QuizResults';
import LoadingSpinner from '../components/common/LoadingSpinner';
import toast from 'react-hot-toast';

const QuizPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [quiz, setQuiz] = useState(null);
  const [loading, setLoading] = useState(true);
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [revealed, setRevealed] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [results, setResults] = useState(null);

  useEffect(() => {
    if (!id) {
      navigate('/generate');
      setLoading(false);
      return;
    }
    const load = async () => {
      try {
        const res = await quizService.getQuizById(id);
        setQuiz(res.data.data?.quiz);
      } catch {
        toast.error('Quiz not found');
        navigate('/generate');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id, navigate]);

  const handleSelect = (optionIndex) => {
    setSelectedAnswer(optionIndex);
    setRevealed(true);
  };

  const handleNext = () => {
    const newAnswers = [...answers, selectedAnswer ?? -1];
    if (currentQ === quiz.questions.length - 1) {
      handleSubmit(newAnswers);
    } else {
      setAnswers(newAnswers);
      setCurrentQ(q => q + 1);
      setSelectedAnswer(null);
      setRevealed(false);
    }
  };

  const handleSubmit = async (finalAnswers) => {
    setSubmitted(true);
    try {
      // Map option indices to { questionId, selectedOptionId } format expected by backend
      const formatted = quiz.questions.map((q, i) => {
        const idx = finalAnswers[i];
        return {
          questionId: q._id,
          selectedOptionId: (idx >= 0 && q.options[idx]) ? q.options[idx]._id : null,
        };
      }).filter(a => a.selectedOptionId);

      const res = await quizService.submitQuiz(id, { answers: formatted, timeTaken: 0 });
      setResults({ ...res.data.data, answers: finalAnswers });
      toast.success(`Quiz complete! +${res.data.data?.xpEarned || 30} XP 🎉`);
      if (res.data.data?.leveledUp) toast.success('🎊 Level Up! You are amazing!', { duration: 5000 });
    } catch {
      toast.error('Failed to submit quiz');
    }
  };

  const handleTimeUp = () => {
    const currentAnswers = [...answers];
    while (currentAnswers.length < quiz.questions.length) currentAnswers.push(-1);
    handleSubmit(currentAnswers);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (!quiz) return null;

  if (results) {
    return (
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">{quiz.title}</h1>
        <QuizResults
          results={results}
          quiz={quiz}
          onRetry={() => {
            setResults(null);
            setCurrentQ(0);
            setAnswers([]);
            setSelectedAnswer(null);
            setRevealed(false);
            setSubmitted(false);
          }}
        />
      </div>
    );
  }

  const question = quiz.questions[currentQ];

  return (
    <div className="max-w-2xl mx-auto space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-gray-900 dark:text-white">{quiz.title}</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">{quiz.subject} · Class {quiz.class}</p>
        </div>
        {!submitted && (
          <QuizTimer
            duration={quiz.timeLimit ? quiz.timeLimit * 60 : 600}
            onTimeUp={handleTimeUp}
            paused={submitted}
          />
        )}
      </div>

      {/* Question */}
      <AnimatePresence mode="wait">
        <QuizCard
          key={currentQ}
          question={question}
          questionNumber={currentQ + 1}
          totalQuestions={quiz.questions.length}
          selectedAnswer={selectedAnswer}
          onSelect={handleSelect}
          revealed={revealed}
        />
      </AnimatePresence>

      {/* Navigation */}
      {revealed && (
        <div className="flex justify-end">
          <button
            onClick={handleNext}
            className="btn-primary px-8"
          >
            {currentQ === quiz.questions.length - 1 ? 'Submit Quiz ✓' : 'Next Question →'}
          </button>
        </div>
      )}
      {!revealed && (
        <div className="flex justify-end">
          <button
            onClick={handleNext}
            className="btn-secondary px-8 text-sm"
          >
            Skip →
          </button>
        </div>
      )}
    </div>
  );
};

export default QuizPage;
