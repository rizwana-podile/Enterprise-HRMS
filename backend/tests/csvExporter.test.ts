import { describe, it, expect } from "vitest";
import { CsvExporter } from "../src/utils/csvExporter.js";

describe("CsvExporter formula injection protection and formatting", () => {
  it("returns empty string for empty input", () => {
    expect(CsvExporter.toCsv([])).toBe("");
  });

  it("neutralizes spreadsheet formula triggers and escapes quotes", () => {
    const csv = CsvExporter.toCsv([
      {
        name: '=CMD("calc")',
        note: '+SUM(A1:A2)',
        handle: '@admin',
        quote: 'He said "hello"',
        joinedAt: new Date("2026-01-15T10:00:00.000Z"),
        balance: -42,
      },
    ]);
    const lines = csv.split("\n");
    expect(lines).toHaveLength(2);
    expect(lines[1]).toContain(`"'=CMD(""calc"")"`);
    expect(lines[1]).toContain(`"'+SUM(A1:A2)"`);
    expect(lines[1]).toContain(`"'@admin"`);
    expect(lines[1]).toContain(`"He said ""hello"""`);
    expect(lines[1]).toContain(`"2026-01-15T10:00:00.000Z"`);
    expect(lines[1]).toContain(`"-42"`);
  });
});
