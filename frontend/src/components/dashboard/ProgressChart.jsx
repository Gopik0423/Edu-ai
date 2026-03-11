import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { useTheme } from '../../context/ThemeContext';

const COLORS = ['#3b82f6', '#8b5cf6', '#06b6d4', '#22c55e', '#f97316', '#ec4899'];

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-3 shadow-lg">
        <p className="text-sm font-medium text-gray-900 dark:text-white">{label}</p>
        {payload.map((entry, i) => (
          <p key={i} className="text-sm" style={{ color: entry.color }}>
            {entry.name}: {entry.value}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

const ProgressChart = ({ subjectProgress, weeklyData }) => {
  const { isDark } = useTheme();
  const gridColor = isDark ? '#374151' : '#f3f4f6';
  const textColor = isDark ? '#9ca3af' : '#6b7280';

  // Generate dummy weekly data if not provided
  const chartData = weeklyData || [
    { day: 'Mon', lessons: 2, xp: 80 },
    { day: 'Tue', lessons: 3, xp: 120 },
    { day: 'Wed', lessons: 1, xp: 50 },
    { day: 'Thu', lessons: 4, xp: 160 },
    { day: 'Fri', lessons: 2, xp: 100 },
    { day: 'Sat', lessons: 5, xp: 200 },
    { day: 'Sun', lessons: 3, xp: 140 },
  ];

  const pieData = subjectProgress?.slice(0, 6).map(s => ({
    name: s.subject,
    value: s.lessonsCompleted,
  })) || [];

  return (
    <div className="card p-5">
      <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Weekly Activity</h3>

      <ResponsiveContainer width="100%" height={180}>
        <AreaChart data={chartData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="xpGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
          <XAxis dataKey="day" tick={{ fill: textColor, fontSize: 12 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: textColor, fontSize: 12 }} axisLine={false} tickLine={false} />
          <Tooltip content={<CustomTooltip />} />
          <Area
            type="monotone"
            dataKey="xp"
            name="XP Earned"
            stroke="#3b82f6"
            strokeWidth={2}
            fill="url(#xpGrad)"
          />
        </AreaChart>
      </ResponsiveContainer>

      {pieData.length > 0 && (
        <div className="mt-6">
          <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">Subject Distribution</h4>
          <div className="flex items-center gap-4">
            <PieChart width={100} height={100}>
              <Pie
                data={pieData}
                cx={45}
                cy={45}
                innerRadius={30}
                outerRadius={45}
                paddingAngle={3}
                dataKey="value"
              >
                {pieData.map((_, index) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
            </PieChart>
            <div className="flex-1 space-y-1.5">
              {pieData.slice(0, 4).map((item, idx) => (
                <div key={idx} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: COLORS[idx % COLORS.length] }} />
                    <span className="text-xs text-gray-600 dark:text-gray-400 truncate max-w-[100px]">{item.name}</span>
                  </div>
                  <span className="text-xs font-medium text-gray-900 dark:text-white">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProgressChart;
