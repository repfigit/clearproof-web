import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { DOCS } from "@/lib/project-catalogue";
import {
  buildWebPageGraphJsonLd,
  DEFAULT_OG_IMAGES,
  DEFAULT_TWITTER_IMAGES,
  SITE_URL,
} from "@/lib/seo";

const REPO = "https://github.com/repfigit/clearproof";
const PRIVACY_DESCRIPTION =
  "How clearproof.world and docs.clearproof.world handle visitor data, cookies, cookieless analytics, GDPR/CCPA rights, and self-hosted software boundaries.";

export const metadata: Metadata = {
  title: "Privacy Policy — clearproof",
  description: PRIVACY_DESCRIPTION,
  alternates: { canonical: "/privacy" },
  openGraph: {
    type: "website",
    siteName: "clearproof",
    title: "Privacy Policy — clearproof",
    description: PRIVACY_DESCRIPTION,
    url: `${SITE_URL}/privacy`,
    images: DEFAULT_OG_IMAGES,
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy — clearproof",
    description: PRIVACY_DESCRIPTION,
    images: DEFAULT_TWITTER_IMAGES,
  },
};

export default function PrivacyPage() {
  return (
    <main className="flex-1">
      <JsonLd
        data={buildWebPageGraphJsonLd({
          path: "/privacy",
          name: "Privacy Policy",
          description: PRIVACY_DESCRIPTION,
        })}
      />
      <nav aria-label="Main navigation" className="sticky top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-sm">
        <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-4 px-6 py-4">
          <Link href="/" className="flex items-center gap-2 text-lg font-bold">
            <Image src="/logo.png" alt="" width={28} height={28} />
            <span>clear<span className="text-gradient">proof</span></span>
          </Link>
          <div className="flex flex-wrap gap-5 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-foreground">Home</Link>
            <Link href="/terms" className="hover:text-foreground">Terms</Link>
            <Link href={DOCS} className="hover:text-foreground">Docs</Link>
            <Link href={REPO} className="hover:text-foreground">GitHub</Link>
          </div>
        </div>
      </nav>

      <article className="mx-auto max-w-4xl px-6 py-16">
        <p className="font-mono text-xs uppercase tracking-wider text-cyan-300">Effective 2026-12-02</p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight">Privacy Policy</h1>
        <p className="mt-4 text-muted-foreground">
          This Privacy Policy explains what information is processed when you visit{" "}
          <strong className="text-foreground">clearproof.world</strong> and its companion documentation site{" "}
          <strong className="text-foreground">docs.clearproof.world</strong>, operated by{" "}
          <strong className="text-foreground">clearproof contributors</strong>. Clearproof is currently an open-source,
          pre-audit development pilot; no commercial entity operates a hosted Clearproof transfer service at this time.
        </p>

        <section className="mt-10 space-y-4">
          <h2 className="text-2xl font-semibold tracking-tight">1. Data minimization &amp; what we collect</h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            We do not collect data we do not need. <strong className="text-foreground">clearproof.world</strong> has no
            user accounts, no login forms, no email capture forms, no advertising trackers, and no client-side analytics
            scripts. Fonts (Geist and Geist Mono) are self-hosted at build time so your browser makes no third-party
            requests to Google Fonts.
          </p>
          <ul className="list-disc space-y-2 pl-6 text-sm text-muted-foreground">
            <li>
              <strong className="text-foreground">Hosting &amp; network logs:</strong> Both websites are hosted on Vercel.
              When your browser requests a page, Vercel processes standard transient network metadata (IP address, request
              path, user-agent, timestamp) to deliver the site and defend against abuse under Vercel&rsquo;s privacy
              practices.
            </li>
            <li>
              <strong className="text-foreground">Cookieless docs analytics:</strong>{" "}
              <strong className="text-foreground">docs.clearproof.world</strong> uses Vercel Web Analytics to measure
              aggregate page views and referrers without cookies, without persistent cross-site identifiers, and without
              personal profiles.
            </li>
            <li>
              <strong className="text-foreground">In-browser proof playground:</strong> The verifier at{" "}
              <code className="text-foreground">docs.clearproof.world/playground</code> executes BN254 Groth16 pairing
              locally in your browser using synthetic fixtures. Do not paste real personal data or live secrets into it.
            </li>
            <li>
              <strong className="text-foreground">Voluntary communications:</strong> If you open a GitHub issue, pull
              request, security advisory, or send an email to{" "}
              <a href="mailto:privacy@clearproof.world" className="text-cyan-300 underline underline-offset-4">
                privacy@clearproof.world
              </a>{" "}
              or{" "}
              <a href="mailto:security@clearproof.world" className="text-cyan-300 underline underline-offset-4">
                security@clearproof.world
              </a>
              , we process only the information you choose to send so we can respond.
            </li>
          </ul>
        </section>

        <section className="mt-10 space-y-4">
          <h2 className="text-2xl font-semibold tracking-tight">2. Cookies &amp; tracking</h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            <strong className="text-foreground">clearproof.world</strong> sets zero cookies and does not run tracking
            scripts. <strong className="text-foreground">docs.clearproof.world</strong> uses only cookieless aggregate
            analytics and does not set advertising or cross-site tracking cookies. Because we do not use non-essential
            cookies, no cookie consent banner is displayed today. If non-essential cookies or third-party tracking are
            ever introduced, an opt-in consent banner will be deployed before they are activated.
          </p>
        </section>

        <section className="mt-10 space-y-4">
          <h2 className="text-2xl font-semibold tracking-tight">3. Self-hosted Clearproof software</h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Clearproof&rsquo;s open-source API, SDK, CLI, and smart contracts are designed to be self-hosted by regulated
            institutions and developers. In self-hosted deployments, the operator — not clearproof contributors — is the
            independent data controller responsible for obtaining user consent (such as wallet-signed{" "}
            <code className="text-foreground">EnrollmentConsent</code> and SIWE signatures), encrypting records at rest
            and in transit (AES-256-GCM, RFC 9180 HPKE v2, and KMS/HSM envelope encryption), handling session deletion (
            <code className="text-foreground">POST /auth/logout</code>) and credential revocation, and fulfilling local
            data-protection and Travel Rule obligations.
          </p>
        </section>

        <section className="mt-10 space-y-4">
          <h2 className="text-2xl font-semibold tracking-tight">4. European (GDPR / UK GDPR) rights</h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            For visitors in the EEA, UK, or Switzerland, any minimal server-log processing relies on legitimate interest
            (Article 6(1)(f) GDPR) to serve and protect public documentation, and voluntary correspondence relies on your
            consent or request (Article 6(1)(a)/(b)). You have the right to request access, rectification, erasure,
            restriction, portability, or to object to processing, and to lodge a complaint with your local supervisory
            authority. Where institutions self-host Clearproof for regulated transfers, GDPR Article 17(3)(b) statutory
            retention obligations (such as EU Regulation 2023/1113) may apply to audit records; see{" "}
            <Link href={`${DOCS}/docs/gdpr`} className="text-cyan-300 underline underline-offset-4">
              Privacy and data minimization
            </Link>
            .
          </p>
        </section>

        <section className="mt-10 space-y-4">
          <h2 className="text-2xl font-semibold tracking-tight">5. California (CCPA / CPRA) disclosures</h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            We do <strong className="text-foreground">not</strong> sell personal information and we do{" "}
            <strong className="text-foreground">not</strong> share personal information for cross-context behavioral
            advertising. Categories of data that may transiently pass through infrastructure providers are limited to
            internet/network request metadata and voluntary correspondence you send us. California residents have the
            right to know what personal information we hold, request deletion of voluntary correspondence, request
            correction, and exercise these rights without discrimination.
          </p>
        </section>

        <section className="mt-10 space-y-4">
          <h2 className="text-2xl font-semibold tracking-tight">6. Security, retention &amp; contact</h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            We retain voluntary privacy or security correspondence only as long as needed to resolve the request or
            maintain security records. To exercise GDPR/CCPA rights or ask a privacy question, email{" "}
            <a href="mailto:privacy@clearproof.world" className="text-cyan-300 underline underline-offset-4">
              privacy@clearproof.world
            </a>{" "}
            (or report security vulnerabilities privately via{" "}
            <Link href={`${REPO}/security/advisories/new`} className="text-cyan-300 underline underline-offset-4">
              GitHub Security Advisories
            </Link>
            ).
          </p>
        </section>
      </article>

      <footer className="border-t py-10">
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-4 px-6 sm:flex-row sm:justify-between">
          <p className="text-sm text-muted-foreground">clearproof · Open source under Apache-2.0</p>
          <div className="flex flex-wrap gap-6 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-foreground">Home</Link>
            <Link href="/privacy" className="hover:text-foreground">Privacy</Link>
            <Link href="/terms" className="hover:text-foreground">Terms</Link>
            <Link href={DOCS} className="hover:text-foreground">Docs</Link>
            <Link href={REPO} className="hover:text-foreground">GitHub</Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
