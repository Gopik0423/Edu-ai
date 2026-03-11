export default function ReminderSection() {
    return (
        <div className="grid md:grid-cols-3 gap-4">

            <div className="bg-white p-4 rounded-xl shadow-md font-semibold text-gray-900 border-l-4 border-yellow-400">
                📝 Test 1 Due Today
            </div>

            <div className="bg-white p-4 rounded-xl shadow-md font-semibold text-gray-900 border-l-4 border-blue-500">
                🗓 Test 2 in 2 Days
            </div>

            <div className="bg-white p-4 rounded-xl shadow-md font-semibold text-gray-900 border-l-4 border-indigo-600">
                📅 Weekly Revision Reminder
            </div>

        </div>
    );
}
