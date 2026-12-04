import { describe, expect, it } from "vitest";
import robots from "../src/app/robots";
import {
  buildHomepageGraphJsonLd,
  buildWebPageGraphJsonLd,
  serializeJsonLd,
} from "../src/lib/seo";

describe("clearproof-web SEO & AI crawler configuration", () => {
  it("allows AI search citations while opting out of model training crawlers in robots.ts", () => {
    expect(robots()).toEqual({
      rules: [
        { userAgent: "*", allow: "/" },
        {
          userAgent: ["OAI-SearchBot", "ChatGPT-User", "Claude-SearchBot", "Claude-User", "PerplexityBot"],
          allow: "/",
        },
        {
          userAgent: ["GPTBot", "ClaudeBot", "Google-Extended", "Applebot-Extended", "CCBot", "meta-externalagent"],
          disallow: "/",
        },
      ],
      sitemap: "https://www.clearproof.world/sitemap.xml",
    });
  });

  it("builds valid homepage and subpage JSON-LD graphs without retired SearchAction", () => {
    const homepage = serializeJsonLd(buildHomepageGraphJsonLd());
    expect(homepage).toContain('"@type":"Organization"');
    expect(homepage).toContain('"@type":"WebSite"');
    expect(homepage).toContain('"@type":"SoftwareApplication"');
    expect(homepage).not.toContain("SearchAction");

    const privacy = serializeJsonLd(
      buildWebPageGraphJsonLd({
        path: "/privacy",
        name: "Privacy Policy",
        description: "Privacy summary",
      }),
    );
    expect(privacy).toContain('"@type":"WebPage"');
    expect(privacy).toContain('"@type":"BreadcrumbList"');
    expect(privacy).toContain("https://www.clearproof.world/privacy");
  });

  it("escapes < characters in JSON-LD serialization", () => {
    expect(serializeJsonLd({ text: "</script>" })).toBe('{"text":"\\u003c/script>"}');
  });
});
