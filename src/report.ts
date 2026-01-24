import * as fs from "node:fs";
import * as path from "node:path";
import type { ExtractedPageData } from "./crawl";

function csvEscape(field: string): string {
  const needsQuoting = /[",\n]/.test(field);
  const escaped = field.replace(/"/g, '""');
  return needsQuoting ? `"${escaped}"` : escaped;
}

export function writeCSVReport(
  pageData: Record<string, ExtractedPageData>,
  filename = "report.csv",
): void {
  const headers = [
    "page_url",
    "h1",
    "first_paragraph",
    "outgoing_link_urls",
    "image_urls",
  ];

  const rows: string[] = [headers.join(",")];

  for (const page of Object.values(pageData)) {
    const row = [
      page.url,
      page.h1,
      page.first_paragraph,
      page.outgoing_links.join(";"),
      page.image_urls.join(";"),
    ].map(csvEscape);

    rows.push(row.join(","));
  }

  const filePath = path.resolve(process.cwd(), filename);
  fs.writeFileSync(filePath, rows.join("\r\n"), "utf-8");

  console.log(`Report written to ${filePath}`);
}
