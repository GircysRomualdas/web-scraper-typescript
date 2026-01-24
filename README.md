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
starting crawl of: https://crawler-test.com/...
crawling https://crawler-test.com/
crawling https://crawler-test.com/mobile/separate_desktop
crawling https://crawler-test.com/mobile/desktop_with_AMP_as_mobile
crawling https://crawler-test.com/mobile/separate_desktop_with_different_h1
crawling https://crawler-test.com/mobile/separate_desktop_with_different_title
crawling https://crawler-test.com/mobile/separate_desktop_with_different_wordcount
crawling https://crawler-test.com/mobile/separate_desktop_with_different_links_in
crawling https://crawler-test.com/mobile/separate_desktop_with_different_links_out
crawling https://crawler-test.com/mobile/separate_desktop_with_mobile_not_subdomain
crawling https://crawler-test.com/mobile/desktop_with_self_canonical_mobile_and_amp
crawling https://crawler-test.com/mobile/separate_mobile_with_mobile_not_subdomain
crawling https://crawler-test.com/mobile/dynamic
crawling https://crawler-test.com/mobile/responsive
crawling https://crawler-test.com/mobile/no_mobile_configuration
crawling https://crawler-test.com/mobile/other_desktop_that_links_to_the_same_mobile_pages
crawling https://crawler-test.com/mobile/amp_with_separate_mobile
crawling https://crawler-test.com/mobile/responsive_with_amp
crawling https://crawler-test.com/mobile/amp_with_responsive
crawling https://crawler-test.com/mobile/no_mobile_with_amp
crawling https://crawler-test.com/mobile/amp_with_no_mobile
crawling https://crawler-test.com/mobile/amp_no_references
crawling https://crawler-test.com/mobile/amp_as_desktop_amp_and_mobile
crawling https://crawler-test.com/mobile/separate_amp_with_self_canonical
crawling https://crawler-test.com/mobile/separate_desktop_irregular_media
crawling https://crawler-test.com/mobile/separate_desktop_response_header_alt
Reached maximum number of pages to crawl.
{
  'crawler-test.com': 2,
  'crawler-test.com/mobile/separate_desktop': 1,
  'crawler-test.com/mobile/desktop_with_AMP_as_mobile': 1,
  'crawler-test.com/mobile/separate_desktop_with_different_h1': 1,
  'crawler-test.com/mobile/separate_desktop_with_different_title': 1,
  'crawler-test.com/mobile/separate_desktop_with_different_wordcount': 1,
  'crawler-test.com/mobile/separate_desktop_with_different_links_in': 1,
  'crawler-test.com/mobile/separate_desktop_with_different_links_out': 1,
  'crawler-test.com/mobile/separate_desktop_with_mobile_not_subdomain': 1,
  'crawler-test.com/mobile/desktop_with_self_canonical_mobile_and_amp': 1,
  'crawler-test.com/mobile/separate_mobile_with_mobile_not_subdomain': 1,
  'crawler-test.com/mobile/dynamic': 1,
  'crawler-test.com/mobile/responsive': 1,
  'crawler-test.com/mobile/no_mobile_configuration': 1,
  'crawler-test.com/mobile/other_desktop_that_links_to_the_same_mobile_pages': 1,
  'crawler-test.com/mobile/amp_with_separate_mobile': 1,
  'crawler-test.com/mobile/responsive_with_amp': 1,
  'crawler-test.com/mobile/amp_with_responsive': 1,
  'crawler-test.com/mobile/no_mobile_with_amp': 1,
  'crawler-test.com/mobile/amp_with_no_mobile': 1,
  'crawler-test.com/mobile/amp_no_references': 1,
  'crawler-test.com/mobile/amp_as_desktop_amp_and_mobile': 1,
  'crawler-test.com/mobile/separate_amp_with_self_canonical': 1,
  'crawler-test.com/mobile/separate_desktop_irregular_media': 1,
  'crawler-test.com/mobile/separate_desktop_response_header_alt': 1,
  'crawler-test.com/description_tags/description_with_whitespace': 1
}
```
