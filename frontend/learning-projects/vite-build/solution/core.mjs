export function solve(input) {
  const mode = String(input.mode || '');
  const base = String(input.base || '');
  if (!['development','production'].includes(mode) || !/^\/(?:[a-zA-Z0-9_-]+\/)*$/.test(base))
    throw new Error('إعداد بناء غير صالح');
  return { mode, base, command: mode === 'production' ? 'npm run build' : 'npm run dev' };
}
