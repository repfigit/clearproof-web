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
const TERMS_DESCRIPTION =
  "Terms governing clearproof.world, open-source Apache-2.0 boundaries, pre-audit pilot disclaimers, synthetic-data rules, and AI-assisted content disclosure.";

export const metadata: Metadata = {
  title: "Terms of Use — clearproof",
  description: TERMS_DESCRIPTION,
  alternates: { canonical: "/terms" },
  openGraph: {
    type: "website",
    siteName: "clearproof",
    title: "Terms of Use — clearproof",
    description: TERMS_DESCRIPTION,
    url: `${SITE_URL}/terms`,
    images: DEFAULT_OG_IMAGES,
  },
  twitter: {
    card: "summary_large_image",
    title: "Terms of Use — clearproof",
    description: TERMS_DESCRIPTION,
    images: DEFAULT_TWITTER_IMAGES,
  },
};

export default function TermsPage() {
  return (
    <main className="flex-1">
      <JsonLd
        data={buildWebPageGraphJsonLd({
          path: "/terms",
          name: "Terms of Use",
          description: TERMS_DESCRIPTION,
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
            <Link href="/privacy" className="hover:text-foreground">Privacy</Link>
            <Link href={DOCS} className="hover:text-foreground">Docs</Link>
            <Link href={REPO} className="hover:text-foreground">GitHub</Link>
          </div>
        </div>
      </nav>

      <article className="mx-auto max-w-4xl px-6 py-16">
        <p className="font-mono text-xs uppercase tracking-wider text-cyan-300">Effective 2026-12-02</p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight">Terms of Use</h1>
        <p className="mt-4 text-muted-foreground">
          These Terms of Use govern your access to <strong className="text-foreground">clearproof.world</strong> and
          the public informational materials published by{" "}
          <strong className="text-foreground">clearproof contributors</strong>. By using this site, you agree to these
          terms.
        </p>

        <section className="mt-10 space-y-4">
          <h2 className="text-2xl font-semibold tracking-tight">1. Open-source software license</h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            The Clearproof codebase, SDKs, CLI, circuits, contracts, and website source code are published under the{" "}
            <Link href={`${REPO}/blob/main/LICENSE`} className="text-cyan-300 underline underline-offset-4">
              Apache License, Version 2.0
            </Link>{" "}
            (with component-level third-party notices documented in <code className="text-foreground">NOTICE</code> and{" "}
            <code className="text-foreground">LICENSES/</code>). If anything in these Terms conflicts with Apache-2.0
            regarding source code usage, Apache-2.0 governs your rights in the source code.
          </p>
        </section>

        <section className="mt-10 space-y-4">
          <h2 className="text-2xl font-semibold tracking-tight">2. Pre-audit pilot &amp; no legal or compliance advice</h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Clearproof is a <strong className="text-foreground">development pilot</strong>. Its circuits, smart
            contracts, and application components have <strong className="text-foreground">not</strong> undergone an
            independent third-party security audit, and proving keys are development-only. Nothing on this site or in
            the software constitutes legal, financial, tax, or regulatory compliance advice, nor does running Clearproof
            establish legal compliance with FATF Recommendation 16, FinCEN rules, EU Regulation 2023/1113, GDPR, or any
            other law. Consult qualified legal counsel before deploying transfer-compliance infrastructure.
          </p>
        </section>

        <section className="mt-10 space-y-4">
          <h2 className="text-2xl font-semibold tracking-tight">3. Acceptable use &amp; synthetic data only</h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Public demonstrations, walkthroughs, and the in-browser proof playground are intended solely for{" "}
            <strong className="text-foreground">synthetic test data</strong>. Do not submit real customer personal
            information, live private keys, mnemonics, production credentials, or confidential regulatory filings to
            public issues, demos, or web pages. Do not attempt to disrupt site availability or bypass security controls.
          </p>
        </section>

        <section className="mt-10 space-y-4">
          <h2 className="text-2xl font-semibold tracking-tight">4. No paid plans, subscriptions, or refunds today</h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Clearproof is currently provided free of charge as open-source software. We do not offer paid subscriptions,
            hosted commercial accounts, or paid services through this site today. Before any commercial tier or paid
            subscription is introduced, clear pricing, cancellation, and refund terms will be published and presented
            prior to purchase.
          </p>
        </section>

        <section className="mt-10 space-y-4">
          <h2 className="text-2xl font-semibold tracking-tight">5. AI-assisted development &amp; content disclosure</h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            AI coding and writing tools may assist clearproof contributors in drafting code, tests, explainers, and
            documentation. Published technical claims, release metadata, and code are reviewed by human maintainers and
            checked against automated tests in the public repositories.
          </p>
        </section>

        <section className="mt-10 space-y-4">
          <h2 className="text-2xl font-semibold tracking-tight">6. Disclaimers &amp; limitation of liability</h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Consistent with Sections 7 and 8 of the Apache License, Version 2.0, this website and all associated
            software and documentation are provided <strong className="text-foreground">&ldquo;AS IS&rdquo;</strong>{" "}
            without warranties or conditions of any kind, either express or implied, including implied warranties of
            merchantability, fitness for a particular purpose, title, or non-infringement. To the maximum extent
            permitted by applicable law, clearproof contributors are not liable for any direct, indirect, incidental,
            special, exemplary, or consequential damages arising from use of this website or the Clearproof software.
          </p>
        </section>

        <section className="mt-10 space-y-4">
          <h2 className="text-2xl font-semibold tracking-tight">7. Contact</h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Questions about these Terms or third-party attribution may be sent to{" "}
            <a href="mailto:legal@clearproof.world" className="text-cyan-300 underline underline-offset-4">
              legal@clearproof.world
            </a>{" "}
            or raised in the{" "}
            <Link href={REPO} className="text-cyan-300 underline underline-offset-4">
              public GitHub repository
            </Link>
            .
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
