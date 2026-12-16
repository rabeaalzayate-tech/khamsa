export function solve(input) {
  const note = String(input.note || '').trim();
  if (!note || note.length > 200) throw new Error('الملاحظة يجب أن تكون بين 1 و200 حرف');
  return { note, length: note.length };
}
