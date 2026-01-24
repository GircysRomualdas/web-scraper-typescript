import { JSDOM } from "jsdom";

export function normalizeURL(raw_url: string): string {
  const urlObj = new URL(raw_url);
  let fullPath = `${urlObj.host}${urlObj.pathname}`;
  if (fullPath.slice(-1) === "/") {
    fullPath = fullPath.slice(0, -1);
  }
  return fullPath;
}

export function getH1FromHTML(html: string): string {
  try {
    const dom = new JSDOM(html);
    const doc = dom.window.document;
    const h1 = doc.querySelector("h1");
    return (h1?.textContent ?? "").trim();
  } catch {
    return "";
  }
}

export function getFirstParagraphFromHTML(html: string): string {
  try {
    const dom = new JSDOM(html);
    const doc = dom.window.document;

    const main = doc.querySelector("main");
    const p = main?.querySelector("p") ?? doc.querySelector("p");
    return (p?.textContent ?? "").trim();
  } catch {
    return "";
  }
}

export function getURLsFromHTML(html: string, baseURL: string): string[] {
  const urls: string[] = [];

  try {
    const dom = new JSDOM(html);
    const doc = dom.window.document;
    const links = doc.querySelectorAll("a");

    links.forEach((link) => {
      const href = link.getAttribute("href");
      if (!href) return;

      try {
        const path = new URL(href, baseURL).toString();
        urls.push(path);
      } catch {}
    });
  } catch {}

  return urls;
}

export function getImagesFromHTML(html: string, baseURL: string): string[] {
  const urls: string[] = [];

  try {
    const dom = new JSDOM(html);
    const doc = dom.window.document;
    const imgs = doc.querySelectorAll("img");

    imgs.forEach((img) => {
      const src = img.getAttribute("src");
      if (!src) return;

      try {
        const path = new URL(src, baseURL).toString();
        urls.push(path);
      } catch {}
    });
  } catch {}

  return urls;
}

export type ExtractedPageData = {
  url: string;
  h1: string;
  first_paragraph: string;
  outgoing_links: string[];
  image_urls: string[];
};

export function extractPageData(
  html: string,
  pageURL: string,
): ExtractedPageData {
  return {
    url: pageURL,
    h1: getH1FromHTML(html),
    first_paragraph: getFirstParagraphFromHTML(html),
    outgoing_links: getURLsFromHTML(html, pageURL),
    image_urls: getImagesFromHTML(html, pageURL),
  };
}

async function getHTML(url: string): Promise<string> {
  console.log(`crawling ${url}`);

  const res = await fetch(url, {
    headers: { "User-Agent": "BootCrawler/1.0" },
  });


  if (res.status > 399) {
    console.log(`Got HTTP error: ${res.status} ${res.statusText}`);
    return "";
  }

  const contentType = res.headers.get("content-type") || "";
  if (!contentType.includes("text/html")) {
    console.log(`Got non-HTML response: ${contentType}`);
    return "";
  }

  return res.text();
}

export async function crawlPage(
  baseURL: string, 
  currentURL: string = baseURL, 
  pages: Record<string, number> = {}
): Promise<Record<string, number>> {
  const base = new URL(baseURL);
  const current = new URL(currentURL);

  if (base.hostname !== current.hostname) {
    return pages;
  }
  
  const normalizedCurrent = normalizeURL(currentURL);

  if (normalizedCurrent in pages) {
    pages[normalizedCurrent] += 1;
    return pages;
  }
  pages[normalizedCurrent] = 1;

  console.log(`crawling ${currentURL}`);
  let html = "";
  try {
    html = await getHTML(currentURL);
  } catch (err) {
    console.log(`${err}`);
    return pages;
  }


  const nextURLs = getURLsFromHTML(html, currentURL);
  for (const nextURL of nextURLs) {
    pages = await crawlPage(baseURL, nextURL, pages);
  }

  return pages;
}