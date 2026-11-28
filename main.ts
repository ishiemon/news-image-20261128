// Entry program for make.fun news-image-20261128 (Node 22).
//
// The repository stores the finished news image as base64 text in
// entry.png.b64. This program turns that text back into the exact
// PNG bytes and writes them to the output location the grader
// expects. It uses only the Node standard library, touches no
// network, and produces identical bytes on every run.
//
// Local check:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const storedText = readFileSync(new URL('./entry.png.b64', import.meta.url), 'utf8');
const imageBytes = Buffer.from(storedText.replace(/\s+/g, ''), 'base64');

// Revision after the first local run: fail loudly instead of
// writing a corrupt file if the stored text was damaged in
// transit. A real PNG starts with this fixed 8-byte signature,
// and the competition gate caps the image at 1 MiB.
const PNG_HEADER = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
const headerMatches = PNG_HEADER.every((value, index) => imageBytes[index] === value);
if (!headerMatches) {
  throw new Error('entry.png.b64 does not decode to a PNG image');
}
if (imageBytes.length > 1048576) {
  throw new Error('decoded image exceeds the 1 MiB competition limit');
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
writeFileSync(join(outputDir, 'entry.png'), imageBytes);
