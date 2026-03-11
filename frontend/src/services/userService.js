import api from './api';

export const getUserProfile = () => api.get('/users/profile');
export const updateUserProfile = (data) => api.put('/users/profile', data);
export const getLeaderboard = (type = 'all') => api.get('/users/leaderboard', { params: { type } });
export const getDashboard = () => api.get('/users/dashboard');
export const getUserAchievements = () => api.get('/users/achievements');

const userService = {
  getUserProfile,
  updateProfile: updateUserProfile,
  getLeaderboard,
  getDashboard,
  getUserAchievements,
};

export default userService;
