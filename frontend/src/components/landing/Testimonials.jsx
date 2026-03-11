import { motion } from 'framer-motion';

const testimonials = [
  {
    name: 'Priya Sharma',
    role: 'Class 10 Student, Delhi',
    board: 'CBSE',
    avatar: 'PS',
    quote: 'EduAI helped me understand photosynthesis in Hindi! The AI explanations are so clear. My science marks improved from 65% to 89% in one term.',
    rating: 5,
    color: '#6366f1',
  },
  {
    name: 'Rahul Menon',
    role: 'Class 12 Student, Chennai',
    board: 'State Board',
    avatar: 'RM',
    quote: 'The daily streak feature keeps me motivated to study every day. I\'ve maintained a 45-day streak! The quizzes are perfect for board exam prep.',
    rating: 5,
    color: '#8b5cf6',
  },
  {
    name: 'Sneha Patil',
    role: 'Mathematics Teacher, Pune',
    board: 'ICSE',
    avatar: 'SP',
    quote: 'I use EduAI to generate lesson plans for my students. It saves hours of preparation and the content is perfectly aligned with ICSE curriculum.',
    rating: 5,
    color: '#06b6d4',
  },
  {
    name: 'Arjun Reddy',
    role: 'Class 8 Student, Hyderabad',
    board: 'CBSE',
    avatar: 'AR',
    quote: 'Finally I can learn in Telugu! The lessons make so much more sense in my language. I love the XP points — feels like a game!',
    rating: 5,
    color: '#22c55e',
  },
];

const Testimonials = () => {
  return (
    <section className="py-24 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-extrabold text-gray-900 dark:text-white mb-4"
          >
            Loved by Students Across India
          </motion.h2>
          <p className="text-lg text-gray-500 dark:text-gray-400">
            Join thousands of students and teachers transforming their learning journey
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="card p-6"
            >
              <div className="flex items-start gap-4">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0"
                  style={{ backgroundColor: t.color }}
                >
                  {t.avatar}
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-gray-900 dark:text-white">{t.name}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{t.role}</p>
                  <div className="flex items-center gap-1 mt-1">
                    <span className="text-xs bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 px-2 py-0.5 rounded-full">{t.board}</span>
                    <span className="text-yellow-400 text-sm">{'★'.repeat(t.rating)}</span>
                  </div>
                </div>
              </div>
              <blockquote className="mt-4 text-gray-600 dark:text-gray-300 text-sm leading-relaxed italic">
                "{t.quote}"
              </blockquote>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
