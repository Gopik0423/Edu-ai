import { RARITY_COLORS } from '../../utils/constants';

const BadgeCard = ({ achievement, earned = false }) => {
  const rarity = RARITY_COLORS[achievement.rarity] || RARITY_COLORS.common;

  return (
    <div className={`relative p-4 rounded-2xl border-2 text-center transition-all duration-200 ${
      earned
        ? `${rarity.border} ${rarity.bg} hover:shadow-md hover:-translate-y-0.5`
        : 'border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50 opacity-60 grayscale'
    }`}>
      <div className="text-3xl mb-2">{achievement.icon || '🏅'}</div>
      <h4 className={`text-xs font-bold mb-0.5 ${earned ? rarity.text : 'text-gray-500 dark:text-gray-400'}`}>
        {achievement.name}
      </h4>
      <p className="text-xs text-gray-500 dark:text-gray-400 leading-tight">{achievement.description}</p>

      {/* Rarity badge */}
      <div className="mt-2">
        <span className={`text-xs px-2 py-0.5 rounded-full font-semibold capitalize ${rarity.text} ${rarity.bg}`}>
          {achievement.rarity}
        </span>
      </div>

      {/* XP reward */}
      {earned && (
        <div className="mt-1.5">
          <span className="text-xs text-indigo-600 dark:text-indigo-400 font-medium">+{achievement.xpReward} XP</span>
        </div>
      )}

      {/* Lock icon */}
      {!earned && (
        <div className="absolute top-2 right-2 text-gray-400 dark:text-gray-600">
          🔒
        </div>
      )}
    </div>
  );
};

export default BadgeCard;
