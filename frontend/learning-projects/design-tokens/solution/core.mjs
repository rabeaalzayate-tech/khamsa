export function solve(input) {
  const theme = String(input.theme || '');
  const spacing = Number(input.spacing);
  if (!['light','dark'].includes(theme) || !Number.isFinite(spacing) || spacing < 4 || spacing > 48)
    throw new Error('راجع الثيم والمسافة');
  return { theme, background: theme === 'dark' ? '#172033' : '#ffffff',
    foreground: theme === 'dark' ? '#ffffff' : '#172033', spacing };
}
