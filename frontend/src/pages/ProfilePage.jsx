import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { CLASSES, BOARDS, LANGUAGES } from '../utils/constants';
import userService from '../services/userService';
import XPBar from '../components/gamification/XPBar';
import toast from 'react-hot-toast';
import LoadingSpinner from '../components/common/LoadingSpinner';

const ProfilePage = () => {
  const { user, updateUser } = useAuth();
  const [form, setForm] = useState({ name: '', class: '', board: '', preferredLanguage: '' });
  const [saving, setSaving] = useState(false);
  const [stats, setStats] = useState(null);

  useEffect(() => {
    if (user) {
      setForm({
        name: user.name || '',
        class: user.class || '',
        board: user.board || 'CBSE',
        preferredLanguage: user.preferredLanguage || 'English',
      });
    }
    userService.getDashboard().then(res => setStats(res.data.data)).catch(() => {});
  }, [user]);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await userService.updateProfile(form);
      updateUser(res.data.user);
      toast.success('Profile updated!');
    } catch {
      toast.error('Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  const set = (k, v) => setForm(p => ({ ...p, [k]: v }));

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">My Profile</h1>

      {/* XP Card */}
      <XPBar xp={user?.xp || 0} level={user?.level || 1} />

      {/* Stats */}
      {stats && (
        <div className="grid grid-cols-3 gap-4">
          {[
            { label: 'Lessons', value: stats.lessonsCompleted || 0, icon: '📖' },
            { label: 'Quizzes', value: stats.quizzesTaken || 0, icon: '🧠' },
            { label: 'Avg Score', value: `${stats.averageScore || 0}%`, icon: '🎯' },
          ].map(s => (
            <div key={s.label} className="card p-4 text-center">
              <span className="text-2xl">{s.icon}</span>
              <p className="text-xl font-bold text-gray-900 dark:text-white mt-1">{s.value}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">{s.label}</p>
            </div>
          ))}
        </div>
      )}

      {/* Edit form */}
      <div className="card p-6">
        <h2 className="font-semibold text-gray-900 dark:text-white mb-5">Edit Information</h2>
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Full Name</label>
            <input
              type="text"
              value={form.name}
              onChange={e => set('name', e.target.value)}
              className="input-field"
              required
            />
          </div>

          <div className="grid grid-cols-3 gap-4">
            {user?.role === 'student' && (
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Class</label>
                <select value={form.class} onChange={e => set('class', e.target.value)} className="input-field">
                  <option value="">Select</option>
                  {CLASSES.map(c => <option key={c} value={c}>Class {c}</option>)}
                </select>
              </div>
            )}
            <div className={user?.role === 'student' ? '' : 'col-span-2'}>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Board</label>
              <select value={form.board} onChange={e => set('board', e.target.value)} className="input-field">
                {BOARDS.map(b => <option key={b} value={b}>{b}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Language</label>
              <select value={form.preferredLanguage} onChange={e => set('preferredLanguage', e.target.value)} className="input-field">
                {LANGUAGES.map(l => <option key={l.code} value={l.name}>{l.flag} {l.name}</option>)}
              </select>
            </div>
          </div>

          <div className="flex items-center gap-3 pt-2">
            <button type="submit" disabled={saving} className="btn-primary flex items-center gap-2 disabled:opacity-60">
              {saving ? <><LoadingSpinner size="sm" color="white" /> Saving...</> : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProfilePage;
