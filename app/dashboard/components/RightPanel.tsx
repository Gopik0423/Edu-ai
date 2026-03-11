"use client";
import { useEffect, useState } from "react";

export default function RightPanel() {
    const [points, setPoints] = useState(0);
    const targetPoints = 1240;

    const accuracy = 82;

    // Animate points counting
    useEffect(() => {
        let start = 0;
        const interval = setInterval(() => {
            start += 20;
            if (start >= targetPoints) {
                start = targetPoints;
                clearInterval(interval);
            }
            setPoints(start);
        }, 20);

        return () => clearInterval(interval);
    }, []);

    return (
        <aside className="w-80 bg-gray-50 p-6 space-y-6 hidden lg:flex flex-col">

            {/* 🔥 DAILY STREAK */}
            <div className="bg-white rounded-2xl shadow-sm p-6 hover:shadow-md transition">
                <div className="flex items-center gap-4">
                    <div className="text-4xl">🔥</div>
                    <div>
                        <h2 className="text-2xl font-bold text-orange-600">
                            7 Day Streak
                        </h2>
                        <p className="text-gray-700 font-medium">
                            Keep it going!
                        </p>
                    </div>
                </div>
            </div>

            {/* ⭐ TOTAL POINTS */}
            <div className="bg-white rounded-2xl shadow-sm p-6 hover:shadow-md transition">
                <div className="flex items-center gap-3 mb-2">
                    <span className="text-2xl text-indigo-600">⭐</span>
                    <span className="text-lg font-semibold text-gray-900">
                        {points.toLocaleString()} Points
                    </span>
                </div>
                <p className="text-green-600 font-medium">
                    ▲ +120 this week
                </p>
            </div>

            {/* 🏆 LEADERBOARD */}
            <div className="bg-white rounded-2xl shadow-sm p-6 hover:shadow-md transition">
                <div className="flex items-center gap-3 mb-2">
                    <span className="text-2xl text-yellow-500">🏆</span>
                    <span className="text-lg font-semibold text-gray-900">
                        Rank #12
                    </span>
                </div>
                <p className="text-gray-700">Top 15% of class</p>
                <p className="text-green-600 font-medium">▲ +3 positions</p>
            </div>

            {/* ⏱ WEEKLY STUDY TIME */}
            <div className="bg-white rounded-2xl shadow-sm p-6 hover:shadow-md transition">
                <div className="flex items-center gap-3 mb-3">
                    <span className="text-2xl text-green-600">⏱</span>
                    <span className="text-lg font-semibold text-gray-900">
                        6h 45m this week
                    </span>
                </div>

                <div className="w-full bg-gray-200 h-3 rounded-full">
                    <div className="bg-green-500 h-3 rounded-full w-2/3 transition-all duration-1000"></div>
                </div>
            </div>

            {/* 📊 QUIZ ACCURACY */}
            <div className="bg-white rounded-2xl shadow-sm p-6 hover:shadow-md transition flex flex-col items-center">

                <div className="relative w-24 h-24 mb-3">
                    <svg className="w-full h-full rotate-[-90deg]">
                        <circle
                            cx="50%"
                            cy="50%"
                            r="40"
                            stroke="#e5e7eb"
                            strokeWidth="8"
                            fill="none"
                        />
                        <circle
                            cx="50%"
                            cy="50%"
                            r="40"
                            stroke="#16a34a"
                            strokeWidth="8"
                            fill="none"
                            strokeDasharray={2 * Math.PI * 40}
                            strokeDashoffset={
                                2 * Math.PI * 40 - (accuracy / 100) * 2 * Math.PI * 40
                            }
                            strokeLinecap="round"
                        />
                    </svg>

                    <div className="absolute inset-0 flex items-center justify-center text-lg font-bold text-gray-900">
                        {accuracy}%
                    </div>
                </div>

                <p className="text-green-600 font-medium">
                    +5% improvement
                </p>
            </div>

            {/* 📚 COURSES COMPLETED */}
            <div className="bg-white rounded-2xl shadow-sm p-6 hover:shadow-md transition">
                <div className="flex items-center gap-3">
                    <span className="text-2xl text-indigo-600">📚</span>
                    <span className="text-lg font-semibold text-gray-900">
                        4 Courses Completed
                    </span>
                </div>
            </div>

            {/* 🧠 MOTIVATION */}
            <div className="bg-indigo-50 rounded-2xl p-4 text-center font-semibold text-indigo-700">
                You’re improving faster than last week! 🚀
            </div>

        </aside>
    );
}
