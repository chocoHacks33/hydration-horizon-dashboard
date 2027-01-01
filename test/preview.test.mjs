import test from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";

test("preview serves dashboard assets only and survives bad URLs", { timeout: 10000 }, async t => {
  const child = spawn(process.execPath, ["server.mjs"], {
    env: { ...process.env, PORT: "0" }
  });
  t.after(() => child.kill());
  const [line] = await once(child.stdout, "data");
  const base = line.toString().match(/http:[^ ]+/)[0].trim();
  for (const path of ["/README.md", "/package.json", "/server.mjs"]) {
    assert.equal((await fetch(base + path)).status, 404);
  }
  assert.equal((await fetch(base + "/%ZZ")).status, 400);
  for (const path of ["/", "/index.html", "/styles.css", "/app.mjs?v=1", "/lib.mjs"]) {
    assert.equal((await fetch(base + path)).status, 200);
  }
});
