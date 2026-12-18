const sharp = require('sharp');
const path = require('node:path');
const { artwork } = require('./generate-growth-covers.cjs');
const root = path.resolve(__dirname, '..');
const covers = [
  ['ai-agents-python-beginners-arabic', 'AI Agents', 'Python + Agents SDK', 'ابنِ أول وكيل ذكي', ['Goal', 'Tools', 'Answer']],
  ['ai-agents-vs-workflows-arabic', 'Agents vs Flows', 'Support Workflows', 'الوكيل ومسار العمل', ['Request', 'Route', 'Reply']],
  ['build-ai-agent-openai-sdk-python-arabic', 'OpenAI Agents', 'Python Tools', 'بناء وكيل بأدوات عملية', ['Agent', 'Tool', 'Result']],
  ['structured-outputs-openai-python-arabic', 'Structured Outputs', 'Python + JSON', 'تحويل النص إلى بيانات', ['Text', 'Schema', 'JSON']],
  ['protect-ai-apps-prompt-injection-arabic', 'Prompt Injection', 'AI Security', 'حماية تطبيقات الذكاء الاصطناعي', ['Input', 'Policy', 'Access']],
  ['ai-application-evals-arabic', 'AI Evals', 'Python Testing', 'قياس جودة تطبيقات الذكاء الاصطناعي', ['Cases', 'Score', 'Review']],
];
async function main() {
  const logo = await sharp(path.join(root, 'public/logo-official.png')).resize(112,112,{fit:'contain'}).png().toBuffer();
  for (const [slug,title,subtitle,arabic,steps] of covers) {
    const svg = artwork({title, subtitle, arabic, steps});
    await sharp(Buffer.from(svg)).composite([{input:logo,left:64,top:38}]).webp({quality:90})
      .toFile(path.join(root,'public/images/articles',slug+'.webp'));
  }
}
main().catch(error => { console.error(error); process.exitCode=1; });
