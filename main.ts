// Checked Friday — a black-friday-deal-finder-01 entry (Node 22, standard library
// only). The site itself is the plain static files in app/ (HTML, CSS, ES
// modules, the deals in data.js); nothing it runs, styles or shows loads over
// the network, and each deal links out to its store. This program hands the
// site in: it copies app/ and screenshots/ beside this file into the output
// directory and writes dossier.json there, the summary the judge reads (the
// screenshots, the first load's files and bytes, and the source), built with
// the vendored make.fun library. Leave vendor/makefun-frontend.ts exactly as
// the kit shipped it: the scorer rebuilds the dossier with its own copy and
// compares the two byte for byte.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(out, { recursive: true });
cpSync(join(here, "app"), join(out, "app"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });
}

// The scorer's caps: app/ at most 993 files and directories and 16 MiB,
// screenshots at most 4 files of 256 KiB each, dossier at most 1.5 MiB of text.
writeFileSync(
  join(out, "dossier.json"),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
