import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Default model & system message from .env
const MODEL = process.env.OPENAI_MODEL || "gpt-4.1-mini";
const SYSTEM_MSG =
  process.env.OPENAI_SYSTEM_MSG || "You are a helpful AI assistant.";

/**
 * generateText - OpenAI provider with multi-turn support
 * @param {Object} options
 * @param {string} options.input - Current user input (mandatory)
 * @param {number} options.temperature - Optional, default 1
 * @param {Array} options.history - Optional, previous messages [{role, content}]
 * @returns {Object} - { reply, history }
 */
export async function generateText({ input, temperature = 1, history = [] }) {
  // Build messages array with system, previous history, and current user input
  const messages = [
    { role: "system", content: SYSTEM_MSG },
    ...history,
    { role: "user", content: input },
  ];

  const response = await client.chat.completions.create({
    model: MODEL,
    messages,
    temperature,
  });

  const aiReply = response.choices[0].message.content;

  // Return reply and updated history including this turn
  return {
    reply: aiReply,
    history: [
      ...history,
      { role: "user", content: input },
      { role: "assistant", content: aiReply },
    ],
  };
}
