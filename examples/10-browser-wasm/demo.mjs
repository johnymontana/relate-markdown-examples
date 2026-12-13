import init, { query } from "../../docs/playground/vault.js";
import { readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import assert from "node:assert/strict";
const read = (file) =>
  readFileSync(new URL("../../docs/playground/" + file, import.meta.url));
await init({ module_or_path: gunzipSync(read("vault.wasm.gz")) });
for (const data of JSON.parse(read("datasets.json"))) {
  for (const [label, text] of Object.entries(data.queries)) {
    const result = JSON.parse(query(JSON.stringify(data.files), text));
    assert.equal(result.error, null);
    console.log(data.id, label, result.rows.length);
  }
}
assert.match(
  JSON.parse(query('{"Note/example.md":"hello"}', "CREATE (:Test)")).error,
  /read.only/i,
);
