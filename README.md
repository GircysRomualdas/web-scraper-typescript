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
npm run start <url> <max_concurrency>
```

- `<url>` - The website address where the crawler begins its search.
- `<max_concurrency>` - Maximum number of concurrent requests.


#### Example
```bash
npm run start "https://blog.boot.dev/" 3
```


Output:
```
starting crawl of: https://wagslane.dev...
crawling https://wagslane.dev
crawling https://wagslane.dev
crawling https://wagslane.dev/tags/
crawling https://wagslane.dev/tags/
crawling https://wagslane.dev/about/
crawling https://wagslane.dev/about/
crawling https://wagslane.dev/index.xml
crawling https://wagslane.dev/index.xml
Got non-HTML response: application/xml
crawling https://wagslane.dev/tags/business/
crawling https://wagslane.dev/tags/business/
crawling https://wagslane.dev/posts/dark-patterns/
crawling https://wagslane.dev/posts/dark-patterns/
crawling https://wagslane.dev/posts/things-i-dont-want-to-do-to-grow-business/
crawling https://wagslane.dev/posts/things-i-dont-want-to-do-to-grow-business/
crawling https://wagslane.dev/tags/clean-code/
crawling https://wagslane.dev/tags/clean-code/
crawling https://wagslane.dev/posts/zen-of-proverbs/
crawling https://wagslane.dev/posts/zen-of-proverbs/
crawling https://wagslane.dev/posts/func-y-json-api/
crawling https://wagslane.dev/posts/func-y-json-api/
crawling https://wagslane.dev/posts/keep-your-data-raw-at-rest/
crawling https://wagslane.dev/posts/keep-your-data-raw-at-rest/
crawling https://wagslane.dev/posts/continuous-deployments-arent-continuous-disruptions/
crawling https://wagslane.dev/posts/continuous-deployments-arent-continuous-disruptions/
crawling https://wagslane.dev/posts/optimize-for-simplicit-first/
crawling https://wagslane.dev/posts/optimize-for-simplicit-first/
crawling https://wagslane.dev/tags/devops/
crawling https://wagslane.dev/tags/devops/
crawling https://wagslane.dev/posts/no-one-does-devops/
crawling https://wagslane.dev/posts/no-one-does-devops/
crawling https://wagslane.dev/posts/leave-scrum-to-rugby
crawling https://wagslane.dev/posts/leave-scrum-to-rugby
crawling https://wagslane.dev/posts/managers-that-cant-code/
crawling https://wagslane.dev/posts/managers-that-cant-code/
crawling https://wagslane.dev/posts/kanban-vs-scrum/
crawling https://wagslane.dev/posts/kanban-vs-scrum/
crawling https://wagslane.dev/tags/education/
crawling https://wagslane.dev/tags/education/
crawling https://wagslane.dev/posts/college-a-solution-in-search-of-a-problem/
crawling https://wagslane.dev/posts/college-a-solution-in-search-of-a-problem/
crawling https://wagslane.dev/tags/golang/
crawling https://wagslane.dev/tags/golang/
crawling https://wagslane.dev/posts/guard-keyword-error-handling-golang/
crawling https://wagslane.dev/posts/guard-keyword-error-handling-golang/
crawling https://wagslane.dev/posts/gos-major-version-handling/
crawling https://wagslane.dev/posts/gos-major-version-handling/
crawling https://wagslane.dev/posts/go-struct-ordering/
crawling https://wagslane.dev/posts/go-struct-ordering/
crawling https://wagslane.dev/tags/management/
crawling https://wagslane.dev/tags/management/
crawling https://wagslane.dev/tags/philosophy/
crawling https://wagslane.dev/tags/philosophy/
crawling https://wagslane.dev/posts/what-a-crazy-religion/
crawling https://wagslane.dev/posts/what-a-crazy-religion/
crawling https://wagslane.dev/posts/a-case-against-a-case-for-the-book-of-mormon/
crawling https://wagslane.dev/posts/a-case-against-a-case-for-the-book-of-mormon/
crawling https://wagslane.dev/tags/writing/
crawling https://wagslane.dev/tags/writing/
crawling https://wagslane.dev/posts/seo-is-a-scam-job/
crawling https://wagslane.dev/posts/seo-is-a-scam-job/
crawling https://wagslane.dev/posts/collapsing-quality-of-devto/
crawling https://wagslane.dev/posts/collapsing-quality-of-devto/
crawling https://wagslane.dev/posts/developers-learn-to-say-no/
crawling https://wagslane.dev/posts/developers-learn-to-say-no/
{
  'wagslane.dev': 63,
  'wagslane.dev/tags': 62,
  'wagslane.dev/about': 62,
  'wagslane.dev/index.xml': 62,
  'wagslane.dev/tags/business': 1,
  'wagslane.dev/posts/dark-patterns': 2,
  'wagslane.dev/posts/things-i-dont-want-to-do-to-grow-business': 2,
  'wagslane.dev/tags/clean-code': 1,
  'wagslane.dev/posts/zen-of-proverbs': 2,
  'wagslane.dev/posts/func-y-json-api': 2,
  'wagslane.dev/posts/keep-your-data-raw-at-rest': 2,
  'wagslane.dev/posts/continuous-deployments-arent-continuous-disruptions': 3,
  'wagslane.dev/posts/optimize-for-simplicit-first': 2,
  'wagslane.dev/tags/devops': 1,
  'wagslane.dev/posts/no-one-does-devops': 2,
  'wagslane.dev/posts/leave-scrum-to-rugby': 5,
  'wagslane.dev/posts/managers-that-cant-code': 4,
  'wagslane.dev/posts/kanban-vs-scrum': 4,
  'wagslane.dev/tags/education': 1,
  'wagslane.dev/posts/college-a-solution-in-search-of-a-problem': 2,
  'wagslane.dev/tags/golang': 1,
  'wagslane.dev/posts/guard-keyword-error-handling-golang': 2,
  'wagslane.dev/posts/gos-major-version-handling': 2,
  'wagslane.dev/posts/go-struct-ordering': 2,
  'wagslane.dev/tags/management': 1,
  'wagslane.dev/tags/philosophy': 1,
  'wagslane.dev/posts/what-a-crazy-religion': 2,
  'wagslane.dev/posts/a-case-against-a-case-for-the-book-of-mormon': 2,
  'wagslane.dev/tags/writing': 1,
  'wagslane.dev/posts/seo-is-a-scam-job': 2,
  'wagslane.dev/posts/collapsing-quality-of-devto': 2,
  'wagslane.dev/posts/developers-learn-to-say-no': 1
}
```
