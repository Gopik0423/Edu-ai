"use client";

import { useRouter, usePathname } from "next/navigation";

interface SidebarProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
    const router = useRouter();
    const pathname = usePathname();

    const navItems = [
        { name: "Home", path: "/dashboard" },
        { name: "Couses", path: "/lessons" },
        { name: "Tests", path: "/tests" },
        { name: "AI Mentor", path: "/ai" },
        { name: "Leaderboard", path: "/leaderboard" },
        { name: "Settings", path: "/settings" },
    ];

    return (
        <>
            {/* Overlay */}
            {isOpen && (
                <div
                    onClick={onClose}
                    className="fixed inset-0 bg-black/20 z-40"
                />
            )}

            {/* Sidebar */}
            <div
                className={`fixed top-0 left-0 h-full w-64 bg-white border-r border-gray-200 z-50 transform transition-transform duration-300 ${isOpen ? "translate-x-0" : "-translate-x-full"
                    }`}
            >
                <div className="p-6 border-b border-gray-200">
                    <h1 className="text-lg font-semibold text-gray-900">
                        AcadAI
                    </h1>
                </div>

                <nav className="p-4 space-y-2">
                    {navItems.map((item) => (
                        <div
                            key={item.path}
                            onClick={() => {
                                router.push(item.path);
                                onClose();
                            }}
                            className={`flex items-center gap-3 px-3 py-2 rounded-md cursor-pointer text-sm ${pathname === item.path
                                ? "bg-indigo-50 text-indigo-600 font-medium"
                                : "text-gray-700 hover:bg-gray-100"
                                }`}
                        >
                            <span>{item.icon}</span>
                            <span>{item.name}</span>
                        </div>
                    ))}
                </nav>
            </div>
        </>
    );
}