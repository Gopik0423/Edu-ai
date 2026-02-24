"use client";

import { useRouter } from "next/navigation";

export default function LessonCard({ lesson }: any) {
    const router = useRouter();

    const cardState = lesson.locked
        ? "opacity-50 cursor-not-allowed"
        : "cursor-pointer hover:-translate-y-1 hover:shadow-lg";

    return (
        <div
            onClick={() => {
                if (!lesson.locked) {
                    router.push(`/lessons/${lesson.id}`);
                }
            }}
            className={`min-w-[260px] bg-white p-6 rounded-2xl shadow-md transition snap-start ${cardState}`}
        >
            <h3 className="font-bold text-gray-900 mb-1">
                {lesson.title}
            </h3>

            <p className="text-sm text-gray-700 mb-3">
                {lesson.chapter}
            </p>

            {/* Progress Bar */}
            <div className="w-full bg-gray-300 h-2 rounded-full mb-3">
                <div
                    className={`h-2 rounded-full ${lesson.completed
                        ? "bg-green-500"
                        : "bg-indigo-600"
                        }`}
                    style={{ width: `${lesson.progress}%` }}
                ></div>
            </div>

            {/* Status */}
            {lesson.completed && (
                <p className="text-green-600 font-medium">✅ Completed</p>
            )}

            {!lesson.completed && !lesson.locked && (
                <p className="text-indigo-600 font-medium">▶ Continue</p>
            )}

            {lesson.locked && (
                <p className="text-gray-500 font-medium">🔒 Locked</p>
            )}
        </div>
    );
}
