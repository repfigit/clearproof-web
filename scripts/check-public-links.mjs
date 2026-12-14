import { checkFragment, documentationLinks } from "./documentation-links.mjs";

const origin = "https://www.clearproof.world";
const homepage = await fetch(origin, { signal: AbortSignal.timeout(20_000) });
if (!homepage.ok) throw new Error(`Homepage HTTP ${homepage.status}`);
const html = await homepage.text();
const links = documentationLinks(html);
for (const url of [...links, `${origin}/robots.txt`, `${origin}/sitemap.xml`]) {
  const response = await fetch(url, { signal: AbortSignal.timeout(20_000) });
  if (!response.ok) throw new Error(`${url}: HTTP ${response.status}`);
  if (new URL(url).hash) checkFragment(url, await response.text());
  else await response.body?.cancel();
}
const response = await fetch("https://docs.clearproof.world/api/content/project", { signal: AbortSignal.timeout(20_000) });
if (!response.ok) throw new Error(`Project catalogue HTTP ${response.status}`);
const catalogue = await response.json();
if (!html.includes(`Verified npm release: ${catalogue.npmVersion}.`)) {
  throw new Error("Homepage release status differs from the public catalogue");
}
console.log(`Verified ${links.length} documentation links, metadata routes and release status.`);
