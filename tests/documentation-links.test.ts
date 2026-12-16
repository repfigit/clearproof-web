import { expect, it } from "vitest";
import { checkFragment, documentationLinks } from "../scripts/documentation-links.mjs";

const page = "https://docs.clearproof.world/docs/quickstart";

it("keeps distinct fragments and deduplicates identical documentation links", () => {
  const html = [page, page, page + "#one", page + "#two", "https://docs.clearproof.world.invalid/path"]
    .map(url => `<a class="link" href="${url}">Go</a>`).join("");
  expect(documentationLinks(html)).toEqual([page, page + "#one", page + "#two"]);
  expect(() => documentationLinks("")).toThrow("No documentation links");
});

it("requires the exact target on a successful page, including encoded fragments", () => {
  const html = '<h2 id="node-only-offline-example">Example</h2><div data-id="legacy"></div><script><b id="legacy"></b></script>';
  checkFragment(page, "");
  checkFragment(page + "#node%2Donly-offline-example", html);
  expect(() => checkFragment(page + "#legacy", html)).toThrow(page + "#legacy");
});
