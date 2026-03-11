import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PlayCircle, Youtube, ExternalLink, ChevronDown, ChevronUp } from 'lucide-react';

// Builds a curated set of YouTube search queries for a given topic
const buildVideoQueries = (topic, subject, classLevel, board) => {
  const base = `${topic} ${subject} class ${classLevel} ${board}`;
  return [
    { label: 'Full Lesson', query: `${base} explained` },
    { label: 'Quick Summary', query: `${topic} ${subject} short explanation` },
    { label: 'Practice Problems', query: `${topic} ${subject} solved examples` },
  ];
};

const VideoCard = ({ label, query, index }) => {
  const [playing, setPlaying] = useState(false);
  // YouTube's search embed — shows top result for the query
  const embedSrc = `https://www.youtube.com/embed?listType=search&list=${encodeURIComponent(query)}&autoplay=0`;
  const searchUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800"
    >
      {playing ? (
        <iframe
          src={embedSrc}
          title={label}
          className="w-full aspect-video"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button
          onClick={() => setPlaying(true)}
          className="w-full aspect-video bg-gradient-to-br from-gray-900 to-gray-800 relative flex items-center justify-center group"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/40 to-purple-900/40" />
          <div className="relative z-10 flex flex-col items-center gap-2">
            <motion.div
              whileHover={{ scale: 1.1 }}
              className="w-14 h-14 rounded-full bg-red-600 flex items-center justify-center shadow-xl"
            >
              <PlayCircle className="w-8 h-8 text-white" />
            </motion.div>
            <span className="text-white text-sm font-medium">{label}</span>
          </div>
        </button>
      )}
      <div className="flex items-center justify-between px-3 py-2">
        <div className="flex items-center gap-2">
          <Youtube className="w-4 h-4 text-red-500" />
          <span className="text-sm text-gray-700 dark:text-gray-300 font-medium">{label}</span>
        </div>
        <a
          href={searchUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1 text-xs text-indigo-500 hover:text-indigo-400"
        >
          More <ExternalLink className="w-3 h-3" />
        </a>
      </div>
    </motion.div>
  );
};

const VideoSuggestions = ({ topic, subject, classLevel, board }) => {
  const [expanded, setExpanded] = useState(true);

  if (!topic || !subject) return null;

  const videos = buildVideoQueries(topic, subject, classLevel, board);

  return (
    <div className="mt-6">
      <button
        onClick={() => setExpanded(e => !e)}
        className="flex items-center gap-2 w-full"
      >
        <div className="flex items-center gap-2 flex-1">
          <Youtube className="w-5 h-5 text-red-500" />
          <h3 className="text-lg font-bold text-gray-900 dark:text-white">
            Video Lessons
          </h3>
          <span className="px-2 py-0.5 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 text-xs rounded-full font-medium">
            YouTube
          </span>
        </div>
        {expanded ? <ChevronUp className="w-4 h-4 text-gray-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
      </button>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4 overflow-hidden"
          >
            {videos.map((v, i) => (
              <VideoCard key={v.label} {...v} index={i} />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default VideoSuggestions;
