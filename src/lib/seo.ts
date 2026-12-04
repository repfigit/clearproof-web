export const SITE_URL = "https://www.clearproof.world";
export const DOCS_SITE_URL = "https://docs.clearproof.world";
export const REPO_URL = "https://github.com/repfigit/clearproof";
export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const OG_IMAGE_ALT = "clearproof — prove the checks passed, keep the data sealed";

export const DEFAULT_OG_IMAGES = [
  {
    url: "/opengraph-image",
    width: 1200,
    height: 630,
    alt: OG_IMAGE_ALT,
  },
];

export const DEFAULT_TWITTER_IMAGES = ["/twitter-image"];

export function serializeJsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data).replaceAll("<", "\\u003c");
}

export function buildHomepageGraphJsonLd(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORG_ID,
        name: "clearproof",
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/logo.png`,
        },
        sameAs: [REPO_URL, DOCS_SITE_URL],
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: SITE_URL,
        name: "clearproof",
        alternateName: ["Clearproof"],
        publisher: { "@id": ORG_ID },
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${SITE_URL}/#software`,
        name: "clearproof",
        description:
          "Open-source ZK transfer-compliance evidence combining Groth16 proofs, RFC 9180 HPKE counterparty PII envelopes, TRP-v3/TRISA v3/TAIP-10 interop, and offline-verifiable audit packs.",
        applicationCategory: "DeveloperApplication",
        operatingSystem: "Cross-platform",
        url: SITE_URL,
        license: "https://www.apache.org/licenses/LICENSE-2.0",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
        publisher: { "@id": ORG_ID },
      },
    ],
  };
}

export function buildWebPageGraphJsonLd(options: {
  path: string;
  name: string;
  description: string;
}): Record<string, unknown> {
  const url = `${SITE_URL}${options.path}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: options.name,
        description: options.description,
        isPartOf: { "@id": WEBSITE_ID },
        publisher: { "@id": ORG_ID },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: options.name,
          },
        ],
      },
    ],
  };
}
