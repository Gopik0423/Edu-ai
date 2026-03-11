export default function AIMentorCard() {
    return (
        <div className="bg-indigo-600 text-white p-6 rounded-2xl shadow-lg">

            <h2 className="text-xl font-bold mb-4">
                🤖 Need help understanding something?
            </h2>

            <div className="flex gap-4 flex-wrap">
                <button className="bg-white text-indigo-600 px-4 py-2 rounded-xl font-medium">
                    💬 Chat with AI
                </button>
                <button className="bg-white text-indigo-600 px-4 py-2 rounded-xl font-medium">
                    🎙 Speak to AI
                </button>
                <button className="bg-white text-indigo-600 px-4 py-2 rounded-xl font-medium">
                    📅 Generate Study Plan
                </button>
            </div>

        </div>
    );
}
