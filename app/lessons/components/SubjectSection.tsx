"use client";

import { useRef } from "react";
import { useRouter } from "next/navigation";

export default function SubjectSection({ subjectName, chapters }: any) {
    const scrollRef = useRef<HTMLDivElement>(null);
    const router = useRouter();

    const scrollLeft = () => {
        scrollRef.current?.scrollBy({ left: -300, behavior: "smooth" });
    };

    const scrollRight = () => {
        scrollRef.current?.scrollBy({ left: 300, behavior: "smooth" });
    };

    const completionPercent =
        (chapters.filter((c: any) => c.completed).length / chapters.length) * 100;

    return (
        <div className="space-y-4">

            {/* Subject Header */}
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900">
                        📘 {subjectName}
                    </h2>
                    <p className="text-sm text-gray-700">
                        {chapters.length} Chapters • {Math.round(completionPercent)}% Completed
                    </p>
                </div>
            </div>

            {/* Chapter Row */}
            <div className="relative flex items-center">

                {/* Left Arrow */}
                <button
                    onClick={scrollLeft}
                    className="absolute left-0 z-10 bg-indigo-600 text-white w-10 h-10 rounded-full shadow-md hover:shadow-lg transition flex items-center justify-center"
                >
                    ◀
                </button>

                {/* Scroll Container */}
                <div
                    ref={scrollRef}
                    className="flex gap-6 overflow-x-auto scroll-smooth snap-x px-12"
                >
                    {chapters
                        .sort((a: any, b: any) => a.order - b.order)
                        .map((chapter: any) => (
                            <div
                                key={chapter.id}
                                onClick={() => {
                                    if (!chapter.locked) {
                                        router.push(`/lessons/${chapter.id}`);
                                    }
                                }}
                                className={`min-w-[260px] bg-white p-6 rounded-2xl shadow-md snap-start transition ${chapter.locked
                                    ? "opacity-50 cursor-not-allowed"
                                    : "hover:-translate-y-1 hover:shadow-lg cursor-pointer"
                                    } ${chapter.completed
                                        ? "border-2 border-green-500"
                                        : ""
                                    }`}
                            >
                                <h3 className="font-semibold text-gray-900 mb-2">
                                    Ch {chapter.order}: {chapter.name}
                                </h3>

                                {/* Progress Bar */}
                                <div className="w-full bg-gray-300 h-2 rounded-full mb-3">
                                    <div
                                        className={`h-2 rounded-full ${chapter.completed
                                            ? "bg-green-500"
                                            : "bg-indigo-600"
                                            }`}
                                        style={{
                                            width: chapter.completed ? "100%" : "30%",
                                        }}
                                    ></div>
                                </div>

                                {chapter.completed && (
                                    <p className="text-green-600 font-medium">
                                        ✅ Completed
                                    </p>
                                )}

                                {!chapter.completed && !chapter.locked && (
                                    <p className="text-indigo-600 font-medium">
                                        ▶ Start Chapter
                                    </p>
                                )}

                                {chapter.locked && (
                                    <p className="text-gray-500 font-medium">
                                        🔒 Locked
                                    </p>
                                )}
                            </div>
                        ))}
                </div>

                {/* Right Arrow */}
                <button
                    onClick={scrollRight}
                    className="absolute right-0 z-10 bg-indigo-600 text-white w-10 h-10 rounded-full shadow-md hover:shadow-lg transition flex items-center justify-center"
                >
                    ▶
                </button>

            </div>
        </div>
    );
}
