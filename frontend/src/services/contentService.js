import api from './api';

export const generateContent = (data) =>
  api.post('/content/generate', data);

export const getLessons = (params) =>
  api.get('/content/lessons', { params });

export const getLessonById = (id) =>
  api.get(`/content/lessons/${id}`);

export const getMyLessons = (params) =>
  api.get('/content/lessons/my', { params });

export const generateStudyNotes = (data) =>
  api.post('/content/study-notes', data);

export const getRecommendations = (data) =>
  api.post('/content/recommendations', data);

export const generateLessonPlan = (data) =>
  api.post('/content/lesson-plan', data);

export const chatWithTutor = (data) =>
  api.post('/content/chat', data);

export const bookmarkLesson = (id) =>
  api.post(`/content/bookmark/${id}`);

const contentService = {
  generateContent,
  getLessons,
  getLessonById,
  getMyLessons,
  generateStudyNotes,
  getRecommendations,
  generateLessonPlan,
  chatWithTutor,
  bookmarkLesson,
};

export default contentService;
