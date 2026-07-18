import { OpenRouter } from "@openrouter/sdk";

// If you want to use process.env.OPENROUTER_API_KEY
export const client = new OpenRouter({
  apiKey: process.env.OPENROUTER_API_KEY,
});
