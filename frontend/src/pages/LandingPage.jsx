import Hero from '../components/landing/Hero';
import Features from '../components/landing/Features';
import AIDemo from '../components/landing/AIDemo';
import Testimonials from '../components/landing/Testimonials';
import { Link } from 'react-router-dom';

const LandingPage = () => {
  return (
    <div className="min-h-screen">
      <Hero />
      <Features />
      <AIDemo />
      <Testimonials />

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-center">
        <h2 className="text-4xl font-extrabold mb-4">Ready to Start Your Learning Journey?</h2>
        <p className="text-indigo-200 mb-8 text-lg">Join 50,000+ students learning smarter with AI</p>
        <Link to="/register">
          <button className="px-10 py-4 bg-white text-indigo-700 font-bold rounded-xl hover:bg-indigo-50 transition-colors text-lg shadow-xl">
            Get Started for Free ✨
          </button>
        </Link>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-8 text-center text-sm">
        <p>© 2024 EduAI. Made with ❤️ for Indian Students. CBSE · ICSE · State Boards</p>
      </footer>
    </div>
  );
};

export default LandingPage;
