import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import GeneratorForm from '../components/generator/GeneratorForm';
import ContentDisplay from '../components/generator/ContentDisplay';
import contentService from '../services/contentService';
import quizService from '../services/quizService';
import VideoSuggestions from '../components/common/VideoSuggestions';
import toast from 'react-hot-toast';

const GeneratorPage = () => {
  const [lesson, setLesson] = useState(null);
  const [loading, setLoading] = useState(false);
  const [quizLoading, setQuizLoading] = useState(false);
  const navigate = useNavigate();

  const handleGenerate = async (formData) => {
    setLoading(true);
    setLesson(null);
    try {
      const res = await contentService.generateContent(formData);
      setLesson(res.data.data.lesson);
      const xp = res.data.data.xpEarned || 50;
      toast.success(`Lesson generated! +${xp} XP 🎉`, { duration: 4000 });
      if (res.data.data.leveledUp) toast.success('🎊 Level Up! Keep it up!', { duration: 4000 });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to generate content. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateQuiz = async (lessonData) => {
    setQuizLoading(true);
    try {
      const res = await quizService.generateQuiz({
        subject: lessonData.subject,
        class: lessonData.class,
        topic: lessonData.topic,
        board: lessonData.board,
        difficulty: lessonData.difficultyLevel,
        numQuestions: 10,
      });
      toast.success('Quiz generated! 🧠');
      navigate(`/quiz/${res.data.data.quiz._id}`);
    } catch {
      toast.error('Failed to generate quiz. Please try again.');
    } finally {
      setQuizLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">AI Content Generator</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">
          Generate personalized lessons, notes, and quizzes powered by GPT-4
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Form col */}
        <div className="lg:col-span-2">
          <GeneratorForm onGenerate={handleGenerate} loading={loading} />
        </div>

        {/* Content col */}
        <div className="lg:col-span-3">
          <AnimatePresence mode="wait">
            {!lesson && !loading && (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="h-full flex flex-col items-center justify-center py-20 text-center card"
              >
                <span className="text-6xl mb-4">🤖</span>
                <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  Your AI Lesson Will Appear Here
                </h3>
                <p className="text-gray-400 dark:text-gray-500 text-sm max-w-xs">
                  Fill in the form and click "Generate Content" to get a complete lesson in seconds
                </p>
              </motion.div>
            )}
            {loading && (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="h-full flex flex-col items-center justify-center py-20 card"
              >
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-2xl animate-bounce mb-4">
                  🤖
                </div>
                <p className="text-gray-600 dark:text-gray-400 font-medium">AI is generating your lesson...</p>
                <p className="text-gray-400 dark:text-gray-500 text-sm mt-1">This usually takes 10–20 seconds</p>
              </motion.div>
            )}
            {lesson && !loading && (
              <motion.div
                key="lesson"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <ContentDisplay
                  lesson={lesson}
                  onGenerateQuiz={handleGenerateQuiz}
                  quizLoading={quizLoading}
                />
                <VideoSuggestions
                  topic={lesson.topic}
                  subject={lesson.subject}
                  classLevel={lesson.class}
                  board={lesson.board}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default GeneratorPage;
