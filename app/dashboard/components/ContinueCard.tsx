"use client";

import { useRouter } from "next/navigation";
import { subjects } from "../../data/courses";

export default function ContinueCard() {
    const router = useRouter();

    // Get first subject
    const subject = subjects[0];

    // Get first unlocked lesson
    const lesson = subject.lessons.find((l) => !l.locked);

    if (!lesson) {
        return (
            <div className="bg-white p-6 rounded-2xl shadow-md">
                <p className="text-gray-900 font-semibold">
                    Start your first lesson 🚀
                </p>
            </div>
        );
    }

    return (
        <div className="bg-white p-6 rounded-2xl shadow-md">

            <h2 className="text-xl font-bold text-gray-900 mb-2">
                📘 {subject.name}
            </h2>

            <p className="text-gray-800 mb-4">
                {lesson.title}
            </p>

            {/* Progress Bar */}
            <div className="w-full bg-gray-300 h-3 rounded-full mb-4">
                <div
                    className="bg-indigo-600 h-3 rounded-full transition-all duration-500"
                    style={{ width: `${lesson.progress}%` }}
                ></div>
            </div>

            <button
                onClick={() => router.push("/lessons")}
                className="bg-indigo-600 text-white px-6 py-2 rounded-xl hover:bg-indigo-700 transition"
            >
                ▶ Continue Learning
            </button>

        </div>
    );
}
