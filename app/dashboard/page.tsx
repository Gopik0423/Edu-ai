"use client";

import { useState } from "react";
import Sidebar from "../components/Sidebar";

export default function DashboardPage() {
    const [sidebarOpen, setSidebarOpen] = useState(false);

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
                        AcadAI
                    </h1>

                    <div />
                </div>

                {/* Welcome Section */}
                <div className="mb-10">
                    <h2 className="text-2xl font-semibold text-gray-900">
                        Welcome back, Prarthana
                    </h2>
                    <p className="text-gray-500 mt-1">
                        Continue your academic progress
                    </p>
                </div>

                <div className="grid lg:grid-cols-3 gap-8">

                    {/* LEFT SIDE */}
                    <div className="lg:col-span-2 space-y-8">

                        {/* Continue Learning */}
                        <Card>
                            <h3 className="text-lg font-medium text-gray-900 mb-2">
                                Mathematics
                            </h3>
                            <p className="text-gray-500 text-sm mb-4">
                                Introduction to Algebra
                            </p>

                            <div className="w-full bg-gray-200 h-2 rounded-full mb-4">
                                <div className="bg-indigo-600 h-2 rounded-full w-2/3" />
                            </div>

                            <button className="px-4 py-2 bg-indigo-600 text-white text-sm rounded-md hover:bg-indigo-700 transition">
                                Continue Learning
                            </button>
                        </Card>

                        {/* Upcoming Tests */}
                        <div className="grid md:grid-cols-3 gap-6">
                            <SmallCard title="Test 1 Due Today" />
                            <SmallCard title="Test 2 in 2 Days" />
                            <SmallCard title="Weekly Revision Reminder" />
                        </div>

                        {/* Performance Stats */}
                        <div className="grid md:grid-cols-4 gap-6">
                            <StatCard title="Completion" value="65%" />
                            <StatCard title="Accuracy" value="82%" />
                            <StatCard title="Study Time" value="5h This Week" />
                            <StatCard title="Lessons Done" value="18" />
                        </div>

                        {/* Leaderboard Preview */}
                        <Card>
                            <h3 className="text-md font-medium text-gray-900 mb-3">
                                Leaderboard Preview
                            </h3>
                            <p className="text-gray-700 text-sm">
                                Your Rank: <span className="font-medium">#5</span>
                            </p>
                            <p className="text-gray-500 text-sm mt-1">
                                Points: 1200
                            </p>

                            <button className="mt-4 text-indigo-600 text-sm hover:underline">
                                View Full Leaderboard
                            </button>
                        </Card>

                        {/* AI Quick Actions */}
                        <Card>
                            <h3 className="text-md font-medium text-gray-900 mb-4">
                                Need help understanding something?
                            </h3>

                            <div className="grid md:grid-cols-3 gap-4">
                                <ActionButton text="Chat with AI" />
                                <ActionButton text="Speak to AI" />
                                <ActionButton text="Generate Study Plan" />
                            </div>
                        </Card>

                    </div>

                    {/* RIGHT SIDE */}
                    <div className="space-y-6">

                        <InsightCard title="Current Streak" value="7 Days" sub="+ Keep it going!" />
                        <InsightCard title="Points" value="1,240" sub="+120 this week" />
                        <InsightCard title="Rank" value="#12" sub="Top 15% of class" />
                        <InsightCard title="Study Time" value="6h 45m" sub="+5% improvement" />
                        <InsightCard title="Courses Completed" value="4" sub="You’re improving faster than last week!" />

                    </div>
                </div>

            </div>
        </>
    );
}

function Card({ children }: any) {
    return (
        <div className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-sm transition">
            {children}
        </div>
    );
}

function SmallCard({ title }: any) {
    return (
        <div className="bg-white border border-gray-200 rounded-xl p-5 text-sm text-gray-700 hover:shadow-sm transition">
            {title}
        </div>
    );
}

function StatCard({ title, value }: any) {
    return (
        <div className="bg-white border border-gray-200 rounded-xl p-5 hover:shadow-sm transition">
            <p className="text-sm text-gray-500 mb-1">{title}</p>
            <p className="text-md font-semibold text-gray-900">{value}</p>
        </div>
    );
}

function InsightCard({ title, value, sub }: any) {
    return (
        <div className="bg-white border border-gray-200 rounded-xl p-5">
            <p className="text-sm text-gray-500 mb-1">{title}</p>
            <p className="text-lg font-semibold text-gray-900">{value}</p>
            <p className="text-xs text-gray-500 mt-1">{sub}</p>
        </div>
    );
}

function ActionButton({ text }: any) {
    return (
        <button className="px-4 py-3 border border-gray-200 rounded-lg text-sm text-gray-700 hover:bg-gray-100 transition">
            {text}
        </button>
    );
}