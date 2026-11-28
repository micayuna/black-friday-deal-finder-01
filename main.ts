// Deal Beacon — the hand-in program for black-friday-deal-finder-01.
//
// The site is the plain static folder app/ beside this file (index.html,
// style.css, data.js, app.js — no build step, no network). This program
// copies app/ and screenshots/ into the hand-in directory and writes
// dossier.json there with the kit's own buildDossier, so the scorer can read
// the entry exactly as the site runs. It only ever creates directories and
// copies files in: it never deletes anything, because the grader runs it as
// an unprivileged user on a read-only filesystem, where deleting the output
// directory would fail the run.
//
// Run it locally with MAKEFUN_OUTPUT_DIR standing in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

// The repository root (this file's folder) and the hand-in directory.
const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The scorer's own caps, from the kit's reference/gate.json: the text budget
// for the dossier, at most 4 screenshots of at most 256 KiB each, and the
// app/ limits (993 files and directories, 16 MiB) that the gate enforces.
const dossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};

function handIn() {
  // Make the output directory (and parents) if it is not there yet.
  mkdirSync(outputDir, { recursive: true });

  // The site itself, copied whole.
  cpSync(join(repoRoot, 'app'), join(outputDir, 'app'), { recursive: true });

  // The screenshots, copied whole when the folder exists.
  const screenshotsOut = join(outputDir, 'screenshots');
  mkdirSync(screenshotsOut, { recursive: true });
  const screenshotsIn = join(repoRoot, 'screenshots');
  if (existsSync(screenshotsIn)) {
    cpSync(screenshotsIn, screenshotsOut, { recursive: true });
  }

  // The dossier: byte for byte what the kit library writes from app/ and
  // screenshots/, so the scorer's rebuild matches this file exactly.
  const dossier = buildDossier(outputDir, dossierCaps);
  writeFileSync(join(outputDir, 'dossier.json'), dossier);

  console.log(`Deal Beacon handed in to ${outputDir} (app + screenshots + dossier.json)`);
}

handIn();
