import "dotenv/config";
import readline from "readline";
import { generateText } from "../aiClient.js";

// Simple CLI argument parser
function getArg(name) {
  const arg = process.argv.find((a) => a.startsWith(`--${name}=`));
  if (!arg) return undefined;
  return arg.split("=")[1];
}

// Default settings from CLI or fallback
const temperature = getArg("temp") ? parseFloat(getArg("temp")) : 1;
const provider = getArg("provider") || "openai";

if (Number.isNaN(temperature) || temperature < 0 || temperature > 2) {
  console.error("Temperature must be a number between 0 and 2");
  process.exit(1);
}

console.log(`AI CLI Playground - Provider: ${provider}, Temperature: ${temperature}`);
console.log("Type 'exit' to quit\n");

// Setup readline interface for interactive session
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
  prompt: "> ",
});

let chatHistory = [];

rl.prompt();

rl.on("line", async (line) => {
  const input = line.trim();

  if (!input) {
    rl.prompt();
    return;
  }

  if (input.toLowerCase() === "exit" || input.toLowerCase() === "quit") {
    console.log("Goodbye!");
    rl.close();
    return;
  }

  try {
    const { reply, history } = await generateText({ input, temperature, provider, history: chatHistory });
    console.log("\nAI:", reply, "\n");
    chatHistory = history;
  } catch (err) {
    console.error("Error:", err.message);
  }

  rl.prompt();
}).on("close", () => {
  process.exit(0);
});