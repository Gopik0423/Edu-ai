const OpenAI = require('openai');
const logger = require('../utils/logger');

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const MODEL = process.env.OPENAI_MODEL || 'gpt-4-turbo-preview';
const MAX_TOKENS = parseInt(process.env.OPENAI_MAX_TOKENS) || 2000;

/**
 * Core function: call OpenAI and parse JSON response safely
 */
const generateJSON = async (prompt, maxTokens = MAX_TOKENS) => {
  const startTime = Date.now();

  const completion = await openai.chat.completions.create({
    model: MODEL,
    messages: [
      {
        role: 'system',
        content: 'You are an expert educational content creator for Indian school curriculum. Always return valid JSON only, no markdown, no explanation outside the JSON.',
      },
      {
        role: 'user',
        content: prompt,
      },
    ],
    max_tokens: maxTokens,
    temperature: 0.7,
    response_format: { type: 'json_object' },
  });

  const generationTime = Date.now() - startTime;
  const content = completion.choices[0].message.content;
  const tokensUsed = completion.usage?.total_tokens || 0;

  let parsed;
  try {
    parsed = JSON.parse(content);
  } catch (parseError) {
    // Try to extract JSON from the response
    const jsonMatch = content.match(/\{[\s\S]*\}|\[[\s\S]*\]/);
    if (jsonMatch) {
      parsed = JSON.parse(jsonMatch[0]);
    } else {
      throw new Error('AI returned invalid JSON format');
    }
  }

  return { data: parsed, tokensUsed, generationTime };
};

/**
 * Generate educational lesson content
 */
const generateLesson = async (promptText, maxTokens = 2500) => {
  try {
    logger.info('Generating lesson content via OpenAI...');
    const result = await generateJSON(promptText, maxTokens);
    logger.info(`Lesson generated. Tokens used: ${result.tokensUsed}, Time: ${result.generationTime}ms`);
    return result;
  } catch (error) {
    logger.error(`OpenAI lesson generation error: ${error.message}`);
    throw new Error(`AI content generation failed: ${error.message}`);
  }
};

/**
 * Generate quiz questions
 */
const generateQuiz = async (promptText) => {
  try {
    logger.info('Generating quiz via OpenAI...');

    const completion = await openai.chat.completions.create({
      model: MODEL,
      messages: [
        {
          role: 'system',
          content: 'You are an expert Indian curriculum exam question setter. Return only a valid JSON array of quiz questions.',
        },
        { role: 'user', content: promptText },
      ],
      max_tokens: 3000,
      temperature: 0.6,
      response_format: { type: 'json_object' },
    });

    const content = completion.choices[0].message.content;
    const tokensUsed = completion.usage?.total_tokens || 0;

    let parsed = JSON.parse(content);
    // Handle wrapped response
    const questions = Array.isArray(parsed) ? parsed : (parsed.questions || parsed.data || []);

    logger.info(`Quiz generated. ${questions.length} questions. Tokens: ${tokensUsed}`);
    return { data: questions, tokensUsed };
  } catch (error) {
    logger.error(`OpenAI quiz generation error: ${error.message}`);
    throw new Error(`Quiz generation failed: ${error.message}`);
  }
};

/**
 * Generate chat tutor response
 */
const generateChatResponse = async (promptText) => {
  try {
    const completion = await openai.chat.completions.create({
      model: MODEL,
      messages: [
        {
          role: 'system',
          content: 'You are a helpful, friendly AI tutor for Indian school students.',
        },
        { role: 'user', content: promptText },
      ],
      max_tokens: 600,
      temperature: 0.8,
    });

    return {
      message: completion.choices[0].message.content,
      tokensUsed: completion.usage?.total_tokens || 0,
    };
  } catch (error) {
    logger.error(`Chat tutor error: ${error.message}`);
    throw new Error(`Chat response failed: ${error.message}`);
  }
};

/**
 * Generate study notes
 */
const generateStudyNotes = async (promptText) => {
  try {
    const result = await generateJSON(promptText, 2000);
    return result;
  } catch (error) {
    logger.error(`Study notes generation error: ${error.message}`);
    throw new Error(`Study notes generation failed: ${error.message}`);
  }
};

/**
 * Generate topic recommendations
 */
const generateRecommendations = async (promptText) => {
  try {
    const completion = await openai.chat.completions.create({
      model: MODEL,
      messages: [
        {
          role: 'system',
          content: 'You are an AI learning advisor. Return only a valid JSON array of topic recommendations.',
        },
        { role: 'user', content: promptText },
      ],
      max_tokens: 1000,
      temperature: 0.5,
      response_format: { type: 'json_object' },
    });

    const content = completion.choices[0].message.content;
    const parsed = JSON.parse(content);
    const recommendations = Array.isArray(parsed) ? parsed : (parsed.recommendations || []);
    return { data: recommendations, tokensUsed: completion.usage?.total_tokens || 0 };
  } catch (error) {
    logger.error(`Recommendations generation error: ${error.message}`);
    throw new Error(`Recommendations generation failed: ${error.message}`);
  }
};

module.exports = {
  generateLesson,
  generateQuiz,
  generateChatResponse,
  generateStudyNotes,
  generateRecommendations,
};
