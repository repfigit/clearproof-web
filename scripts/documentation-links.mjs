// The public checker runs with Node alone, without a dependency install.
export function documentationLinks(html) {
  const links = new Set();
  for (const [, href] of html.matchAll(/<a\b[^>]*?\shref="(https:\/\/docs\.clearproof\.world\/[^"]*)"/gi)) {
    links.add(href.replaceAll("&amp;", "&"));
  }
  if (!links.size) throw new Error("No documentation links were rendered");
  return [...links];
}

export function checkFragment(href, html) {
  const { hash } = new URL(href);
  if (!hash) return;
  const id = decodeURIComponent(hash.slice(1));
  // Ignore embedded scripts, including serialized Next.js page data.
  const markup = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
  for (const [, value] of markup.matchAll(/<[^>]+?\sid="([^"]+)"/gi)) {
    if (value === id) return;
  }
  throw new Error(`Missing documentation target: ${href}`);
}
