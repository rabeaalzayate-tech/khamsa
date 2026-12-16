export function solve(input) {
  const user = String(input.user || '').trim();
  if (!/^[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,37}[a-zA-Z0-9])?$/.test(user) || user.includes('--'))
    throw new Error('اسم الحساب غير صالح');
  return { login: user, url: 'https://github.com/' + encodeURIComponent(user) };
}
