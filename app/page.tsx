export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-600 to-purple-700 flex items-center justify-center">
      <div className="text-center text-white px-6">
        <h1 className="text-5xl font-bold mb-6">
          EduAdv AI Learning Platform
        </h1>

        <p className="text-lg mb-8">
          Personalized AI-powered learning for Grades 6–10
        </p>

        <div className="space-x-4">
          <a
            href="/login"
            className="bg-white text-blue-700 px-6 py-3 rounded-xl font-semibold hover:bg-gray-200 transition"
          >
            Get Started
          </a>

          <a
            href="/dashboard"
            className="border border-white px-6 py-3 rounded-xl font-semibold hover:bg-white hover:text-blue-700 transition"
          >
            Explore Demo
          </a>
        </div>
      </div>
    </main>
  );
}
