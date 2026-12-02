// Build check for site structure. Runs after `astro build` and the link normaliser. Fails the build when:
//   - an internal link points at a page that does not exist
//   - an internal link to a page has no trailing slash (the normaliser should have fixed it)
//   - a page has no internal link pointing at it (an orphan: Google cannot find it by crawling)
//   - a sitemap address is not a real page, has no trailing slash, or is a redirect
//   - a real page is missing from the sitemap
// Redirect pages (meta refresh) and the 404 page are not counted as pages.
// Run on its own with: node scripts/check-structure.mjs
import { readdirSync, readFileSync, statSync, existsSync } from "node:fs";
import { join, relative } from "node:path";

const DIST = new URL("../dist", import.meta.url).pathname;
const SITE = process.env.SEO_SITE || "https://aeroapp.ai";
// Paths that are real addresses but not built pages here (served by the app or by the host).
const EXTERNAL = (process.env.SEO_EXTERNAL_PATHS || "/login,/signup,/new").split(",").filter(Boolean);
const errors = [];

const walk = (dir) =>
  readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? walk(p) : p.endsWith(".html") ? [p] : [];
  });

const pages = new Map(); // address -> html
for (const file of walk(DIST)) {
  const addr = "/" + relative(DIST, file).replace(/index\.html$/, "").replace(/\.html$/, "");
  const html = readFileSync(file, "utf8");
  if (/http-equiv="refresh"/i.test(html) || addr === "/404" || addr === "/404.html") continue;
  pages.set(addr, html);
}

const linkedFrom = new Map();
for (const [addr, html] of pages) {
  for (const m of html.matchAll(/href="(\/[^"#?]*)(?:[#?][^"]*)?"/g)) {
    const path = m[1];
    if (path.startsWith("//") || /\.[a-z0-9]{2,5}$/i.test(path)) continue; // protocol-relative, files
    if (EXTERNAL.some((e) => path === e || path.startsWith(e + "/"))) continue;
    const slashed = path.endsWith("/") ? path : path + "/";
    if (!pages.has(slashed)) {
      // a redirect page or a missing page
      if (!existsSync(join(DIST, path, "index.html"))) errors.push(`${addr}  links to ${path}, which is not a page`);
      continue;
    }
    if (!path.endsWith("/")) errors.push(`${addr}  links to ${path} without a trailing slash`);
    if (slashed !== addr) linkedFrom.set(slashed, (linkedFrom.get(slashed) || 0) + 1);
  }
}

for (const addr of pages.keys()) {
  if (addr !== "/" && !linkedFrom.has(addr)) errors.push(`${addr}  has no internal link pointing at it (orphan)`);
}

const sitemapFiles = walk2(DIST).filter((f) => /sitemap-\d+\.xml$/.test(f));
function walk2(dir) {
  return readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? walk2(p) : [p];
  });
}
const inMap = new Set();
for (const f of sitemapFiles) {
  for (const m of readFileSync(f, "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)) {
    const url = m[1];
    if (!url.startsWith(SITE)) { errors.push(`sitemap: ${url} is not on ${SITE}`); continue; }
    const addr = url.slice(SITE.length) || "/";
    inMap.add(addr);
    if (!addr.endsWith("/")) errors.push(`sitemap: ${url} has no trailing slash`);
    else if (!pages.has(addr)) errors.push(`sitemap: ${url} is not a built page (missing or a redirect)`);
  }
}
for (const addr of pages.keys()) if (!inMap.has(addr)) errors.push(`${addr}  is a page but is not in the sitemap`);

if (errors.length) {
  console.error(`\nStructure check failed (${errors.length}):\n` + errors.map((e) => "  - " + e).join("\n") + "\n");
  process.exit(1);
}
console.log(`Structure check passed: ${pages.size} pages, ${inMap.size} in the sitemap.`);
