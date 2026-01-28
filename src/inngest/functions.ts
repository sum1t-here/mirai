import { createGoogleGenerativeAI } from "@ai-sdk/google";
import { generateText } from "ai";
import { inngest } from "./client";

export const demoGenerate = inngest.createFunction(
  { id: "demo-generate" },
  { event: "demo/generate" },
  async ({ event, step }) => {
    const google = createGoogleGenerativeAI({
      apiKey: process.env.GOOGLE_API_KEY!,
    });

    const response = await step.run("generate-text", async () => {
        return await generateText({
          model: google("gemini-2.5-flash"),
          prompt: "Write a vegetarian lasagna recipe for 4 people.",
        })
    });
  },
);  