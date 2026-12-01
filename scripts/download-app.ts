import { createWriteStream, existsSync, mkdirSync, renameSync, statSync } from 'node:fs';
import { dirname } from 'node:path';
import { Readable } from 'node:stream';
import { pipeline } from 'node:stream/promises';
import type { ReadableStream } from 'node:stream/web';

import { demoApp } from '../config/app.js';

async function downloadApp(): Promise<void> {
  if (existsSync(demoApp.path) && statSync(demoApp.path).size > 0) {
    console.log(`App already present: ${demoApp.path}`);
    return;
  }

  mkdirSync(dirname(demoApp.path), { recursive: true });
  console.log(`Downloading ${demoApp.url}`);

  const response = await fetch(demoApp.url);
  if (!response.ok || !response.body) {
    throw new Error(`Download failed with HTTP ${response.status}`);
  }

  const partialPath = `${demoApp.path}.part`;
  await pipeline(Readable.fromWeb(response.body as ReadableStream), createWriteStream(partialPath));
  renameSync(partialPath, demoApp.path);

  const sizeInMegabytes = (statSync(demoApp.path).size / 1024 / 1024).toFixed(1);
  console.log(`Saved ${demoApp.path} (${sizeInMegabytes} MB)`);
}

await downloadApp();
