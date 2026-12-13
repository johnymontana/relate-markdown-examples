# Run Relate in WebAssembly

From the [repository root](../../) run

```sh
uv run demo --example browser
```

**19 presets and a read-only check**

[Open the playground](https://johnymontana.github.io/relate-markdown-examples/playground/) or serve the static site from the repository root.

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory docs
```

Visit http://127.0.0.1:8000/playground/ and run a query. Each run opens a fresh read-only MemoryVfs via the [Rust binding](../../browser/wasm/src/lib.rs). The worker runs a second query for the diagram. The diagram shows the selected note’s neighbors, the list shows up to 100 directed edges and results display up to 30 rows. Use small datasets. Edits stay in memory until refresh.

Use Node 22+ for the command-line check. Regenerate data with `uv run browser/datasets.py`. To rebuild the checked-in runtime install Rust 1.100.1 with rustup and wasm-pack, then run `bash browser/build.sh`. The script installs the WebAssembly target and builds against Cargo.lock.
