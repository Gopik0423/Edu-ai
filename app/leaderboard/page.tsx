"use client";

import { useState } from "react";
import AppLayout from "@/app/components/AppLayout";

const students = [
    {
        id: 1,
        name: "Arjun",
        points: 1420,
        accuracy: 91,
        revision: 88,
        writing: 85,
        streak: 9,
        change: 2,
        badges: ["🔥 Consistency Star"],
    },
    {
        id: 2,
        name: "Divya",
        points: 1375,
        accuracy: 89,
        revision: 82,
        writing: 92,
        streak: 7,
        change: -1,
        badges: ["✍ Writing Pro"],
    },
    {
        id: 3,
        name: "Prarthana",
        points: 1340,
        accuracy: 86,
        revision: 90,
        writing: 80,
        streak: 7,
        change: 3,
        badges: ["🧠 Memory Master"],
    },
    {
        id: 4,
        name: "Kiran",
        points: 1200,
        accuracy: 80,
        revision: 75,
        writing: 70,
        streak: 5,
        change: 0,
        badges: [],
    },
];

export default function LeaderboardPage() {
    const [mode, setMode] = useState("Weekly");

    const sorted = [...students].sort(
        (a, b) => b.points - a.points
    );

    const topThree = sorted.slice(0, 3);

    return (
        <AppLayout>
            <div className="max-w-6xl mx-auto">

                {/* HEADER */}
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-2xl font-semibold text-gray-900">
                        Leaderboard
                    </h1>

                    <div className="flex gap-3 text-sm">
                        {["Weekly", "Monthly", "Overall"].map((item) => (
                            <button
                                key={item}
                                onClick={() => setMode(item)}
                                className={`px-4 py-2 rounded-md transition ${mode === item
                                    ? "bg-indigo-600 text-white"
                                    : "bg-white border border-gray-300 text-gray-700 hover:bg-gray-100"
                                    }`}
                            >
                                {item}
                            </button>
                        ))}
                    </div>
                </div>

                {/* PODIUM */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                    {topThree.map((student, index) => (
                        <div
                            key={student.id}
                            className="bg-white border border-gray-200 rounded-xl p-6 text-center shadow-sm"
                        >
                            <div className="text-4xl mb-2">
                                {index === 0
                                    ? "🥇"
                                    : index === 1
                                        ? "🥈"
                                        : "🥉"}
                            </div>

                            <div className="w-16 h-16 mx-auto rounded-full bg-indigo-100 flex items-center justify-center text-xl font-semibold text-indigo-600 mb-3">
                                {student.name[0]}
                            </div>

                            <h3 className="font-semibold text-gray-900">
                                {student.name}
                            </h3>

                            <p className="text-indigo-600 font-semibold mt-1">
                                {student.points} pts
                            </p>

                            <p className="text-gray-600 text-sm mt-1">
                                Streak: {student.streak} 🔥
                            </p>
                        </div>
                    ))}
                </div>

                {/* TABLE */}
                <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
                    <table className="w-full text-sm">
                        <thead className="bg-gray-100 text-gray-800">
                            <tr>
                                <th className="p-4 text-left font-semibold">Rank</th>
                                <th className="p-4 text-left font-semibold">Student</th>
                                <th className="p-4 text-left font-semibold">Points</th>
                                <th className="p-4 text-left font-semibold">Accuracy</th>
                                <th className="p-4 text-left font-semibold">Revision</th>
                                <th className="p-4 text-left font-semibold">Writing</th>
                                <th className="p-4 text-left font-semibold">Streak</th>
                            </tr>
                        </thead>

                        <tbody>
                            {sorted.map((student, index) => {
                                const isCurrentUser =
                                    student.name === "Prarthana";

                                return (
                                    <tr
                                        key={student.id}
                                        className={`border-t transition ${isCurrentUser
                                            ? "bg-indigo-50"
                                            : "hover:bg-gray-50"
                                            }`}
                                    >
                                        <td className="p-4 font-semibold text-gray-900">
                                            #{index + 1}
                                        </td>

                                        <td className="p-4">
                                            <div className="flex flex-col">
                                                <span className="font-semibold text-gray-900">
                                                    {student.name}
                                                </span>

                                                <div className="flex gap-2 text-xs mt-1">
                                                    {student.badges.map(
                                                        (badge, i) => (
                                                            <span
                                                                key={i}
                                                                className="bg-gray-100 px-2 py-1 rounded-md text-gray-700"
                                                            >
                                                                {badge}
                                                            </span>
                                                        )
                                                    )}
                                                </div>
                                            </div>
                                        </td>

                                        <td className="p-4 font-semibold text-indigo-600">
                                            {student.points}
                                        </td>

                                        <td className="p-4 text-gray-800 font-medium">
                                            {student.accuracy}%
                                        </td>

                                        <td className="p-4 text-gray-800 font-medium">
                                            {student.revision}%
                                        </td>

                                        <td className="p-4 text-gray-800 font-medium">
                                            {student.writing}%
                                        </td>

                                        <td className="p-4 flex items-center gap-2 text-gray-800 font-medium">
                                            {student.streak} 🔥

                                            {student.change > 0 && (
                                                <span className="text-green-600 text-xs font-semibold">
                                                    ▲ +{student.change}
                                                </span>
                                            )}

                                            {student.change < 0 && (
                                                <span className="text-red-500 text-xs font-semibold">
                                                    ▼ {student.change}
                                                </span>
                                            )}
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>

            </div>
        </AppLayout>
    );
}