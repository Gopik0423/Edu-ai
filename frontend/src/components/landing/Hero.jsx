import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-950 to-purple-950">
      {/* Background blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 grid lg:grid-cols-2 gap-16 items-center">
        {/* Left content */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 bg-indigo-500/20 border border-indigo-500/30 rounded-full px-4 py-1.5 mb-6"
          >
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <span className="text-indigo-300 text-sm font-medium">AI-Powered Education for India</span>
          </motion.div>

          <h1 className="text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
            Learn Smarter with{' '}
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              AI Tutoring
            </span>{' '}
            in Your Language
          </h1>

          <p className="text-lg text-slate-300 mb-8 leading-relaxed max-w-xl">
            Personalized lessons, AI-generated quizzes, and gamified learning aligned with CBSE, ICSE &amp; State Boards.
            Available in 8 Indian languages for Classes 1–12.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link to="/register">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3.5 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold rounded-xl shadow-lg shadow-indigo-500/30 hover:shadow-indigo-500/50 transition-shadow"
              >
                Start Learning Free ✨
              </motion.button>
            </Link>
            <a href="#demo">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3.5 border border-slate-600 text-slate-300 font-semibold rounded-xl hover:border-indigo-500 hover:text-white transition-colors"
              >
                Watch Demo →
              </motion.button>
            </a>
          </div>

          <div className="flex items-center gap-6 mt-10">
            {[
              { num: '50K+', label: 'Students' },
              { num: '1M+', label: 'Lessons Generated' },
              { num: '8', label: 'Indian Languages' },
            ].map(stat => (
              <div key={stat.label}>
                <p className="text-2xl font-bold text-white">{stat.num}</p>
                <p className="text-xs text-slate-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right card mockup */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="hidden lg:block"
        >
          <div className="relative">
            <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 shadow-2xl">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center">
                  🤖
                </div>
                <div>
                  <p className="text-white text-sm font-semibold">EduAI Tutor</p>
                  <p className="text-slate-400 text-xs">Generating your lesson...</p>
                </div>
              </div>
              <div className="space-y-2">
                {['Photosynthesis is the process...', 'Key concept: Chlorophyll absorbs...', 'Example: A mango tree uses...'].map((line, i) => (
                  <motion.div
                    key={i}
                    initial={{ width: 0 }}
                    animate={{ width: '100%' }}
                    transition={{ delay: 0.5 + i * 0.4, duration: 0.6 }}
                    className="h-3 bg-gradient-to-r from-indigo-400/40 to-purple-400/20 rounded-full overflow-hidden"
                    style={{ width: ['80%', '95%', '70%'][i] }}
                  >
                    <div className="h-full w-full bg-indigo-400/30" />
                  </motion.div>
                ))}
              </div>

              <div className="mt-4 grid grid-cols-3 gap-2">
                {['📖 Explanation', '🔑 Key Points', '✏️ Practice'].map(tab => (
                  <div key={tab} className="bg-white/10 rounded-lg p-2 text-center">
                    <span className="text-slate-300 text-xs">{tab}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Floating badges */}
            <motion.div
              animate={{ y: [-5, 5, -5] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -top-4 -right-4 bg-yellow-400 text-yellow-900 text-xs font-bold px-3 py-1.5 rounded-full shadow-lg"
            >
              +50 XP 🏆
            </motion.div>
            <motion.div
              animate={{ y: [5, -5, 5] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -bottom-4 -left-4 bg-green-400 text-green-900 text-xs font-bold px-3 py-1.5 rounded-full shadow-lg"
            >
              🔥 7-day streak!
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
