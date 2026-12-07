export class CsvExporter {
  public static toCsv(rows: Record<string, any>[], headers?: string[]): string {
    if (!rows || rows.length === 0) return "";
    const cols = headers || Object.keys(rows[0]);
    const headerLine = cols.map(c => `"${c}"`).join(",");
    const dataLines = rows.map(row => {
      return cols.map(col => {
        const val = row[col];
        if (val === null || val === undefined) return '""';
        if (typeof val === "object") return `"${JSON.stringify(val).replace(/"/g, '""')}"`;
        return `"${String(val).replace(/"/g, '""')}"`;
      }).join(",");
    });
    return [headerLine, ...dataLines].join("\n");
  }
}
