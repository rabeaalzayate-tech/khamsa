import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import process from 'node:process';
import console from 'node:console';
import nextEnv from '@next/env';

const frontendRoot = path.dirname(fileURLToPath(import.meta.url));
const outputDirectory = path.join(frontendRoot, 'out');
nextEnv.loadEnvConfig(frontendRoot);
const publisherId =
  process.env.NEXT_PUBLIC_ADSENSE_PUBLISHER_ID?.trim() || 'pub-9549884730788063';

const content =
  !publisherId || publisherId.includes('XXXXX') || !publisherId.startsWith('pub-')
    ? '# Google AdSense ads.txt - Pending Real Publisher ID configuration\n'
    : `google.com, ${publisherId}, DIRECT, f08c47fec0942fa0\n`;

await mkdir(outputDirectory, { recursive: true });
await writeFile(path.join(outputDirectory, 'ads.txt'), content, 'utf8');
console.log('Generated static out/ads.txt from the existing AdSense publisher setting.');
