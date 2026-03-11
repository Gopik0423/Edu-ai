import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import userService from '../services/userService';
import XPBar from '../components/gamification/XPBar';
import Achievements from '../components/gamification/Achievements';
import LoadingSpinner from '../components/common/LoadingSpinner';
import api from '../services/api';

const AchievementsPage = () => {
  const { user } = useAuth();
  const [allAchievements, setAllAchievements] = useState([]);
  const [userAchievements, setUserAchievements] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.get('/users/achievements'),
    ]).then(([res]) => {
      const data = res.data.data || {};
      setAllAchievements(data.achievements || []);
      setUserAchievements([]);
    }).catch(() => {}).finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <div className="flex justify-center py-20"><LoadingSpinner size="lg" /></div>;
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Achievements</h1>
      <XPBar xp={user?.xp || 0} level={user?.level || 1} />
      <Achievements achievements={allAchievements} userAchievements={userAchievements} />
    </div>
  );
};

export default AchievementsPage;
