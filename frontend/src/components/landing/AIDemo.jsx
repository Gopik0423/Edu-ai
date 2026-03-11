import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const demoOutput = {
  topic: 'Photosynthesis',
  subject: 'Science',
  class: '8',
  explanation: `Photosynthesis is the process by which green plants make their own food using sunlight, water, and carbon dioxide. The process takes place in the chloroplasts of plant cells, which contain a green pigment called chlorophyll.

The chemical equation for photosynthesis is:
6CO₂ + 6H₂O + Light Energy → C₆H₁₂O₆ + 6O₂

This means plants absorb carbon dioxide from the air and water from the soil, then use sunlight to convert them into glucose (food) and oxygen.`,
  keyPoints: [
    'Occurs in chloroplasts which contain chlorophyll',
    'Requires sunlight, water (H₂O), and carbon dioxide (CO₂)',
    'Produces glucose for energy and oxygen as a by-product',
    'Light-dependent and light-independent reactions occur',
  ],
};

const AIDemo = () => {
  const [started, setStarted] = useState(false);
  const [step, setStep] = useState(0);
  const [activeTab, setActiveTab] = useState('explanation');

  const handleDemo = () => {
    setStarted(true);
    setStep(1);
    setTimeout(() => setStep(2), 1500);
    setTimeout(() => setStep(3), 3000);
  };

  return (
    <section id="demo" className="py-24 bg-white dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-extrabold text-gray-900 dark:text-white mb-4"
          >
            See AI in Action
          </motion.h2>
          <p className="text-lg text-gray-500 dark:text-gray-400">Watch how EduAI generates a complete lesson in seconds</p>
        </div>

        <div className="max-w-2xl mx-auto">
          <div className="card overflow-hidden">
            {/* Form */}
            <div className="p-5 bg-gray-50 dark:bg-gray-800/50 border-b border-gray-200 dark:border-gray-700">
              <div className="grid grid-cols-2 gap-3 mb-3">
                <div>
                  <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Subject</label>
                  <div className="input-field text-sm">Science</div>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Class</label>
                  <div className="input-field text-sm">Class 8</div>
                </div>
              </div>
              <div className="mb-3">
                <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Topic</label>
                <div className="input-field text-sm">Photosynthesis</div>
              </div>
              <motion.button
                onClick={handleDemo}
                disabled={started}
                whileHover={{ scale: started ? 1 : 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="btn-primary w-full disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {!started ? '✨ Generate Lesson' : step < 3 ? '⏳ AI is thinking...' : '✅ Lesson Generated!'}
              </motion.button>
            </div>

            {/* Output */}
            <div className="p-5">
              <AnimatePresence>
                {step === 0 && (
                  <div className="flex flex-col items-center justify-center py-12 text-center text-gray-400 dark:text-gray-600">
                    <span className="text-5xl mb-3">🤖</span>
                    <p className="text-sm">Click "Generate Lesson" to see the magic</p>
                  </div>
                )}

                {step === 1 && (
                  <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-3 py-4">
                    {[...Array(4)].map((_, i) => (
                      <div key={i} className="h-3 bg-gray-200 dark:bg-gray-700 rounded-full animate-pulse" style={{ width: `${[85, 95, 70, 60][i]}%` }} />
                    ))}
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div key="partial" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce" />
                      <span className="text-sm text-gray-500 dark:text-gray-400">Generating explanation...</span>
                    </div>
                    {[...Array(3)].map((_, i) => (
                      <div key={i} className="h-3 bg-indigo-100 dark:bg-indigo-900/30 rounded-full animate-pulse" />
                    ))}
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div key="result" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-bold text-gray-900 dark:text-white">{demoOutput.topic}</h3>
                      <span className="text-xs bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 px-2 py-0.5 rounded-full">Generated in 8s</span>
                    </div>

                    <div className="flex gap-2 mb-3">
                      {['explanation', 'keyPoints'].map(tab => (
                        <button key={tab} onClick={() => setActiveTab(tab)}
                          className={`text-xs px-3 py-1 rounded-full transition-colors ${activeTab === tab ? 'bg-indigo-500 text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'}`}>
                          {tab === 'explanation' ? '📖 Explanation' : '🔑 Key Points'}
                        </button>
                      ))}
                    </div>

                    {activeTab === 'explanation' && (
                      <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-line">
                        {demoOutput.explanation}
                      </p>
                    )}
                    {activeTab === 'keyPoints' && (
                      <ul className="space-y-2">
                        {demoOutput.keyPoints.map((p, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-gray-700 dark:text-gray-300">
                            <span className="text-indigo-500 font-bold flex-shrink-0">{i + 1}.</span> {p}
                          </li>
                        ))}
                      </ul>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AIDemo;
