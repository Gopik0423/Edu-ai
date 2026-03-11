import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SUBJECTS, CLASSES, BOARDS, LANGUAGES, DIFFICULTY_LEVELS } from '../../utils/constants';
import LoadingSpinner from '../common/LoadingSpinner';

const GeneratorForm = ({ onGenerate, loading }) => {
  const [form, setForm] = useState({
    subject: '',
    class: '',
    board: 'CBSE',
    topic: '',
    language: 'English',
    difficulty: 'intermediate',
  });

  const set = (key, val) => setForm(prev => ({ ...prev, [key]: val }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.subject || !form.class || !form.topic.trim()) return;
    onGenerate(form);
  };

  const isValid = form.subject && form.class && form.topic.trim();

  return (
    <form onSubmit={handleSubmit} className="card p-6 space-y-5">
      <div>
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">AI Content Generator</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          Generate curriculum-aligned content in seconds
        </p>
      </div>

      {/* Subject */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
          Subject <span className="text-red-500">*</span>
        </label>
        <div className="grid grid-cols-3 gap-2">
          {SUBJECTS.map(s => (
            <button
              key={s}
              type="button"
              onClick={() => set('subject', s)}
              className={`text-xs py-2 px-2 rounded-lg border transition-all text-center ${
                form.subject === s
                  ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 font-medium'
                  : 'border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-indigo-300'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Class + Board */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
            Class <span className="text-red-500">*</span>
          </label>
          <select
            value={form.class}
            onChange={e => set('class', e.target.value)}
            className="input-field"
          >
            <option value="">Select Class</option>
            {CLASSES.map(c => (
              <option key={c} value={c}>Class {c}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Board</label>
          <select
            value={form.board}
            onChange={e => set('board', e.target.value)}
            className="input-field"
          >
            {BOARDS.map(b => (
              <option key={b} value={b}>{b}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Topic */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
          Topic <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={form.topic}
          onChange={e => set('topic', e.target.value)}
          placeholder="e.g. Photosynthesis, Pythagoras Theorem, French Revolution..."
          className="input-field"
          maxLength={100}
        />
      </div>

      {/* Language + Difficulty */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Language</label>
          <select
            value={form.language}
            onChange={e => set('language', e.target.value)}
            className="input-field"
          >
            {LANGUAGES.map(l => (
              <option key={l.code} value={l.name}>{l.flag} {l.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Difficulty</label>
          <select
            value={form.difficulty}
            onChange={e => set('difficulty', e.target.value)}
            className="input-field"
          >
            {DIFFICULTY_LEVELS.map(d => (
              <option key={d.value} value={d.value}>{d.label}</option>
            ))}
          </select>
        </div>
      </div>

      <motion.button
        type="submit"
        disabled={!isValid || loading}
        whileHover={{ scale: isValid && !loading ? 1.02 : 1 }}
        whileTap={{ scale: 0.98 }}
        className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <AnimatePresence mode="wait">
          {loading ? (
            <motion.span key="loading" className="flex items-center gap-2" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <LoadingSpinner size="sm" color="white" />
              Generating with AI...
            </motion.span>
          ) : (
            <motion.span key="idle" className="flex items-center gap-2" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              ✨ Generate Content
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>

      {loading && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="bg-indigo-50 dark:bg-indigo-900/20 rounded-xl p-3 text-center"
        >
          <p className="text-sm text-indigo-600 dark:text-indigo-400">
            🤖 AI is crafting your lesson... This may take 10–20 seconds.
          </p>
        </motion.div>
      )}
    </form>
  );
};

export default GeneratorForm;
