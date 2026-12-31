import assert from "node:assert/strict";
import test from "node:test";
import { parseCSV } from "../src/data/csv.js";

test("parses BOM, CRLF, escaped quotes, and multiline fields", () => {
  const csv = '\uFEFFtitle,message\r\n"A,B","First ""quote""\r\nSecond line"\r\n,\r\nLast,';
  assert.deepEqual(parseCSV(csv), [
    ["title", "message"],
    ["A,B", 'First "quote"\r\nSecond line'],
    ["Last", ""],
  ]);
});
