// A compact directed view of the selected file and its immediate neighbors.
// Parallel edges share a label. The accessible link list below retains each edge.
export function drawNetwork(target, links, focus, files) {
  target.replaceChildren();
  const subset = links.filter((e) => e.a === focus || e.b === focus);
  if (!subset.length) {
    target.textContent = "This note has no recorded relationships.";
    return;
  }
  const ns = "http://www.w3.org/2000/svg";
  function part(parent, tag, props, label) {
    const item = document.createElementNS(ns, tag);
    for (const [key, value] of Object.entries(props))
      item.setAttribute(key, value);
    if (label) item.textContent = label;
    parent.append(item);
    return item;
  }
  const pairs = new Map(),
    names = new Map();
  for (const row of subset) {
    names.set(row.a, row.source || row.a);
    names.set(row.b, row.target || row.b);
    const key = JSON.stringify([row.a, row.b]);
    if (!pairs.has(key))
      pairs.set(key, { from: row.a, to: row.b, types: new Set() });
    pairs.get(key).types.add(row.link);
  }
  const items = [...pairs.values()];
  const height = items.length * 56 + 18;
  const svg = part(target, "svg", {
    viewBox: "0 0 510 " + height,
    role: "img",
    "aria-label": "Relationships for " + focus,
  });
  const marker = part(part(svg, "defs", {}), "marker", {
    id: "arrow",
    markerWidth: 7,
    markerHeight: 7,
    refX: 6,
    refY: 3.5,
    orient: "auto",
  });
  part(marker, "path", { d: "M0 0 L7 3.5 L0 7Z", fill: "var(--blue)" });
  function node(path, x, y) {
    const full = names.get(path).split("/").pop().replace(/\.md$/, "");
    const short = full.length > 18 ? full.slice(0, 16) + "…" : full;
    part(svg, "rect", {
      x,
      y: y - 16,
      width: 154,
      height: 32,
      rx: 7,
      fill: path === focus ? "var(--tint)" : "var(--paper)",
      stroke: path === focus ? "var(--accent)" : "var(--input)",
      "stroke-dasharray": Object.hasOwn(files, path) ? "none" : "4 3",
    });
    part(
      svg,
      "text",
      {
        x: x + 77,
        y: y + 4,
        "text-anchor": "middle",
        fill: "var(--ink)",
        "font-size": 12,
      ...(short.length > 14 && { textLength: 138, lengthAdjust: "spacingAndGlyphs" }),
      },
      short,
    );
  }
  items.forEach(({ from, to, types }, i) => {
    const y = 37 + i * 56;
    const outward = from === focus;
    const start = outward ? "158 " + height / 2 : "352 " + y;
    const end = outward ? "352 " + y : "158 " + height / 2;
    const bend = outward
      ? "205 " + height / 2 + " 184 " + y
      : "184 " + y + " 205 " + height / 2;
    part(svg, "path", {
      d: "M" + start + " C" + bend + " " + end,
      fill: "none",
      stroke: "var(--blue)",
      "stroke-width": 1.5,
      "marker-end": "url(#arrow)",
    });
    node(outward ? to : from, 354, y);
    part(
      svg,
      "text",
      {
        x: 278,
        y: y - 8,
        "text-anchor": "middle",
        "font-size": 11,
        ...(types.size > 1 && { textLength: 140, lengthAdjust: "spacingAndGlyphs" }),
        fill: "var(--blue)",
      },
      [...types].join(" + "),
    );
  });
  node(focus, 2, height / 2);
}
