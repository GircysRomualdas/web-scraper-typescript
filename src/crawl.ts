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

export async function getHTML(url: string): string {
  const res = await fetch(url, {
    method: "GET",
    headers: {
      "User-Agent": "BootCrawler/1.0",
    },
  });

  if (!res.ok) {
    throw new Error(`Got Network error: ${(err as Error).message}`);
  }

  if (res.status > 399) {
    throw new Error(`failed to fetch from ${url} status code ${res.status}`);
  }

  const contentType = res.headers.get("content-type") || "";
  if (!contentType.includes("text/html")) {
    throw new Error(`failed to fetch from ${url}: content type not HTML`);
  }

  return res.text();
}
