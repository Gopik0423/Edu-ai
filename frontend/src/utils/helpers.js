import { SUBJECT_COLORS, XP_LEVELS } from './constants';

export const formatDate = (date) => {
  if (!date) return '';
  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric', month: 'short', year: 'numeric',
  }).format(new Date(date));
};

export const formatRelativeTime = (date) => {
  if (!date) return '';
  const now = new Date();
  const then = new Date(date);
  const diffMs = now - then;
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  return formatDate(date);
};

export const getSubjectColor = (subject) => {
  return SUBJECT_COLORS[subject] || SUBJECT_COLORS.Default;
};

export const getLevelTitle = (level) => {
  const found = XP_LEVELS.slice().reverse().find(l => level >= l.level);
  return found?.title || 'Novice';
};

export const getXPProgress = (xp, level) => {
  const xpForCurrentLevel = (level - 1) * 500;
  const xpForNextLevel = level * 500;
  const progress = ((xp - xpForCurrentLevel) / (xpForNextLevel - xpForCurrentLevel)) * 100;
  return Math.min(Math.max(progress, 0), 100);
};

export const formatXP = (xp) => {
  if (xp >= 1000) return `${(xp / 1000).toFixed(1)}k`;
  return xp.toString();
};

export const truncateText = (text, maxLength = 100) => {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength).trim() + '...';
};

export const generateAvatarInitials = (name) => {
  if (!name) return 'U';
  const parts = name.trim().split(' ');
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
  return name.substring(0, 2).toUpperCase();
};

export const getDifficultyColor = (difficulty) => {
  const colors = {
    beginner: 'text-green-600 bg-green-100 dark:bg-green-900/30 dark:text-green-400',
    easy: 'text-green-600 bg-green-100 dark:bg-green-900/30 dark:text-green-400',
    intermediate: 'text-blue-600 bg-blue-100 dark:bg-blue-900/30 dark:text-blue-400',
    medium: 'text-blue-600 bg-blue-100 dark:bg-blue-900/30 dark:text-blue-400',
    advanced: 'text-purple-600 bg-purple-100 dark:bg-purple-900/30 dark:text-purple-400',
    hard: 'text-red-600 bg-red-100 dark:bg-red-900/30 dark:text-red-400',
    mixed: 'text-orange-600 bg-orange-100 dark:bg-orange-900/30 dark:text-orange-400',
  };
  return colors[difficulty?.toLowerCase()] || colors.intermediate;
};

export const exportToPDF = async (content, filename = 'lesson') => {
  const { jsPDF } = await import('jspdf');
  const doc = new jsPDF();
  doc.setFontSize(16);
  doc.text(content.title || 'Lesson', 20, 20);
  doc.setFontSize(12);
  const lines = doc.splitTextToSize(content.explanation || '', 170);
  doc.text(lines, 20, 35);
  doc.save(`${filename}.pdf`);
};

export const classNames = (...classes) => classes.filter(Boolean).join(' ');

export const debounce = (fn, delay) => {
  let timeout;
  return (...args) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => fn(...args), delay);
  };
};
