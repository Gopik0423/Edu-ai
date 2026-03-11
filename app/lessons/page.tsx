"use client";

import { useState, useRef } from "react";
import Sidebar from "../components/Sidebar";
import { syllabus } from "../data/syllabus";

export default function LessonsPage() {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [language, setLanguage] = useState<"en" | "ta">("en");

    const subjects = syllabus.tn[6];

    return (
        <>
            <Sidebar
                isOpen={sidebarOpen}
                onClose={() => setSidebarOpen(false)}
            />

            <div className="min-h-screen bg-gray-50 px-8 py-8">

                {/* Top Bar */}
                <div className="flex items-center justify-between mb-10">
                    <button
                        onClick={() => setSidebarOpen(true)}
                        className="text-gray-700 text-lg"
                    >
                        ☰
                    </button>

                    <h1 className="text-xl font-semibold text-gray-900">
                        Courses
                    </h1>

                    <div />
                </div>

                {/* Language Toggle */}
                <div className="mb-10 inline-flex border border-gray-300 rounded-md overflow-hidden">
                    <button
                        onClick={() => setLanguage("en")}
                        className={`px-4 py-1 text-sm ${language === "en"
                            ? "bg-indigo-600 text-white"
                            : "bg-white text-gray-700"
                            }`}
                    >
                        English
                    </button>

                    <button
                        onClick={() => setLanguage("ta")}
                        className={`px-4 py-1 text-sm ${language === "ta"
                            ? "bg-indigo-600 text-white"
                            : "bg-white text-gray-700"
                            }`}
                    >
                        Tamil
                    </button>
                </div>

                {/* Subjects */}
                <div className="space-y-14">
                    {subjects.map((subject: any) => (
                        <SubjectSection
                            key={subject.id}
                            subject={subject}
                            language={language}
                        />
                    ))}
                </div>
            </div>
        </>
    );
}

/* SUBJECT SECTION */

function SubjectSection({ subject, language }: any) {
    const scrollRef = useRef<HTMLDivElement>(null);

    const scroll = (direction: "left" | "right") => {
        if (!scrollRef.current) return;
        const width = scrollRef.current.offsetWidth;

        scrollRef.current.scrollBy({
            left: direction === "left" ? -width : width,
            behavior: "smooth",
        });
    };

    return (
        <div>
            <div className="flex items-center justify-between mb-4">
                <div>
                    <h2 className="text-lg font-medium text-gray-900">
                        {subject.name}
                    </h2>
                    <p className="text-sm text-gray-500">
                        {subject.chapters.length} Chapters
                    </p>
                </div>

                <div className="flex gap-2">
                    <button
                        onClick={() => scroll("left")}
                        className="w-8 h-8 rounded-full border border-gray-300 bg-white text-gray-600 hover:bg-gray-100"
                    >
                        ◀
                    </button>

                    <button
                        onClick={() => scroll("right")}
                        className="w-8 h-8 rounded-full border border-gray-300 bg-white text-gray-600 hover:bg-gray-100"
                    >
                        ▶
                    </button>
                </div>
            </div>

            <div
                ref={scrollRef}
                className="flex gap-6 overflow-x-auto scroll-smooth pb-4"
            >
                {subject.chapters.map((chapter: any) => (
                    <div
                        key={chapter.id}
                        className="min-w-[250px] bg-white border border-gray-200 rounded-lg p-5 hover:shadow-sm cursor-pointer"
                    >
                        <p className="text-xs text-gray-500 mb-1">
                            Chapter {chapter.order}
                        </p>

                        <h3 className="text-sm font-medium text-gray-900 mb-3">
                            {chapter.title[language]}
                        </h3>

                        <div className="w-full bg-gray-200 h-2 rounded-full">
                            <div
                                className="bg-indigo-600 h-2 rounded-full"
                                style={{ width: `${chapter.progress}%` }}
                            />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}