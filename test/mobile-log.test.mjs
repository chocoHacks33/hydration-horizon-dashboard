import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const projectUrl = new URL("../", import.meta.url);

test("the responsive log keeps a table caption and cell labels", async () => {
  const [html, app, styles] = await Promise.all([
    readFile(new URL("index.html", projectUrl), "utf8"),
    readFile(new URL("app.mjs", projectUrl), "utf8"),
    readFile(new URL("styles.css", projectUrl), "utf8")
  ]);

  assert.match(html, /<caption class="visually-hidden">Hydration log/);
  assert.match(app, /cell\.dataset\.label = label/);
  assert.match(styles, /content: attr\(data-label\)/);
  assert.match(styles, /grid-template-columns: minmax\(6\.5rem/);
});
