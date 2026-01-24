import pLimit from "p-limit";
import { normalizeURL, getURLsFromHTML, extractPageData, ExtractedPageData } from "./crawl";

class ConcurrentCrawler {
    private baseURL: string;
    private pages: Record<string, ExtractedPageData>;
    private limit: <T>(fn: () => Promise<T>) => Promise<T>;
    private maxPages: number;
    private shouldStop = false;
    private allTasks = new Set<Promise<void>>();
    private abortController = new AbortController();
    private visited = new Set<string>();

    constructor(baseURL: string, maxConcurrency: number, maxPages: number) {
        this.baseURL = baseURL;
        this.pages = {};
        this.limit = pLimit(maxConcurrency);
        this.maxPages = Math.max(1, maxPages);
    }

    private addPageVisit(normalizedURL: string): boolean {
        if (this.shouldStop) return false;

        if (this.visited.has(normalizedURL)) {
            return false;
        }

        if (this.visited.size >= this.maxPages) {
            this.shouldStop = true;
            console.log("Reached maximum number of pages to crawl.");
            return false;
        }

        this.visited.add(normalizedURL);
        return true;
    }

    private async getHTML(url: string): Promise<string> {
        return await this.limit(async () => {
            let res: Response;

            res = await fetch(url, {
                headers: { "User-Agent": "BootCrawler/1.0" },
                signal: this.abortController.signal,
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
        if (this.shouldStop) return;

        const base = new URL(this.baseURL);
        const current = new URL(currentURL);

        if (base.hostname !== current.hostname) return;
        
        const normalizedURL = normalizeURL(currentURL);

        console.log(`crawling ${currentURL}`);
        let html = "";
        try {
            html = await this.getHTML(currentURL);
        } catch (_) {
            return;
        }

        const data = extractPageData(html, currentURL);
        this.pages[normalizedURL] = data;
        
        const crawlPromises: Promise<void>[] = [];
        for (const nextURL of data.outgoing_links) {
            if (this.shouldStop) break;

            const base = new URL(this.baseURL);
            const current = new URL(nextURL);

            if (base.hostname !== current.hostname) continue;

            const normalized = normalizeURL(nextURL);
            if (!this.addPageVisit(normalized)) continue;

            const task = this.crawlPage(nextURL);
            this.allTasks.add(task);
            task.finally(() => this.allTasks.delete(task));
            crawlPromises.push(task);
        }


        await Promise.all(crawlPromises);
    }

    async crawl(): Promise<Record<string, ExtractedPageData>> {
        const normalizedRoot = normalizeURL(this.baseURL);
        if (!this.addPageVisit(normalizedRoot)) {
            return this.pages;
        }

        const rootTask = this.crawlPage(this.baseURL);
        this.allTasks.add(rootTask);

        try {
            await rootTask;
        } finally {
            this.allTasks.delete(rootTask);
        }

        await Promise.allSettled(Array.from(this.allTasks));

        return this.pages;
    }
}

export async function crawlSiteAsync(
    baseURL: string, 
    maxConcurrency: number,
    maxPages: number,
): Promise<Record<string, ExtractedPageData>> {
    const crawler = new ConcurrentCrawler(baseURL, maxConcurrency, maxPages);
    return await crawler.crawl();
}