/** GFM pipe tables: `| a | b |` rows with a `| --- | --- |` delimiter after the header. */

export const isTableRow = (line: string) => line.trimStart().startsWith("|");

export const isDelimiterRow = (line: string) =>
  line.includes("|") && /^\s*\|?\s*:?-+:?\s*(\|\s*:?-+:?\s*)*\|?\s*$/.test(line);

/** Cells of one row; `\|` is a literal pipe. */
export function parseRow(line: string): string[] {
  return line
    .trim()
    .replace(/^\|/, "")
    .replace(/(?<!\\)\|$/, "")
    .split(/(?<!\\)\|/)
    .map((c) => c.trim().replace(/\\\|/g, "|"));
}

export function rowLine(cells: string[]): string {
  return `| ${cells.map((c) => c.replace(/\n/g, " ").replace(/\|/g, "\\|")).join(" | ")} |`;
}

/** Header + body rows of a table's text (delimiter row dropped). */
export function parseTable(text: string): string[][] {
  return text
    .split("\n")
    .filter((l) => l.trim() && !isDelimiterRow(l))
    .map(parseRow);
}

/** Rows as table text; the first row is the header. Short rows are padded. */
export function tableText(rows: string[][]): string {
  const width = Math.max(...rows.map((r) => r.length));
  const pad = (r: string[]) => [...r, ...Array(width - r.length).fill("")];
  return [rowLine(pad(rows[0])), rowLine(Array(width).fill("---")), ...rows.slice(1).map((r) => rowLine(pad(r)))].join(
    "\n",
  );
}

/**
 * Tab-separated cells (what Notion, Sheets and Excel put on the clipboard for
 * a cell selection) as a markdown table, or null when it doesn't look like one.
 */
export function tsvToTable(text: string): string | null {
  const lines = text.replace(/\r/g, "").replace(/\n+$/, "").split("\n");
  if (lines.length < 2 || !lines.every((l) => l.includes("\t"))) return null;
  return tableText(lines.map((l) => l.split("\t").map((c) => c.trim())));
}
