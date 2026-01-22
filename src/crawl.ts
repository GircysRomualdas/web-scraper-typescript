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
