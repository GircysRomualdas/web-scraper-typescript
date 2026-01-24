import { crawlSiteAsync } from "./concurrentCrawler";

async function main() {
  try {
    if (process.argv.length !== 5) {
      console.log("usage: npm run start <url> <max_concurrency> <max_pages>");
      process.exit(1);
    }

    const baseURL = process.argv[2];
    const maxConcurrency = Number(process.argv[3]);
    const maxPages = Number(process.argv[4]);
    console.log(`starting crawl of: ${baseURL}...`);

    const pages = await crawlSiteAsync(baseURL, maxConcurrency, maxPages);
    console.log(pages);

  } catch (err) {
    console.error(err);
    process.exit(1);
  }
  process.exit(0);
}

main();
