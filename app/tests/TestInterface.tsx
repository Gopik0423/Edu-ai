"use client";

import { useState, useEffect } from "react";

const questions = [
    {
        question: "What is 1/2 + 1/2?",
        options: ["1", "2", "1/4", "0"],
        answer: "1",
    },
    {
        question: "Which planet is closest to the Sun?",
        options: ["Earth", "Mars", "Mercury", "Jupiter"],
        answer: "Mercury",
    },
];

export default function TestInterface({ onExit }: any) {
    const [current, setCurrent] = useState(0);
    const [selected, setSelected] = useState<string | null>(null);
    const [score, setScore] = useState(0);
    const [timeLeft, setTimeLeft] = useState(300);
    const [finished, setFinished] = useState(false);

    /* ---------------- TIMER ---------------- */

    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft((prev) => {
                if (prev <= 1) {
                    clearInterval(timer);
                    setFinished(true);
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    /* ---------------- HANDLE NEXT ---------------- */

    const handleNext = () => {
        if (selected === questions[current].answer) {
            setScore((prev) => prev + 1);
        }

        setSelected(null);

        if (current + 1 < questions.length) {
            setCurrent(current + 1);
        } else {
            setFinished(true);
        }
    };

    /* ---------------- RESULT SCREEN ---------------- */

    if (finished) {
        const percentage = Math.round(
            (score / questions.length) * 100
        );

        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center px-6">
                <div className="bg-white border border-gray-200 rounded-xl p-10 w-full max-w-md text-center shadow-sm">
                    <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                        Test Completed
                    </h2>

                    <p className="text-lg text-gray-700 mb-2">
                        Score:{" "}
                        <span className="font-semibold">
                            {percentage}%
                        </span>
                    </p>

                    <p className="text-sm text-gray-500 mb-6">
                        {score} / {questions.length} correct answers
                    </p>

                    <button
                        onClick={onExit}
                        className="px-5 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition"
                    >
                        Back to Tests
                    </button>
                </div>
            </div>
        );
    }

    /* ---------------- TIMER FORMAT ---------------- */

    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

    const isLowTime = timeLeft < 60;

    /* ---------------- TEST SCREEN ---------------- */

    return (
        <div className="min-h-screen bg-gray-50 px-6 py-12">
            <div className="max-w-2xl mx-auto bg-white border border-gray-200 rounded-xl p-10 shadow-sm">

                {/* Header */}
                <div className="flex justify-between items-center mb-8 text-sm">
                    <span className="text-gray-500">
                        Question {current + 1} of {questions.length}
                    </span>

                    <span
                        className={`font-medium ${isLowTime
                            ? "text-red-500"
                            : "text-gray-600"
                            }`}
                    >
                        Time Left: {minutes}:
                        {seconds < 10 ? `0${seconds}` : seconds}
                    </span>
                </div>

                {/* Question */}
                <h2 className="text-xl font-semibold text-gray-900 mb-8">
                    {questions[current].question}
                </h2>

                {/* Options */}
                <div className="space-y-4">
                    {questions[current].options.map(
                        (option) => (
                            <button
                                key={option}
                                onClick={() =>
                                    setSelected(option)
                                }
                                className={`w-full text-left px-5 py-4 border rounded-lg text-base font-medium transition ${selected === option
                                    ? "border-indigo-600 bg-indigo-100 text-indigo-700"
                                    : "border-gray-300 bg-white text-gray-900 hover:bg-gray-50"
                                    }`}
                            >
                                {option}
                            </button>
                        )
                    )}
                </div>

                {/* Next Button */}
                <div className="mt-8 flex justify-end">
                    <button
                        onClick={handleNext}
                        disabled={!selected}
                        className="px-6 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                        {current + 1 === questions.length
                            ? "Finish"
                            : "Next"}
                    </button>
                </div>

            </div>
        </div>
    );
}