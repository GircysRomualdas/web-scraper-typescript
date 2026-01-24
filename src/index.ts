import { crawlSiteAsync } from "./concurrentCrawler";

async function main() {
  try {
    if (process.argv.length < 4) {
      console.log("no website or maxc oncurrency provided");
      process.exit(1);
    }
    if (process.argv.length > 4) {
      console.log("too many arguments provided");
      process.exit(1);
    }
    const baseURL = process.argv[2];
    const maxConcurrency = Number(process.argv[3]);
    console.log(`starting crawl of: ${baseURL}...`);

    const pages = await crawlSiteAsync(baseURL, maxConcurrency);
    console.log(pages);

  } catch (err) {
    console.error(err);
    process.exit(1);
  }
  process.exit(0);
}

main();
