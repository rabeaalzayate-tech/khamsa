import Swal from 'sweetalert2';

export const khamsaSwal = Swal.mixin({
  background: '#0F172A',
  color: '#F8FAFC',
  confirmButtonColor: '#10B981',
  cancelButtonColor: '#334155',
  reverseButtons: true,
  customClass: {
    popup: 'rounded-3xl border border-slate-700/80 shadow-2xl font-sans',
    title: 'text-lg font-black text-slate-50',
    htmlContainer: 'text-sm text-slate-300 leading-relaxed',
    confirmButton: 'rounded-xl px-5 py-2.5 text-sm font-bold',
    cancelButton: 'rounded-xl px-5 py-2.5 text-sm font-bold',
    input: 'rounded-xl border border-slate-700 bg-slate-900 text-slate-100 text-sm',
  },
});

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
