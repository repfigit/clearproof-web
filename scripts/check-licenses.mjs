import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const ALLOWED_LICENSES = new Set([
  "MIT",
  "ISC",
  "Apache-2.0",
  "BSD-2-Clause",
  "BSD-3-Clause",
  "0BSD",
  "CC0-1.0",
  "CC-BY-4.0",
  "BlueOak-1.0.0",
  "Python-2.0",
  "MPL-2.0",
  "MIT OR Apache-2.0",
  "(MIT OR Apache-2.0)",
  "(MIT OR CC0-1.0)",
  "BSD-3-Clause OR MIT",
]);

// Optional dynamically-linked Next.js image-optimization binaries attributed in NOTICE.
const ALLOWED_LGPL_OPTIONAL_PREFIXES = ["node_modules/@img/sharp-"];
const ALLOWED_LGPL_EXPRESSIONS = new Set([
  "LGPL-3.0-or-later",
  "Apache-2.0 AND LGPL-3.0-or-later",
  "Apache-2.0 AND LGPL-3.0-or-later AND MIT",
]);

const lockPath = resolve(process.cwd(), "package-lock.json");
const lock = JSON.parse(readFileSync(lockPath, "utf8"));
const packages = lock.packages ?? {};

const violations = [];
let checked = 0;

for (const [pkgPath, meta] of Object.entries(packages)) {
  if (!pkgPath || meta.dev === true || meta.devOptional === true) continue;
  checked += 1;
  const license = typeof meta.license === "string" ? meta.license.trim() : "";
  const isAllowedOptionalLgpl =
    meta.optional === true &&
    ALLOWED_LGPL_OPTIONAL_PREFIXES.some((prefix) => pkgPath.startsWith(prefix)) &&
    ALLOWED_LGPL_EXPRESSIONS.has(license);
  if (!license || (!ALLOWED_LICENSES.has(license) && !isAllowedOptionalLgpl)) {
    violations.push(`${pkgPath}: ${license || "<missing>"}`);
  }
}

if (violations.length > 0) {
  console.error("Production dependency license check failed:");
  for (const v of violations) console.error(`  - ${v}`);
  process.exit(1);
}

console.log(`Verified ${checked} production dependencies against the approved permissive license list.`);
