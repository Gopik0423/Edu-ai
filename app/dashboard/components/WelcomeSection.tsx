"use client";

export default function WelcomeSection() {
    const today = new Date().toLocaleDateString("en-IN", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
    });

    return (
        <div className="space-y-4">

            {/* Header Row */}
            <div>
                <h1 className="text-2xl font-semibold text-gray-900">
                    Welcome back, Prarthana
                </h1>
                <p className="text-sm text-gray-600 mt-1">
                    Continue your academic progress
                </p>
            </div>

            {/* Stats Row */}
            <div className="flex flex-wrap gap-8 text-sm text-gray-700 border-t border-gray-200 pt-4">

                <div>
                    <span className="text-gray-500">Date</span>
                    <div className="font-medium text-gray-900">
                        {today}
                    </div>
                </div>

                <div>
                    <span className="text-gray-500">Current Streak</span>
                    <div className="font-medium text-gray-900">
                        7 Days
                    </div>
                </div>

                <div>
                    <span className="text-gray-500">Today’s Goal</span>
                    <div className="font-medium text-gray-900">
                        2 Lessons • 1 Test
                    </div>
                </div>

            </div>

        </div>
    );
}