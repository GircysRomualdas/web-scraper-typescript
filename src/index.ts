import { crawlPage } from "./crawl";

async function main() {
  try {
    if (process.argv.length < 3) {
      console.log("no website provided");
      process.exit(1);
    }
    if (process.argv.length > 3) {
      console.log("too many arguments provided");
      process.exit(1);
    }
    const baseURL = process.argv[2];
    console.log(`starting crawl of: ${baseURL}...`);

    const pages = await crawlPage(baseURL);
    console.log(pages);
    
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
  process.exit(0);
}

main();
