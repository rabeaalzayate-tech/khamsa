
'use client';
import { useState, type FormEvent } from 'react';
import spec from '../spec.json';
import { solve } from '../core.mjs';
export default function App() {
  const [values, setValues] = useState<Record<string, string>>(
    Object.fromEntries(spec.fields.map(([name, , , value]) => [name, value])));
  const [result, setResult] = useState('');
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    try { setResult(JSON.stringify(solve(values), null, 2)); }
    catch (error) { setResult(error instanceof Error ? error.message : 'حدث خطأ'); }
  }
  return <main><h1>{spec.title}</h1><form onSubmit={submit}>
    {spec.fields.map(([name, label, type]) => <label key={name}>{label}
      <input type={type} value={values[name]} onChange={event =>
        setValues(previous => ({...previous, [name]: event.target.value}))} />
    </label>)}
    <button type="submit">تنفيذ</button>
  </form><pre role="status" aria-live="polite">{result}</pre></main>;
}
