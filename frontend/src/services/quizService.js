import api from './api';

export const generateQuiz = (data) =>
  api.post('/quiz/generate', data);

export const getQuizzes = (params) =>
  api.get('/quiz', { params });

export const getQuizById = (id) =>
  api.get(`/quiz/${id}`);

export const submitQuiz = (id, data) =>
  api.post(`/quiz/${id}/submit`, data);

export const getQuizHistory = () =>
  api.get('/quiz/history');

const quizService = {
  generateQuiz,
  getQuizzes,
  getQuizById,
  submitQuiz,
  getQuizHistory,
};

export default quizService;
