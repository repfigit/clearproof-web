import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { TransferSpecimen } from "@/components/transfer-specimen";
import { JsonLd } from "@/components/json-ld";
import Image from "next/image";
import Link from "next/link";
import { DOCS, loadProjectCatalogue } from "@/lib/project-catalogue";
import { buildHomepageGraphJsonLd } from "@/lib/seo";

const REPO = "https://github.com/repfigit/clearproof";

const LIFECYCLE = [
  {
    title: "Enroll",
    body: "The customer’s wallet signs consent to a credential from an authorized issuer. The issuer’s credentials are committed to a signed root that verifiers can pin.",
  },
  {
    title: "Evaluate",
    body: "The sending institution values the transfer exactly and checks it against the active, reviewed policy. Every outcome is explained: allow, review, deny or indeterminate.",
  },
  {
    title: "Prove",
    body: "A Groth16 proof binds the credential, the sanctions status of both wallets, the valuation and the transfer itself. It publishes eight values; everything else stays private.",
  },
  {
    title: "Authorize once",
    body: "The sending institution’s authorization service resolves encrypted per-tenant trust profiles and transfer sessions in PostgreSQL, checking the proof against N-of-M multi-operator roots, revocation and the active policy. Only an allow decision consumes it, and only once; a replay fails.",
  },
  {
    title: "Seal and send",
    body: "Required transfer details are HPKE v2 encrypted to the receiving institution’s published key and delivered with the proof and signed decision over signed HTTP TRP-v3, gRPC TRISA v3, or Ed25519-signed TAIP-10 presentations. An on-chain registry can mirror the receipt for anyone to inspect.",
  },
  {
    title: "Review later",
    body: "A database-enforced append-only (WORM) hash-chained audit ledger exports signed, SAR-redacted FATF supervision packs and encrypted evidence bundles that an independent reviewer can verify offline in pure Node/TypeScript long after the proof expires.",
  },
];

const CAPABILITIES = [
  {
    tag: "Runtime",
    title: "Dynamic multi-tenant state",
    body: "Encrypted PostgreSQL trust profiles and per-transfer sessions compose with operator-pinned circuit artifacts, so tenants onboard and rotate policies without restarting the gateway.",
  },
  {
    tag: "Interop",
    title: "Bilateral Travel Rule rails",
    body: "Signed peer-to-peer HTTP TRP-v3 with Ed25519 peer authentication and HPKE v2 decryption, gRPC TRISA v3 pilot-transfer-v3 envelopes with ConfirmAddress, and Ed25519 TAIP-10 presentations.",
  },
  {
    tag: "Assurance",
    title: "WORM audit, KMS & root quorum",
    body: "Trigger-enforced append-only audit logs, BSA § 5318(g)(2) SAR-redacted supervisor exports, pluggable KMS/HSM envelope encryption, N-of-M root quorum disagreement halts, and signed custody webhooks.",
  },
  {
    tag: "SDK & CLI",
    title: "Pure-TypeScript offline verification",
    body: "Verify pilot-transfer-v3 Groth16 proofs, signed TRP-v3 messages, and FATF supervisor evidence packs directly in Node.js (@clearproof/proof, clearproof verify-pack), or run a zero-setup two-VASP sandbox (clearproof sandbox).",
  },
];

const LIMITS = [
  {
    title: "Not legal compliance",
    body: "Which information is required, which counterparties are trusted and how long records are kept depend on the deployment and its jurisdiction.",
  },
  {
    title: "Not the truth of the inputs",
    body: "A proof shows the checks ran against credentials and lists someone approved. Deciding to trust those sources is a separate step.",
  },
  {
    title: "Not settlement",
    body: "Acceptance, the counterparty’s response and on-chain settlement are recorded as separate facts.",
  },
  {
    title: "Not anonymity",
    body: "Public signals and on-chain activity can still reveal patterns. The goal is to share personal data only where it is needed.",
  },
];


const SETUP = `git clone ${REPO}.git
cd clearproof
npm exec --yes --package=npm@11.9.0 -- npm ci
uv sync --frozen --extra dev --python 3.12
npm run build
node packages/cli/dist/index.js sandbox --out ./sandbox-out`;

export default async function Home() {
  const catalogue = await loadProjectCatalogue();
  const status = catalogue ? [
    { term: "Stage", detail: catalogue.stage },
    { term: "Assurance", detail: catalogue.assurance },
    { term: "Capacity", detail: catalogue.capacity },
    { term: "Packages", detail: `Verified npm release: ${catalogue.npmVersion}. Current proof profile: ${catalogue.proofProfile}. The CLI installs with npm install @clearproof/cli; circuits publishes source only. Matching development artifacts are required for proving.` },
  ] : [{ term: "Current status", detail: "The release catalogue is temporarily unavailable. Open the project status documentation for the latest verified release and development limits." }];
  return (
    <main className="flex-1">
      <JsonLd data={buildHomepageGraphJsonLd()} />
      <nav aria-label="Main navigation" className="sticky top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4">
          <Link href="/" className="flex items-center gap-2 text-lg font-bold">
            <Image src="/logo.png" alt="" width={28} height={28} />
            <span>clear<span className="text-gradient">proof</span></span>
          </Link>
          <div className="flex flex-wrap gap-5 text-sm text-muted-foreground">
            <Link href="#how-it-works" className="hover:text-foreground">How it works</Link>
            <Link href="#capabilities" className="hover:text-foreground">Capabilities</Link>
            <Link href={`${DOCS}/playground`} className="hover:text-foreground">Playground</Link>
            <Link href={`${DOCS}/explainers`} className="hover:text-foreground">Explainers</Link>
            <Link href={`${DOCS}/docs/evaluate`} className="hover:text-foreground">Evaluate</Link>
            <Link href={DOCS} className="hover:text-foreground">Docs</Link>
            <Link href={REPO} className="hover:text-foreground">GitHub</Link>
          </div>
        </div>
      </nav>

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-500/20 via-background to-background" />
        <div className="hero-grid absolute inset-0" />
        <div className="absolute left-1/2 top-[-12rem] h-[28rem] w-[56rem] -translate-x-1/2 rounded-full bg-cyan-400/10 blur-3xl" />
        <div className="relative mx-auto max-w-6xl px-6 pb-20 pt-20 text-center sm:pt-24">
          <Badge variant="secondary" className="mb-6 border border-white/10 bg-white/5 text-xs">
            Open source · Pilot-stage · Zero-knowledge
          </Badge>
          <h1 className="mx-auto max-w-4xl text-4xl font-bold tracking-tight sm:text-6xl">
            Prove the checks passed.{" "}
            <br className="hidden sm:block" />
            <span className="text-gradient">Keep the data sealed.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground sm:text-xl">
            clearproof is open-source infrastructure for crypto transfer evidence. A zero-knowledge proof shows a
            transfer passed specific checks, and the personal details the rules require go, encrypted, only to the
            institution entitled to read them.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              href={REPO}
              className="inline-flex h-11 items-center rounded-lg bg-gradient-to-r from-indigo-500 to-cyan-400 px-6 text-sm font-semibold text-white shadow-[0_0_28px_-6px_#6366f1] hover:brightness-110"
            >
              Explore the source
            </Link>
            <Link href={`${DOCS}/explainers`} className="inline-flex h-11 items-center rounded-lg border border-white/15 bg-white/5 px-6 text-sm font-medium hover:bg-white/10">
              Read the explainers
            </Link>
          </div>

          <div className="mt-16 text-left">
            <TransferSpecimen />
          </div>
        </div>
      </section>

      <Separator />

      <section id="how-it-works" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-20">
        <h2 className="text-3xl font-bold tracking-tight">The life of a transfer</h2>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          Six steps, from enrolling a customer to letting an auditor re-check the decision long afterwards. Each step
          leaves evidence the next one can verify.
        </p>
        <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {LIFECYCLE.map((step, index) => (
            <li key={step.title}>
              <Card className="h-full border-white/10 bg-card/60 transition-colors hover:border-indigo-400/40">
                <CardContent className="pt-6">
                  <p className="text-gradient font-mono text-sm font-semibold">{String(index + 1).padStart(2, "0")}</p>
                  <h3 className="mt-2 text-lg font-semibold">{step.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{step.body}</p>
                </CardContent>
              </Card>
            </li>
          ))}
        </ol>
      </section>

      <Separator />

      <section id="capabilities" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-20">
        <div className="flex flex-wrap items-center gap-3">
          <h2 className="text-3xl font-bold tracking-tight">Platform capabilities</h2>
          <Badge variant="outline" className="border-white/15">Development pilot · main</Badge>
        </div>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          Built for multi-tenant bilateral VASP testing, offline supervision review and zero-Python verification.
          Circuits and contracts remain unaudited with development-only proving keys.
        </p>
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {CAPABILITIES.map((cap) => (
            <Card key={cap.title} className="h-full border-white/10 bg-card/60 transition-colors hover:border-cyan-400/40">
              <CardContent className="pt-6">
                <p className="text-gradient font-mono text-xs font-semibold uppercase tracking-wider">{cap.tag}</p>
                <h3 className="mt-2 text-lg font-semibold">{cap.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{cap.body}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <Separator />

      <section className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="text-3xl font-bold tracking-tight">What a valid proof does not tell you</h2>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          A proof is precise about a narrow statement. Knowing its edges is how you use it well.
        </p>
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {LIMITS.map((limit) => (
            <Card key={limit.title} className="border-white/10 bg-card/60">
              <CardContent className="pt-6">
                <h3 className="font-semibold">{limit.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{limit.body}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <Separator />

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-cyan-500/10 via-background to-background" />
        <div className="relative mx-auto grid max-w-6xl gap-10 px-6 py-20 lg:grid-cols-[1fr_1.2fr] lg:items-center">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Run the pilot yourself</h2>
            <p className="mt-3 max-w-xl text-muted-foreground">
              Build from source, then follow the local acceptance guide. It generates development keys, starts a
              throwaway database and test chain, and takes a synthetic transfer through every step above with real
              proofs.
            </p>
            <Link
              href={`${DOCS}/docs/quickstart#legacy-demo-quick-verification-example`}
              className="mt-6 block text-sm font-medium text-cyan-300 underline underline-offset-4 hover:text-cyan-200"
            >
              Start with the smaller verification example
            </Link>
            <Link
              href={`${REPO}/blob/main/docs/operations/local-pilot-acceptance.md`}
              className="mt-6 inline-block text-sm font-medium text-cyan-300 underline underline-offset-4 hover:text-cyan-200"
            >
              Open the local acceptance guide
            </Link>
            <p className="mt-4 max-w-xl text-sm text-muted-foreground">
              Record what worked, what failed and what evidence helped your review.
              {" "}Begin with the{" "}
              <Link href={`${REPO}/blob/main/docs/evaluation/five-minute-walkthrough.md`} className="text-cyan-300 underline underline-offset-4 hover:text-cyan-200">
                five-minute synthetic walkthrough
              </Link>
              , predeclare cases with the{" "}
              <Link href={`${REPO}/blob/main/docs/evaluation/expected-outcomes.md`} className="text-cyan-300 underline underline-offset-4 hover:text-cyan-200">
                expected-outcome test pack
              </Link>
              , then{" "}
              <Link href={`${DOCS}/docs/evaluate`} className="text-cyan-300 underline underline-offset-4 hover:text-cyan-200">
                Plan an evaluation and share feedback
              </Link>.
            </p>
          </div>
          <div className="min-w-0 rounded-xl border border-white/10 bg-black/40 shadow-[0_0_60px_-24px_#22d3ee]">
            <div className="flex gap-1.5 border-b border-white/10 px-4 py-3" aria-hidden="true">
              <span className="size-2.5 rounded-full bg-white/15" />
              <span className="size-2.5 rounded-full bg-white/15" />
              <span className="size-2.5 rounded-full bg-white/15" />
            </div>
            <pre className="overflow-x-auto p-5 font-mono text-sm leading-relaxed text-cyan-50/90">
              <code>{SETUP}</code>
            </pre>
            <p className="border-t border-white/10 px-5 py-3 text-xs text-muted-foreground">
              The CLI sandbox and offline pack verifier need only Node.js. Full local proving adds Python 3.12 with uv,
              Circom 2.2.2 and PostgreSQL 18. Use synthetic data only.
            </p>
          </div>
        </div>
      </section>

      <Separator />

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Learn how it works</h2>
            <p className="mt-3 max-w-2xl text-muted-foreground">
              Short, source-checked explainers. Each links to the code and specs it describes.
            </p>
          </div>
          <Link href={`${DOCS}/feed.xml`} className="text-sm font-medium text-cyan-300 underline underline-offset-4 hover:text-cyan-200">
            Follow updates by RSS
          </Link>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {(catalogue?.explainers ?? []).map((item) => (
            <Link key={item.slug} href={`${DOCS}/explainers/${item.slug}`} className="group">
              <Card className="h-full border-white/10 bg-card/60 transition-colors group-hover:border-cyan-400/40">
                <CardContent className="pt-6">
                  <p className="font-medium group-hover:text-cyan-200">{item.title}</p>
                  <p className="mt-3 text-sm text-muted-foreground">Read the explainer</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
        {!catalogue?.explainers.length && (
          <p className="mt-6 text-muted-foreground">
            <Link href={`${DOCS}/explainers`} className="underline underline-offset-4">Browse currently published explainers</Link>.
          </p>
        )}
      </section>

      <Separator />

      <section id="status" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-20">
        <div className="flex flex-wrap items-center gap-3">
          <h2 className="text-3xl font-bold tracking-tight">Where the project stands</h2>
          {catalogue && <Badge variant="outline" className="border-white/15">Verified {catalogue.checkedAt}</Badge>}
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {status.map((item) => (
            <Card key={item.term} className="border-white/10 bg-card/60">
              <CardContent className="pt-6">
                <h3 className="font-semibold">{item.term}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{item.detail}</p>
              </CardContent>
            </Card>
          ))}
        </div>
        <Link href={`${DOCS}/docs/status`} className="mt-6 inline-block text-sm text-cyan-300 underline underline-offset-4">Read the full project status</Link>
      </section>

      <footer className="border-t py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-6 sm:flex-row sm:justify-between">
          <p className="text-sm text-muted-foreground">clearproof · Open source under Apache-2.0</p>
          <div className="flex flex-wrap gap-6 text-sm text-muted-foreground">
            <Link href={REPO} className="hover:text-foreground">GitHub</Link>
            <Link href={`${DOCS}/playground`} className="hover:text-foreground">Playground</Link>
            <Link href={`${DOCS}/updates`} className="hover:text-foreground">Updates</Link>
            <Link href={`${DOCS}/docs/evaluate`} className="hover:text-foreground">Evaluate</Link>
            <Link href={DOCS} className="hover:text-foreground">Docs</Link>
            <Link href={`${DOCS}/docs/contracts`} className="hover:text-foreground">Testnet contracts</Link>
            <Link href={`${REPO}/issues/new/choose`} className="hover:text-foreground">Report an issue</Link>
            <Link href="/privacy" className="hover:text-foreground">Privacy</Link>
            <Link href="/terms" className="hover:text-foreground">Terms</Link>
            <Link href={`${DOCS}/feed.xml`} className="hover:text-foreground">RSS</Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
