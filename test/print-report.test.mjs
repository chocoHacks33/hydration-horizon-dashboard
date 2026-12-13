import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const projectUrl = new URL("../", import.meta.url);

test("the weekly report exposes a print action and print-specific layout", async () => {
  const [html, app, styles] = await Promise.all([
    readFile(new URL("index.html", projectUrl), "utf8"),
    readFile(new URL("app.mjs", projectUrl), "utf8"),
    readFile(new URL("styles.css", projectUrl), "utf8")
  ]);

  assert.match(html, /id="print-report"/);
  assert.match(app, /window\.print\(\)/);
  assert.match(styles, /@media print/);
  assert.match(styles, /display: table-header-group/);
  assert.match(styles, /break-inside: avoid/);
});
