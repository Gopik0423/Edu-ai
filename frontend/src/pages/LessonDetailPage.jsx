import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import contentService from '../services/contentService';
import quizService from '../services/quizService';
import ContentDisplay from '../components/generator/ContentDisplay';
import LoadingSpinner from '../components/common/LoadingSpinner';
import toast from 'react-hot-toast';

const LessonDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [lesson, setLesson] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quizLoading, setQuizLoading] = useState(false);

  useEffect(() => {
    contentService.getLessonById(id)
      .then(res => setLesson(res.data.data?.lesson))
      .catch(() => { toast.error('Lesson not found'); navigate('/lessons'); })
      .finally(() => setLoading(false));
  }, [id, navigate]);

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
      toast.error('Failed to generate quiz.');
    } finally {
      setQuizLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-4">
        <Link to="/lessons" className="text-sm text-indigo-600 dark:text-indigo-400 hover:underline">
          ← Back to Lessons
        </Link>
      </div>
      {lesson && (
        <ContentDisplay
          lesson={lesson}
          onGenerateQuiz={handleGenerateQuiz}
          quizLoading={quizLoading}
        />
      )}
    </div>
  );
};

export default LessonDetailPage;
