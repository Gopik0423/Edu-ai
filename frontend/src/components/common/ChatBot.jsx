import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Bot, User, Sparkles, Trash2, BookOpen } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';

const WELCOME = (user) => {
  const subjects = user?.subjects?.length ? user.subjects.slice(0, 3).join(', ') : 'all subjects';
  return `Hi ${user?.name?.split(' ')[0] || 'there'}! ðŸ‘‹ I'm your personal AI tutor.\n\nI'm specialised for **${user?.board || 'CBSE'} Class ${user?.class || ''}** covering ${subjects}.\n\nAsk me anything â€” concepts, doubts, practice problems, or exam tips!`;
};

const QUICK_PROMPTS = (subject, classLevel) => [
  `Explain ${subject === 'General' ? 'Newton\'s Laws' : `a key ${subject} concept`} for Class ${classLevel || 10}`,
  'Give me 3 practice problems',
  'What are important exam topics?',
  'Explain with a real-world example',
];

const ChatBot = () => {
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [subject, setSubject] = useState('General');
  const bottomRef = useRef(null);

  // Auto-set subject to user's first preferred subject
  useEffect(() => {
    if (user?.subjects?.length > 0 && subject === 'General') {
      setSubject(user.subjects[0]);
    }
  }, [user]);

  // Initialize welcome message when opened first time
  useEffect(() => {
    if (open && messages.length === 0) {
      setMessages([{ role: 'assistant', text: WELCOME(user), time: new Date() }]);
    }
  }, [open]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const sendMessage = async (overrideText) => {
    const text = (overrideText || input).trim();
    if (!text || loading) return;
    setInput('');

    const userMsg = { role: 'user', text, time: new Date() };
    setMessages(prev => [...prev, userMsg]);
    setLoading(true);

    try {
      const context = messages.slice(-6).map(m => `${m.role === 'user' ? 'Student' : 'Tutor'}: ${m.text}`).join('\n');
      const res = await api.post('/content/chat', {
        message: text,
        subject,
        conversationContext: context,
        // student context is already used server-side via req.user
      });
      const reply = res.data?.data?.response || 'Sorry, I could not get a response.';
      setMessages(prev => [...prev, { role: 'assistant', text: reply, time: new Date() }]);
    } catch {
      setMessages(prev => [...prev, {
        role: 'assistant',
        text: "I'm having trouble connecting right now. Please try again in a moment!",
        time: new Date(),
      }]);
    } finally {
      setLoading(false);
    }
  };

  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); }
  };

  const clearChat = () => {
    setMessages([]);
    setTimeout(() => setMessages([{ role: 'assistant', text: WELCOME(user), time: new Date() }]), 10);
  };

  // Build subject list: user's preferred subjects first, then others
  const userSubjects = user?.subjects || [];
  const allSubjects = ['General', ...userSubjects, ...['Mathematics', 'Science', 'Physics', 'Chemistry', 'Biology', 'English', 'Computer Science'].filter(s => !userSubjects.includes(s))];

  return (
    <>
      {/* Floating toggle button */}
      <motion.button
        onClick={() => setOpen(o => !o)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-2xl shadow-indigo-500/40 flex items-center justify-center"
      >
        <AnimatePresence mode="wait">
          {open
            ? <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}><X className="w-6 h-6" /></motion.div>
            : <motion.div key="open" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} className="relative">
                <MessageCircle className="w-6 h-6" />
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full border-2 border-white animate-pulse" />
              </motion.div>
          }
        </AnimatePresence>
      </motion.button>

      {/* Chat window */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.95 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed bottom-24 right-6 z-50 w-[380px] max-h-[600px] flex flex-col bg-white dark:bg-gray-900 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700 overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center gap-3 px-4 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
              <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center">
                <Sparkles className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-sm">AI Tutor â€” {user?.name?.split(' ')[0]}'s Assistant</p>
                <p className="text-xs text-indigo-200 truncate">
                  {user?.board} Â· Class {user?.class} Â· {subject} Â· Personalised
                </p>
              </div>
              <button onClick={clearChat} className="p-1.5 rounded-lg hover:bg-white/20 transition-colors" title="Clear chat">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

            {/* Subject selector */}
            <div className="px-3 py-2 bg-gray-50 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
              <div className="flex gap-1.5 overflow-x-auto pb-0.5 no-scrollbar">
                {allSubjects.slice(0, 8).map(s => (
                  <button
                    key={s}
                    onClick={() => setSubject(s)}
                    className={`shrink-0 px-2.5 py-1 rounded-full text-xs font-medium transition-all ${
                      subject === s
                        ? 'bg-indigo-500 text-white'
                        : 'bg-white dark:bg-gray-700 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-600 hover:border-indigo-400'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4" style={{ maxHeight: 360 }}>
              {messages.map((msg, i) => (
                <div key={i} className={`flex gap-2 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${
                    msg.role === 'user'
                      ? 'bg-indigo-100 dark:bg-indigo-900'
                      : 'bg-gradient-to-br from-indigo-500 to-purple-600'
                  }`}>
                    {msg.role === 'user'
                      ? <User className="w-4 h-4 text-indigo-600 dark:text-indigo-300" />
                      : <Bot className="w-4 h-4 text-white" />
                    }
                  </div>
                  <div className={`max-w-[78%] rounded-2xl px-3 py-2 text-sm whitespace-pre-wrap ${
                    msg.role === 'user'
                      ? 'bg-indigo-500 text-white rounded-tr-sm'
                      : 'bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200 rounded-tl-sm'
                  }`}>
                    {msg.text}
                    <p className={`text-xs mt-1 ${msg.role === 'user' ? 'text-indigo-200' : 'text-gray-400'}`}>
                      {msg.time?.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </div>
              ))}

              {loading && (
                <div className="flex gap-2">
                  <div className="w-7 h-7 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                    <Bot className="w-4 h-4 text-white" />
                  </div>
                  <div className="bg-gray-100 dark:bg-gray-800 rounded-2xl rounded-tl-sm px-4 py-3">
                    <div className="flex gap-1">
                      {[0, 1, 2].map(i => (
                        <motion.div key={i} className="w-2 h-2 bg-indigo-400 rounded-full"
                          animate={{ y: [0, -5, 0] }}
                          transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              )}
              <div ref={bottomRef} />
            </div>

            {/* Suggested prompts */}
            {messages.length <= 1 && (
              <div className="px-3 pb-2 flex gap-1.5 flex-wrap">
                {QUICK_PROMPTS(subject, user?.class).map(p => (
                  <button key={p} onClick={() => sendMessage(p)}
                    className="text-xs px-2.5 py-1.5 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-300 rounded-lg border border-indigo-200 dark:border-indigo-700 hover:bg-indigo-100 transition-colors text-left">
                    {p}
                  </button>
                ))}
              </div>
            )}

            {/* Input */}
            <div className="px-3 pb-3 pt-2 border-t border-gray-200 dark:border-gray-700">
              <div className="flex gap-2 items-end">
                <textarea
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={handleKey}
                  placeholder={`Ask about ${subject} (${user?.board} Class ${user?.class})...`}
                  rows={1}
                  className="flex-1 resize-none px-3 py-2 text-sm bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white rounded-xl border border-gray-200 dark:border-gray-700 focus:outline-none focus:border-indigo-400 placeholder-gray-400"
                  style={{ maxHeight: 80 }}
                />
                <motion.button
                  onClick={() => sendMessage()}
                  disabled={!input.trim() || loading}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white flex items-center justify-center disabled:opacity-40 shrink-0"
                >
                  <Send className="w-4 h-4" />
                </motion.button>
              </div>
              <p className="text-xs text-gray-400 mt-1.5 text-center">
                Personalised AI for {user?.board} Class {user?.class} Â· {subject}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ChatBot;
