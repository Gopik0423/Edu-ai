"use client";

import { useState } from "react";
import Sidebar from "../components/Sidebar";
import TestInterface from "./TestInterface";

export default function TestsPage() {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [startTest, setStartTest] = useState(false);

    if (startTest) {
        return <TestInterface onExit={() => setStartTest(false)} />;
    }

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
                        Tests
                    </h1>

                    <div />
                </div>

                {/* Today's Smart Revision */}
                <Section title="Today's Smart Revision">
                    <div className="space-y-4">
                        <TestCard
                            title="Mathematics – Fractions"
                            due="Today"
                            onStart={() => setStartTest(true)}
                            highlight="orange"
                        />
                        <TestCard
                            title="Science – The Cell"
                            due="Today"
                            onStart={() => setStartTest(true)}
                            highlight="orange"
                        />
                    </div>
                </Section>

                {/* Scheduled Tests */}
                <Section title="Scheduled Tests">
                    <div className="grid md:grid-cols-2 gap-6">
                        <TestCard
                            title="Maths – Integers"
                            due="In 3 Days"
                            highlight="blue"
                        />
                        <TestCard
                            title="Science – Light"
                            due="Overdue"
                            highlight="red"
                        />
                    </div>
                </Section>

                {/* Chapter Tests */}
                <Section title="Chapter Tests">
                    <SimpleList
                        items={[
                            "Maths – Chapter 1 Test",
                            "Maths – Chapter 2 Test",
                            "Science – Chapter 1 Test",
                        ]}
                    />
                </Section>

                {/* AI Smart Practice */}
                <Section title="AI Smart Practice">
                    <div className="bg-white border border-gray-200 rounded-xl p-6">
                        <p className="text-gray-700 text-sm mb-3">
                            Weak Areas Identified:
                        </p>
                        <ul className="text-gray-600 text-sm mb-4 list-disc pl-4">
                            <li>Fractions Word Problems</li>
                            <li>Electricity Concepts</li>
                        </ul>

                        <button className="px-4 py-2 bg-indigo-600 text-white text-sm rounded-md">
                            Generate Adaptive Test
                        </button>
                    </div>
                </Section>

            </div>
        </>
    );
}

function Section({ title, children }: any) {
    return (
        <div className="mb-12">
            <h2 className="text-lg font-medium text-gray-900 mb-6">
                {title}
            </h2>
            {children}
        </div>
    );
}

function TestCard({ title, due, onStart, highlight }: any) {
    const borderColor =
        highlight === "red"
            ? "border-red-400"
            : highlight === "orange"
                ? "border-orange-400"
                : "border-indigo-300";

    return (
        <div className={`bg-white border ${borderColor} rounded-xl p-6`}>
            <h3 className="text-sm font-medium text-gray-900 mb-2">
                {title}
            </h3>
            <p className="text-xs text-gray-500 mb-4">
                Due: {due}
            </p>

            {onStart && (
                <button
                    onClick={onStart}
                    className="px-4 py-2 bg-indigo-600 text-white text-sm rounded-md"
                >
                    Start Test
                </button>
            )}
        </div>
    );
}

function SimpleList({ items }: any) {
    return (
        <div className="bg-white border border-gray-200 rounded-xl p-6 space-y-3">
            {items.map((item: string, index: number) => (
                <p key={index} className="text-sm text-gray-700">
                    {item}
                </p>
            ))}
        </div>
    );
}