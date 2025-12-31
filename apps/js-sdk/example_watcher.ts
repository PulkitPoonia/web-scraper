import { FirecrawlClient } from "./firecrawl/src/v2/client.ts"; // Keep the .ts extension
import * as fs from 'fs';

async function main() {
  const apiKey = process.env.FIRECRAWL_API_KEY; 
  const client = new FirecrawlClient({ apiKey });


  const start = await client.startCrawl("https://news.ycombinator.com", { limit: 5 });
  console.log("Started crawl:", start.id);

  const watcher = client.watcher(start.id, { kind: "crawl", pollInterval: 2 });

  watcher.on("document", (doc) => {
  
    const title = doc.metadata?.title || "No Title";
    console.log(`Saved: ${title}`);
    fs.appendFileSync("results.jsonl", JSON.stringify(doc) + "\n");
  });

  watcher.on("done", () => {
    console.log("Crawl finished! Open 'results.jsonl' to see your data.");
  });

  await watcher.start();
}

main().catch(console.error);