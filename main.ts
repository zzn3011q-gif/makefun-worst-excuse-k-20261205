// The Worst Excuse for Replying k to a Three-Paragraph Message — a make.fun entry.
// The funniest one-line excuse for answering a heartfelt three-paragraph
// message with just 'k' — no more than 280 characters.
//
// This program copies entry.txt byte for byte into the output directory
// the harness provides. It uses only the Node standard library, makes no
// network calls, and always writes the same bytes.
//
// Try it locally with:
//   mkdir -p out
//   MAKEFUN_OUTPUT_DIR=out node main.ts

import * as fs from 'node:fs';
import * as path from 'node:path';
import { fileURLToPath as fileToPath } from 'node:url';

const scriptDir = path.dirname(fileToPath(import.meta.url));
const destination = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const source = path.join(scriptDir, 'entry.txt');

fs.mkdirSync(destination, { recursive: true });
fs.writeFileSync(path.join(destination, 'entry.txt'), fs.readFileSync(source));

// Deterministic: the same entry.txt in, the same bytes out, every run.
