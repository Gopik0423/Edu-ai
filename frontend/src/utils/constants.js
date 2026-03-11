export const SUBJECTS = [
  'Mathematics',
  'Science',
  'Physics',
  'Chemistry',
  'Biology',
  'English',
  'Social Science',
  'History',
  'Geography',
  'Computer Science',
  'Economics',
  'Political Science',
  'Sanskrit',
  'Hindi',
  'Other',
];

export const CLASSES = Array.from({ length: 12 }, (_, i) => ({
  value: i + 1,
  label: `Class ${i + 1}`,
}));

export const BOARDS = ['CBSE', 'ICSE', 'State Board', 'IB', 'General'];

export const LANGUAGES = [
  { value: 'English', label: 'English', flag: '🇬🇧' },
  { value: 'Hindi', label: 'हिंदी (Hindi)', flag: '🇮🇳' },
  { value: 'Tamil', label: 'தமிழ் (Tamil)', flag: '🇮🇳' },
  { value: 'Telugu', label: 'తెలుగు (Telugu)', flag: '🇮🇳' },
  { value: 'Kannada', label: 'ಕನ್ನಡ (Kannada)', flag: '🇮🇳' },
  { value: 'Marathi', label: 'मराठी (Marathi)', flag: '🇮🇳' },
  { value: 'Bengali', label: 'বাংলা (Bengali)', flag: '🇮🇳' },
  { value: 'Gujarati', label: 'ગુજરાતી (Gujarati)', flag: '🇮🇳' },
];

export const DIFFICULTY_LEVELS = [
  { value: 'beginner', label: 'Beginner', color: 'green' },
  { value: 'intermediate', label: 'Intermediate', color: 'blue' },
  { value: 'advanced', label: 'Advanced', color: 'purple' },
];

export const SUBJECT_COLORS = {
  Mathematics: { bg: 'bg-blue-100', text: 'text-blue-700', dark: 'dark:bg-blue-900/30 dark:text-blue-300' },
  Science: { bg: 'bg-green-100', text: 'text-green-700', dark: 'dark:bg-green-900/30 dark:text-green-300' },
  Physics: { bg: 'bg-indigo-100', text: 'text-indigo-700', dark: 'dark:bg-indigo-900/30 dark:text-indigo-300' },
  Chemistry: { bg: 'bg-yellow-100', text: 'text-yellow-700', dark: 'dark:bg-yellow-900/30 dark:text-yellow-300' },
  Biology: { bg: 'bg-emerald-100', text: 'text-emerald-700', dark: 'dark:bg-emerald-900/30 dark:text-emerald-300' },
  English: { bg: 'bg-pink-100', text: 'text-pink-700', dark: 'dark:bg-pink-900/30 dark:text-pink-300' },
  'Social Science': { bg: 'bg-orange-100', text: 'text-orange-700', dark: 'dark:bg-orange-900/30 dark:text-orange-300' },
  'Computer Science': { bg: 'bg-cyan-100', text: 'text-cyan-700', dark: 'dark:bg-cyan-900/30 dark:text-cyan-300' },
  Default: { bg: 'bg-violet-100', text: 'text-violet-700', dark: 'dark:bg-violet-900/30 dark:text-violet-300' },
};

export const XP_LEVELS = [
  { level: 1, title: 'Novice', minXP: 0 },
  { level: 2, title: 'Learner', minXP: 500 },
  { level: 3, title: 'Student', minXP: 1000 },
  { level: 4, title: 'Scholar', minXP: 1500 },
  { level: 5, title: 'Rising Star', minXP: 2000 },
  { level: 6, title: 'Achiever', minXP: 2500 },
  { level: 7, title: 'Expert', minXP: 3000 },
  { level: 8, title: 'Master', minXP: 3500 },
  { level: 9, title: 'Elite', minXP: 4000 },
  { level: 10, title: 'Champion', minXP: 4500 },
];

export const RARITY_COLORS = {
  common: 'text-gray-500 border-gray-300',
  uncommon: 'text-green-500 border-green-400',
  rare: 'text-blue-500 border-blue-400',
  epic: 'text-purple-500 border-purple-400',
  legendary: 'text-yellow-500 border-yellow-400',
};

export const NAV_LINKS = [
  { path: '/dashboard', label: 'Dashboard', icon: 'LayoutDashboard' },
  { path: '/generate', label: 'AI Generator', icon: 'Sparkles' },
  { path: '/lessons', label: 'My Lessons', icon: 'BookOpen' },
  { path: '/quiz', label: 'Quizzes', icon: 'Brain' },
  { path: '/leaderboard', label: 'Leaderboard', icon: 'Trophy' },
  { path: '/profile', label: 'Profile', icon: 'User' },
];
