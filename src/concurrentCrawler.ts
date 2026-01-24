import pLimit from "p-limit";
import { normalizeURL, getURLsFromHTML } from "./crawl";

class ConcurrentCrawler {
    private baseURL: string;
    private pages: Record<string, number>;
    private limit: <T>(fn: () => Promise<T>) => Promise<T>;

    constructor(baseURL: string, maxConcurrency: number) {
        this.baseURL = baseURL;
        this.pages = {};
        this.limit = pLimit(maxConcurrency);
    }

    private addPageVisit(normalizedURL: string): boolean {
        if (normalizedURL in this.pages) {
            this.pages[normalizedURL] += 1;
            return false;
        }
        this.pages[normalizedURL] = 1;
        return true;
    }

    private async getHTML(url: string): Promise<string> {
        return await this.limit(async () => {
            
            const res = await fetch(url, {
                headers: { "User-Agent": "BootCrawler/1.0" },
            });
            
            if (res.status > 399) {
                throw new Error(`Got HTTP error: ${res.status} ${res.statusText}`);
            }
            
            const contentType = res.headers.get("content-type") || "";
            if (!contentType.includes("text/html")) {
                throw new Error(`Got non-HTML response: ${contentType}`);
            }
        
            return res.text();
        });

    }

    private async crawlPage(currentURL: string): Promise<void> {
        const base = new URL(this.baseURL);
        const current = new URL(currentURL);

        if (base.hostname !== current.hostname) return;
        
        const normalizedCurrentURL = normalizeURL(currentURL);
        if (!this.addPageVisit(normalizedCurrentURL)) return;

        console.log(`crawling ${currentURL}`);
        let html = "";
        try {
            html = await this.getHTML(currentURL);
        } catch (err) {
            console.log(`${err}`);
            return;
        }


        const nextURLs = getURLsFromHTML(html, currentURL);
        const promises = nextURLs.map((url) => this.crawlPage(url))
        await Promise.all(promises);
    }

    async crawl(): Promise<Record<string, number>> {
        await this.crawlPage(this.baseURL);
        return this.pages;
    }
}

export async function crawlSiteAsync(
    baseURL: string, 
    maxConcurrency: number
): Promise<Record<string, number>> {
    const crawler = new ConcurrentCrawler(baseURL, maxConcurrency);
    return await crawler.crawl();
}