import fetch from "node-fetch";

const DEEPSEEK_API_KEY = process.env.DEEPSEEK_API_KEY;
const MODEL = process.env.DEEPSEEK_MODEL || "text-davinci-1";

/**
 * generateText - DeepSeek API call using messages array with user/assistant roles
 * @param {Object} options
 * @param {string} options.input - Current user input (mandatory)
 * @param {number} options.temperature - Optional, default 1
 * @param {Array} options.history - Optional, previous messages [{role, content}]
 * @returns {Object} - { reply, history }
 */
export async function generateText({ input, temperature = 1, history = [] }) {
  if (!DEEPSEEK_API_KEY) throw new Error("DEEPSEEK_API_KEY not set in .env");

  // Build messages array including previous user/assistant history
  const messages = [...history, { role: "user", content: input }];

  const response = await fetch(`https://api.deepseek.ai/v1/chat/completions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${DEEPSEEK_API_KEY}`,
    },
    body: JSON.stringify({
      model: MODEL,
      messages,
      temperature,
      max_tokens: 500
    }),
  });

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`DeepSeek API error: ${errText}`);
  }

  const data = await response.json();
  const aiReply = data.choices?.[0]?.message?.content || data.text || data.output || "";

  // Return reply and updated history including this turn
  return {
    reply: aiReply,
    history: [...messages, { role: "assistant", content: aiReply }],
  };
}