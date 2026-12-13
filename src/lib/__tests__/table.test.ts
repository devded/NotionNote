import { describe, expect, it } from "vitest";
import { tsvToTable } from "../table";

describe("tsvToTable", () => {
  it("turns pasted cells into a markdown table", () => {
    expect(tsvToTable("a\tb\r\n1\t2\n")).toBe("| a | b |\n| --- | --- |\n| 1 | 2 |");
  });
  it("ignores ordinary text", () => {
    expect(tsvToTable("hello\nworld")).toBeNull();
    expect(tsvToTable("one\ttab")).toBeNull();
  });
});
