# Web scraper

A concurrent web crawler that collects page metadata and links starting from a given URL, then exports the results to `report.csv` for analysis.

This project is part of Boot.dev's [Build a Web Scraper in TypeScript](https://www.boot.dev/courses/build-web-scraper-typescript) course.

---

## Requirements

- Node 22.15.0

---

## Installation

1. Clone the repository.

2. Install dependencies:
```bash
npm install
```

---

## Usage

### Run web scraper:
```bash
npm run start <url> <max_concurrency> <max_pages>
```

- `<url>` - The website address where the crawler begins its search.
- `<max_concurrency>` - Maximum number of concurrent requests.
- `<max_pages>` - Maximum number of pages to crawl.


#### Example
```bash
npm run start "https://crawler-test.com/" 3 25
```


Output:
```
starting crawl of: https://blog.boot.dev/...
crawling https://blog.boot.dev/
crawling https://blog.boot.dev/news/bootdev-beat-2026-01/
crawling https://blog.boot.dev/news/bootdev-beat-2025-12/
crawling https://blog.boot.dev/jobs/supply-demand-broken-programming-education/
crawling https://blog.boot.dev/news/bootdev-beat-2025-11/
crawling https://blog.boot.dev/education/vibe-coding-hell/
crawling https://blog.boot.dev/news/bootdev-beat-2025-10/
crawling https://blog.boot.dev/news/bootdev-beat-2025-09/
crawling https://blog.boot.dev/create-a-course/
crawling https://blog.boot.dev/news/training-grounds-launch/
crawling https://blog.boot.dev/news/bootdev-beat-2025-08/
crawling https://blog.boot.dev/news/hackathon-2025/
crawling https://blog.boot.dev/news/bootdev-beat-2025-07/
crawling https://blog.boot.dev/news/bootdev-beat-2025-06/
crawling https://blog.boot.dev/education/is-boot-dev-free/
crawling https://blog.boot.dev/news/bootdev-beat-2025-05/
crawling https://blog.boot.dev/news/bootdev-beat-2025-04/
crawling https://blog.boot.dev/news/bootdev-beat-2025-03/
crawling https://blog.boot.dev/news/bootdev-beat-2025-02/
crawling https://blog.boot.dev/computer-science/18-months-with-gpt-4/
crawling https://blog.boot.dev/news/bootdev-beat-2025-01/
crawling https://blog.boot.dev/tutorials/python/lists/
crawling https://blog.boot.dev/tutorials/python/loops/
crawling https://blog.boot.dev/tutorials/python/functions/
crawling https://blog.boot.dev/tutorials/python/variables/
Reached maximum number of pages to crawl.
Report written to /home/romas/workspace/web-scraper-typescript/report.csv
```
