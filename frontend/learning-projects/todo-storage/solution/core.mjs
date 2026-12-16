export function solve(input) {
  let tasks;
  try { tasks = JSON.parse(input.tasks || '[]'); } catch { throw new Error('JSON غير صالح'); }
  if (!Array.isArray(tasks) || tasks.some(t => typeof t !== 'string')) throw new Error('قائمة غير صالحة');
  if (input.action === 'add' && String(input.value).trim()) return [...tasks, String(input.value).trim()];
  if (input.action === 'remove' && /^\d+$/.test(String(input.value)) && Number(input.value) < tasks.length)
    return tasks.filter((_, index) => index !== Number(input.value));
  throw new Error('راجع الإجراء والقيمة');
}
