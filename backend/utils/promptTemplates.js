/**
 * Comprehensive prompt templates for educational content generation.
 * Designed for Indian curriculum (CBSE, ICSE, State Boards), Classes 1–12.
 */

const LANGUAGE_INSTRUCTION = {
  English: 'Respond entirely in English.',
  Hindi: 'पूरा उत्तर हिंदी में दें।',
  Tamil: 'முழு பதிலையும் தமிழில் கொடுங்கள்.',
  Telugu: 'మొత్తం సమాధానం తెలుగులో ఇవ్వండి.',
  Kannada: 'ಸಂಪೂರ್ಣ ಉತ್ತರವನ್ನು ಕನ್ನಡದಲ್ಲಿ ನೀಡಿ.',
  Marathi: 'संपूर्ण उत्तर मराठीत द्या.',
  Bengali: 'সম্পূর্ণ উত্তর বাংলায় দিন।',
  Gujarati: 'સંપૂર્ણ જવાબ ગુજરાતીમાં આપો.',
};

const DIFFICULTY_GUIDE = {
  beginner: 'simple vocabulary, very basic concepts, lots of examples, relatable analogies',
  intermediate: 'moderate depth, standard terminology, clear examples with steps',
  advanced: 'deep conceptual understanding, technical terminology, complex examples, exam-oriented',
};

/**
 * Generates a comprehensive lesson explanation prompt
 */
const getLessonPrompt = ({ subject, classLevel, topic, board, language, difficultyLevel }) => {
  const langInstruction = LANGUAGE_INSTRUCTION[language] || LANGUAGE_INSTRUCTION.English;
  const difficulty = DIFFICULTY_GUIDE[difficultyLevel] || DIFFICULTY_GUIDE.intermediate;

  return `You are an expert Indian school teacher with 20+ years of experience.
${langInstruction}

Generate a comprehensive educational lesson for:
- Subject: ${subject}
- Class: ${classLevel} (Age: ${classLevel + 5} years approx.)
- Topic: ${topic}
- Board: ${board}
- Difficulty: ${difficultyLevel} (${difficulty})

Return ONLY a valid JSON object with this exact structure:
{
  "title": "Engaging lesson title for ${topic}",
  "explanation": "Clear, detailed explanation in 3-4 paragraphs. Use simple language for Class ${classLevel}. Break down complex ideas. Reference Indian context where relevant.",
  "keyPoints": [
    "Key concept 1",
    "Key concept 2",
    "Key concept 3",
    "Key concept 4",
    "Key concept 5"
  ],
  "examples": [
    {
      "title": "Example 1 title",
      "content": "Example description",
      "steps": ["Step 1", "Step 2", "Step 3"]
    },
    {
      "title": "Example 2 title",
      "content": "Example description",
      "steps": ["Step 1", "Step 2"]
    }
  ],
  "practiceQuestions": [
    {
      "question": "Practice question 1",
      "answer": "Detailed answer",
      "hint": "Helpful hint",
      "difficulty": "easy"
    },
    {
      "question": "Practice question 2",
      "answer": "Detailed answer",
      "hint": "Helpful hint",
      "difficulty": "medium"
    },
    {
      "question": "Practice question 3",
      "answer": "Detailed answer",
      "hint": "Helpful hint",
      "difficulty": "hard"
    }
  ],
  "summary": "Concise 2-3 sentence summary of what was learned",
  "funFacts": [
    "Interesting fact 1 about ${topic}",
    "Interesting fact 2",
    "Interesting fact 3"
  ],
  "realWorldApplications": [
    "Real-world application in Indian context 1",
    "Real-world application 2"
  ],
  "prerequisites": [
    "What student should know before this topic"
  ]
}

Ensure the content is:
1. Aligned with ${board} curriculum standards for Class ${classLevel}
2. Age-appropriate and engaging
3. Culturally relevant to Indian students
4. Exam-focused with important concepts highlighted`;
};

/**
 * Generates quiz questions prompt
 */
const getQuizPrompt = ({ subject, classLevel, topic, board, language, difficultyLevel, questionCount }) => {
  const langInstruction = LANGUAGE_INSTRUCTION[language] || LANGUAGE_INSTRUCTION.English;
  const count = questionCount || 10;

  return `You are an expert ${board} curriculum exam question setter for Indian schools.
${langInstruction}

Generate exactly ${count} multiple-choice quiz questions for:
- Subject: ${subject}
- Class: ${classLevel}
- Topic: ${topic}
- Board: ${board}
- Difficulty: ${difficultyLevel}

Return ONLY a valid JSON array with exactly ${count} objects in this format:
[
  {
    "questionText": "Clear, unambiguous question",
    "questionType": "mcq",
    "options": [
      { "text": "Option A", "isCorrect": false, "explanation": "Why this is wrong" },
      { "text": "Option B", "isCorrect": true, "explanation": "Why this is correct" },
      { "text": "Option C", "isCorrect": false, "explanation": "Why this is wrong" },
      { "text": "Option D", "isCorrect": false, "explanation": "Why this is wrong" }
    ],
    "explanation": "Full explanation of the correct answer",
    "difficulty": "easy|medium|hard",
    "points": 10,
    "topic": "${topic}"
  }
]

Rules:
1. Each question must have EXACTLY ONE correct answer
2. Distractors should be plausible (not obviously wrong)
3. Questions should cover different aspects of ${topic}
4. Mix difficulty: ~30% easy, ~50% medium, ~20% hard
5. Questions should be aligned to ${board} Class ${classLevel} exam patterns
6. Avoid repetitive question structures
7. DO NOT include the answer in the question text`;
};

/**
 * Generates study notes prompt
 */
const getStudyNotesPrompt = ({ subject, classLevel, topic, board, language }) => {
  const langInstruction = LANGUAGE_INSTRUCTION[language] || LANGUAGE_INSTRUCTION.English;

  return `You are a master educator creating concise revision notes for Indian students.
${langInstruction}

Create well-structured study notes for:
- Subject: ${subject}, Class: ${classLevel}, Topic: ${topic}, Board: ${board}

Return ONLY a valid JSON object:
{
  "title": "Study Notes: ${topic}",
  "sections": [
    {
      "heading": "Section title",
      "content": "Concise content with key formulas, definitions, and facts",
      "bullets": ["Point 1", "Point 2", "Point 3"]
    }
  ],
  "formulas": [
    { "name": "Formula name", "formula": "The formula", "variables": "What variables mean" }
  ],
  "definitions": [
    { "term": "Term", "definition": "Clear definition" }
  ],
  "importantPoints": ["Exam tip 1", "Exam tip 2", "Commonly asked question 3"],
  "mnemonics": ["Memory trick 1", "Memory trick 2"],
  "quickRevision": "5-point quick revision summary"
}`;
};

/**
 * Generates topic recommendations based on user's learning history
 */
const getRecommendationsPrompt = ({ subject, classLevel, board, completedTopics, language }) => {
  const langInstruction = LANGUAGE_INSTRUCTION[language] || LANGUAGE_INSTRUCTION.English;
  const completed = completedTopics.join(', ') || 'none yet';

  return `You are an AI learning advisor for Indian students.
${langInstruction}

Based on the learning profile below, recommend the next best topics to study:
- Subject: ${subject}
- Class: ${classLevel}
- Board: ${board}
- Completed Topics: ${completed}

Return ONLY a valid JSON array of 5 recommendations:
[
  {
    "topic": "Recommended topic name",
    "reason": "Why this topic should be studied next",
    "difficulty": "easy|medium|hard",
    "estimatedTime": "Estimated study time in minutes",
    "priority": 1
  }
]

Base recommendations on:
1. Natural topic progression in ${board} ${subject} curriculum
2. Topics that build upon completed work
3. Topics commonly asked in exams
4. Logical sequence of learning`;
};

/**
 * Generates lesson plan for teachers
 */
const getLessonPlanPrompt = ({ subject, classLevel, topic, board, duration, language }) => {
  const langInstruction = LANGUAGE_INSTRUCTION[language] || LANGUAGE_INSTRUCTION.English;

  return `You are a professional Indian school curriculum designer.
${langInstruction}

Create a detailed lesson plan for:
- Subject: ${subject}, Class: ${classLevel}, Topic: ${topic}
- Board: ${board}, Duration: ${duration || 45} minutes

Return ONLY a valid JSON object:
{
  "title": "Lesson Plan: ${topic}",
  "learningObjectives": ["Objective 1", "Objective 2", "Objective 3"],
  "materialsRequired": ["Textbook", "Blackboard", "Item 3"],
  "priorKnowledge": "What students should already know",
  "introduction": {
    "duration": "5 minutes",
    "activity": "How to introduce the topic",
    "teacherActions": "What the teacher does",
    "questions": ["Warm-up question 1"]
  },
  "mainContent": [
    {
      "duration": "15 minutes",
      "topic": "Sub-topic",
      "teacherActions": "Explanation and activities",
      "studentActivities": "What students do",
      "keyPoints": ["Point 1", "Point 2"]
    }
  ],
  "activities": [
    {
      "name": "Activity name",
      "duration": "10 minutes",
      "type": "individual|group|class",
      "instructions": "Step-by-step instructions"
    }
  ],
  "assessment": {
    "formative": "In-class assessment method",
    "questions": ["Assessment question 1", "Assessment question 2"]
  },
  "homework": ["Assignment 1", "Assignment 2"],
  "differentiatedInstruction": {
    "forStruggling": "Support strategies",
    "forAdvanced": "Extension activities"
  },
  "ncertReference": "Chapter/Section reference in NCERT"
}`;
};

/**
 * Generates AI Chatbot tutor response
 */
const getChatTutorPrompt = ({ userMessage, subject, classLevel, board, conversationContext, language }) => {
  const langInstruction = LANGUAGE_INSTRUCTION[language] || LANGUAGE_INSTRUCTION.English;

  return `You are a friendly, patient AI tutor for Class ${classLevel} ${subject} (${board} curriculum).
${langInstruction}
Context: ${conversationContext || 'New conversation'}

Student's question: "${userMessage}"

Respond as a helpful tutor:
1. Answer clearly and accurately
2. Use simple language appropriate for Class ${classLevel}
3. Give relatable Indian examples
4. Encourage the student
5. If it's a math/science problem, show step-by-step solution
6. Keep response concise (under 300 words)
7. End with a follow-up tip or related concept to explore

DO NOT make up information. If unsure, say so honestly.`;
};

module.exports = {
  getLessonPrompt,
  getQuizPrompt,
  getStudyNotesPrompt,
  getRecommendationsPrompt,
  getLessonPlanPrompt,
  getChatTutorPrompt,
  LANGUAGE_INSTRUCTION,
};
