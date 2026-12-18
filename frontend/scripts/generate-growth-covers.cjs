const sharp = require('sharp');
const path = require('node:path');
const { writeFile } = require('node:fs/promises');

const root = path.resolve(__dirname, '..');
const covers = [
  {
    slug: 'mcp-server-nodejs-typescript-arabic',
    title: 'MCP Server',
    subtitle: 'Node.js + TypeScript',
    arabic: 'بناء سيرفر MCP عملي',
    steps: ['Host', 'MCP Server', 'Tools'],
  },
  {
    slug: 'build-rag-pdf-chatbot-python-ollama',
    title: 'RAG Chatbot',
    subtitle: 'Python + Ollama',
    arabic: 'شات بوت يقرأ ملفات PDF',
    steps: ['PDF', 'Retrieve', 'Answer'],
  },
  {
    slug: 'javascript-loops-functions-exercises-solutions',
    title: 'JavaScript',
    subtitle: 'Loops & Functions',
    arabic: 'تمارين الحلقات والدوال',
    steps: ['Input', 'Loop', 'Result'],
  },
];

function artwork(cover) {
  const subtitle = cover.subtitle.replace(/&/g, '&amp;');
  const steps = cover.steps.map((step, index) => {
    const y = 165 + index * 112;
    return `<g transform="translate(696 ${y})">
      <rect width="424" height="80" rx="18" fill="#172438" stroke="#eab308" stroke-opacity=".62"/>
      <circle cx="39" cy="40" r="19" fill="#eab308" fill-opacity=".16"/>
      <text x="39" y="46" text-anchor="middle" fill="#facc15" font-size="16" font-weight="700">0${index + 1}</text>
      <text x="75" y="49" fill="#f8fafc" font-size="25" font-weight="700">${step}</text>
    </g>`;
  }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
    <defs>
      <linearGradient id="bg" x2="1" y2="1"><stop stop-color="#0b111d"/><stop offset="1" stop-color="#18283f"/></linearGradient>
      <radialGradient id="light"><stop stop-color="#eab308" stop-opacity=".18"/><stop offset="1" stop-color="#eab308" stop-opacity="0"/></radialGradient>
      <pattern id="grid" width="36" height="36" patternUnits="userSpaceOnUse"><path d="M36 0H0V36" fill="none" stroke="#fff" stroke-opacity=".045"/></pattern>
    </defs>
    <rect width="1200" height="630" fill="url(#bg)"/>
    <rect width="1200" height="630" fill="url(#grid)"/>
    <circle cx="1010" cy="310" r="370" fill="url(#light)"/>
    <g font-family="Arial, sans-serif">
      <text x="194" y="83" font-size="19" font-weight="700" letter-spacing="1.6" fill="#facc15">KHAMSA PROGRAMMING</text>
      <text x="194" y="111" font-size="16" letter-spacing="1.2" fill="#a8b7cb">PRACTICAL GUIDES</text>
      <text x="64" y="258" font-size="65" font-weight="800" fill="#f8fafc">${cover.title}</text>
      <text x="64" y="313" font-size="31" font-weight="700" fill="#facc15">${subtitle}</text>
      <text x="610" y="376" direction="rtl" text-anchor="start" font-size="30" font-weight="700" fill="#e2e8f0">${cover.arabic}</text>
      <path d="M64 411H610" stroke="#facc15" stroke-width="3" stroke-linecap="round"/>
      <path d="M908 245v32m-6-8 6 8 6-8m-6 80v32m-6-8 6 8 6-8" fill="none" stroke="#facc15" stroke-width="2"/>
      ${steps}
      <path d="M64 539H1136" stroke="#64748b" stroke-opacity=".5"/>
      <text x="64" y="581" font-size="16" letter-spacing="1.5" fill="#a8b7cb">KHAMSA PROGRAMMING</text>
      <text x="1136" y="581" direction="rtl" text-anchor="start" font-size="22" font-weight="700" fill="#facc15">خمسة برمجة بالبلدي</text>
    </g>
  </svg>`;
}

async function main() {
  const logo = await sharp(path.join(root, 'public/logo-official.png'))
    .resize(112, 112, { fit: 'contain' }).png().toBuffer();
  for (const cover of covers) {
    const svg = artwork(cover);
    const destination = path.join(root, 'public/images/articles', cover.slug);
    await sharp(Buffer.from(svg))
      .composite([{ input: logo, left: 64, top: 38 }])
      .webp({ quality: 90 })
      .toFile(destination + '.webp');
    const embeddedLogo = `<image x="64" y="38" width="112" height="112" href="data:image/png;base64,${logo.toString('base64')}"/>`;
    await writeFile(destination + '.svg', svg.replace('</svg>', embeddedLogo + '</svg>'), 'utf8');
  }
}

module.exports = { artwork };
if (require.main === module) {
  main().catch(error => { console.error(error); process.exitCode = 1; });
}
