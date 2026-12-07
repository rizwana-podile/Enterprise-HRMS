const FORMULA_TRIGGER_RE = /^[=+\-@\t\r]/;

function formatCsvCell(val: unknown): string {
  if (val === null || val === undefined) return '""';
  if (val instanceof Date) {
    return `"${val.toISOString()}"`;
  }
  if (typeof val === "number" || typeof val === "boolean") {
    return `"${String(val)}"`;
  }
  const raw = typeof val === "object" ? JSON.stringify(val) : String(val);
  const safe = FORMULA_TRIGGER_RE.test(raw) ? `'${raw}` : raw;
  return `"${safe.replace(/"/g, '""')}"`;
}

export class CsvExporter {
  public static toCsv(rows: Record<string, any>[], headers?: string[]): string {
    if (!rows || rows.length === 0) return "";
    const cols = headers || Object.keys(rows[0]);
    const headerLine = cols.map((c) => formatCsvCell(c)).join(",");
    const dataLines = rows.map((row) => cols.map((col) => formatCsvCell(row[col])).join(","));
    return [headerLine, ...dataLines].join("\n");
  }
}
