export default function LeaderboardPreview() {
    return (
        <div className="bg-white p-6 rounded-2xl shadow">
            <h2 className="text-xl font-bold mb-4 text-gray-900">
                🏆 Leaderboard Preview
            </h2>

            <p className="font-medium text-gray-800">
                Your Rank: #5
            </p>

            <p className="font-medium text-gray-800">
                Points: 1200
            </p>

            <button className="mt-4 bg-indigo-600 text-white px-4 py-2 rounded-xl hover:bg-indigo-700 transition">
                View Full Leaderboard
            </button>
        </div>
    );
}
