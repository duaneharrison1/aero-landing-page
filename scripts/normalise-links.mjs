// Runs after `astro build`. Rewrites internal links in the built HTML to the address
// each page is served and indexed at (with the trailing slash). The pages' canonical
// tags and the sitemap already use the slash form; without this, nearly every internal
// link pointed at the no-slash twin, which Google lists as a duplicate page.
// Only links to real built pages (dist/<path>/index.html) are changed. Files, anchors-only
// links, the app and other sites are left alone.
import { readdirSync, readFileSync, writeFileSync, existsSync, statSync } from "node:fs";
import { join } from "node:path";

const dist = new URL("../dist", import.meta.url).pathname;

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? walk(p) : p.endsWith(".html") ? [p] : [];
  });
}

let files = 0;
let links = 0;
for (const file of walk(dist)) {
  const before = readFileSync(file, "utf8");
  const after = before.replace(/href="(\/[^"#?]+)([#?][^"]*)?"/g, (m, path, rest = "") => {
    if (path.startsWith("//") || path.endsWith("/")) return m;
    if (!existsSync(join(dist, path, "index.html"))) return m;
    links++;
    return `href="${path}/${rest}"`;
  });
  if (after !== before) {
    writeFileSync(file, after);
    files++;
  }
}
console.log(`Link check: ${links} internal links moved to the trailing-slash form in ${files} files.`);
