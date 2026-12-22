import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import process from 'node:process';
import console from 'node:console';
import nextEnv from '@next/env';

const scriptDirectory = path.dirname(fileURLToPath(import.meta.url));
const frontendRoot = path.resolve(scriptDirectory, '..');
const outputDirectory = path.join(frontendRoot, 'out');
nextEnv.loadEnvConfig(frontendRoot);
const sourceFile = path.join(frontendRoot, 'public', 'ads.txt');
const destinationFile = path.join(outputDirectory, 'ads.txt');

await mkdir(outputDirectory, { recursive: true });
try {
  const content = await readFile(sourceFile, 'utf8');
  const sourcePublisher = content.match(/^google\.com,\s*(pub-[^,\s]+)/m)?.[1];
  const configuredPublisher = process.env.NEXT_PUBLIC_ADSENSE_PUBLISHER_ID?.trim();

  if (sourcePublisher && configuredPublisher && sourcePublisher !== configuredPublisher) {
    console.warn(
      'The ads.txt publisher differs from NEXT_PUBLIC_ADSENSE_PUBLISHER_ID. Preserving public/ads.txt until the publisher account is verified.',
    );
  }

  await copyFile(sourceFile, destinationFile);
  console.log('Copied the existing public/ads.txt into the static export.');
} catch (error) {
  if (error?.code !== 'ENOENT') throw error;

  const publisherId = process.env.NEXT_PUBLIC_ADSENSE_PUBLISHER_ID?.trim();
  const content = publisherId?.startsWith('pub-') && !publisherId.includes('XXXXX')
    ? `google.com, ${publisherId}, DIRECT, f08c47fec0942fa0\n`
    : '# Google AdSense ads.txt - Pending Real Publisher ID configuration\n';

  await writeFile(destinationFile, content, 'utf8');
  console.warn('public/ads.txt was missing. Generated a fallback out/ads.txt.');
}
