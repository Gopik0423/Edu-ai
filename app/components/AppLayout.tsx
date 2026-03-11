"use client";

import { useState } from "react";
import { useRouter, usePathname } from "next/navigation";

export default function AppLayout({ children }: any) {
    const [open, setOpen] = useState(false);
    const router = useRouter();
    const pathname = usePathname();

    const navItem = (label: string, path: string) => (
        <div
            onClick={() => {
                router.push(path);
                setOpen(false);
            }}
            className={`cursor-pointer px-4 py-2 rounded-md transition ${pathname === path
                ? "bg-indigo-100 text-indigo-600 font-semibold"
                : "text-gray-700 hover:bg-gray-100"
                }`}
        >
            {label}
        </div>
    );

    return (
        <div className="flex min-h-screen bg-gray-50">

            {/* SIDEBAR */}
            <div
                className={`fixed top-0 left-0 z-40 h-full w-64 bg-white border-r border-gray-200 shadow-sm transform transition-transform duration-300 ${open ? "translate-x-0" : "-translate-x-full"
                    }`}
            >
                <div className="p-6 border-b border-gray-100">
                    <h2
                        onClick={() => router.push("/")}
                        className="text-xl font-bold text-indigo-600 cursor-pointer"
                    >
                        AcadAI
                    </h2>
                </div>

                <nav className="p-6 space-y-2 text-sm">
                    {navItem("Home", "/")}
                    {navItem("Courses", "/lessons")}
                    {navItem("Tests", "/tests")}
                    {navItem("Leaderboard", "/leaderboard")}
                    {navItem("AI Mentor", "/ai")}
                </nav>
            </div>

            {/* OVERLAY */}
            {open && (
                <div
                    className="fixed inset-0 bg-black/20 z-30"
                    onClick={() => setOpen(false)}
                />
            )}

            {/* MAIN AREA */}
            <div className="flex-1 flex flex-col w-full">

                {/* TOP BAR */}
                <div className="h-14 bg-white border-b border-gray-200 flex items-center px-6">
                    <button
                        onClick={() => setOpen(!open)}
                        className="text-gray-700 hover:text-indigo-600 text-xl"
                    >
                        ☰
                    </button>
                </div>

                {/* PAGE CONTENT */}
                <div className="p-6">{children}</div>
            </div>
        </div>
    );
}