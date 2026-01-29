import { createGoogleGenerativeAI } from "@ai-sdk/google";
import { generateText } from "ai";
import { inngest } from "./client";
import { firecrawl } from "@/lib/firecrawl";

const URL_REGEX = /https?:\/\/(?:[a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}(?:\/[^\s]*)?/g;

export const demoGenerate = inngest.createFunction(
  { id: "demo-generate" },
  { event: "demo/generate" },
  async ({ event, step }) => {
    const google = createGoogleGenerativeAI({
      apiKey: process.env.GOOGLE_API_KEY!,
    });

    const { prompt } = event.data as { prompt: string };

    // extract urls from the prompt
    const urls = await step.run("extract-urls", async () => {
        // return all urls found in the prompt
        return prompt.match(URL_REGEX) ?? [];
    }) as string[];

    // scrape the urls
    const scrapedContent = await step.run("scrape-url", async () => {

        // scrape all urls in parallel
        const results = await Promise.all(
            urls.map( async (url) => {
                const result = await firecrawl.scrape(url, { formats: ["markdown"]});

                // return the markdown content if available, otherwise return null
                return result.markdown ?? null;
            })
        );

        return results.filter(Boolean).join("\n\n");
    });

    // create final prompt
    const finalPrompt = scrapedContent ? `Context:\n${scrapedContent}\n\nQuestion:\n${prompt}` : prompt;

    // generate response
    const response = await step.run("generate-text", async () => {
        return await generateText({
          model: google("gemini-2.5-flash"),
          prompt: finalPrompt,
        })
    });
  },
);  