import * as openAI from "./providers/openAI.js";
import * as deepSeek from "./providers/deepSeek.js";

export async function generateText({
  input,
  temperature = 1,
  provider = "openai",
}) {
  switch (provider.toLowerCase()) {
    case "openai":
      return openAI.generateText({ input, temperature });
    case "deepseek":
      return deepSeek.generateText({ input, temperature });
    default:
      throw new Error(`Unknown provider: ${provider}`);
  }
}
