import { readdir, readFile, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, URL } from 'node:url';
import process from 'node:process';
import console from 'node:console';
import nextEnv from '@next/env';

const scriptDirectory = path.dirname(fileURLToPath(import.meta.url));
const frontendRoot = path.resolve(scriptDirectory, '..');
const outputDirectory = path.join(frontendRoot, 'out');
nextEnv.loadEnvConfig(frontendRoot);
const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.khamsaprogramming.com').replace(/\/$/, '');

async function listHtmlFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = await Promise.all(
    entries.map(entry => {
      const entryPath = path.join(directory, entry.name);
      return entry.isDirectory() ? listHtmlFiles(entryPath) : entry.isFile() && entry.name.endsWith('.html') ? [entryPath] : [];
    }),
  );
  return files.flat();
}

function getCanonical(html) {
  const tags = html.match(/<link\b[^>]*>/gi) || [];
  const tag = tags.find(value => /\brel=["']canonical["']/i.test(value));
  const href = tag?.match(/\bhref=["']([^"']+)["']/i)?.[1];
  return href?.replace(/&amp;/g, '&');
}

const entries = [];
for (const htmlPath of await listHtmlFiles(outputDirectory)) {
  const html = await readFile(htmlPath, 'utf8');
  const robots = html.match(/<meta\b[^>]*\bname=["']robots["'][^>]*>/i)?.[0] || '';
  if (/\bnoindex\b/i.test(robots)) continue;

  const canonical = getCanonical(html);
  if (!canonical) continue;

  let canonicalUrl;
  try {
    canonicalUrl = new URL(canonical);
  } catch {
    continue;
  }

  if (canonicalUrl.origin !== new URL(siteUrl).origin) continue;

  const lastModified = await stat(htmlPath).then(info => info.mtime.toISOString());
  entries.push({ url: canonicalUrl.href, lastModified });
}

const uniqueEntries = [...new Map(entries.map(entry => [entry.url, entry])).values()].sort((a, b) =>
  a.url.localeCompare(b.url),
);
const xmlEntries = uniqueEntries
  .map(({ url, lastModified }) => {
    const escapedUrl = url.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    return `  <url>\n    <loc>${escapedUrl}</loc>\n    <lastmod>${lastModified}</lastmod>\n  </url>`;
  })
  .join('\n');

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${xmlEntries}\n</urlset>\n`;
await writeFile(path.join(outputDirectory, 'sitemap.xml'), sitemap, 'utf8');
console.log(`Generated static sitemap with ${uniqueEntries.length} indexable HTML pages.`);
