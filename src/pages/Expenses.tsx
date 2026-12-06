import { useEffect, useState, type FormEvent } from 'react';
import { api, errMsg, fmt, getAll } from '../api';
import { useT } from '../i18n';
import type { Expense } from '../types';

const iso = (d: Date) => d.toLocaleDateString('en-CA');
const monthStart = () => { const d = new Date(); return iso(new Date(d.getFullYear(), d.getMonth(), 1)); };

export default function Expenses() {
  const { t } = useT();
  const [items, setItems] = useState<Expense[]>([]);
  const [from, setFrom] = useState(monthStart());
  const [to, setTo] = useState(iso(new Date()));
  const [form, setForm] = useState({ title: '', amount: '', category: '', date: iso(new Date()) });
  const [err, setErr] = useState('');
  const load = () => getAll<Expense>('/expenses/', { from, to }).then(setItems);
  useEffect(() => { load(); }, [from, to]);
  const add = async (e: FormEvent) => {
    e.preventDefault(); setErr('');
    try { await api.post('/expenses/', form); setForm({ ...form, title: '', amount: '' }); load(); } catch (x) { setErr(errMsg(x)); }
  };
  const remove = async (id: number) => {
    if (!window.confirm(t('Delete this entry?'))) return;
    try { await api.delete(`/expenses/${id}/`); load(); } catch (x) { setErr(errMsg(x)); }
  };
  const total = items.reduce((s, x) => s + Number(x.amount), 0);
  return (
    <>
      <form className="card" onSubmit={add}><h3>{t('Add expense')}</h3>
        <div className="grid">
          <label>{t('Title')}<input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required /></label>
          <label>{t('Amount')}<input type="number" min="0.01" step="0.01" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} required /></label>
          <label>{t('Category')}<input value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} /></label>
          <label>{t('Date')}<input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} required /></label>
        </div>
        {err && <p className="err">{err}</p>}<button>{t('Add')}</button></form>
      <div className="card">
        <div className="grid"><label>{t('From')}<input type="date" value={from} onChange={(e) => setFrom(e.target.value)} /></label>
          <label>{t('To')}<input type="date" value={to} onChange={(e) => setTo(e.target.value)} /></label></div>
        <h2>{fmt(total)} {t('birr')}</h2>
        <div className="scroll"><table><thead><tr><th>{t('Date')}</th><th>{t('Title')}</th><th>{t('Category')}</th><th>{t('Amount')}</th><th>{t('By')}</th><th></th></tr></thead><tbody>
          {items.map((x) => (
            <tr key={x.id}><td>{x.date}</td><td>{x.title}</td><td>{x.category}</td><td>{fmt(x.amount)}</td><td>{x.created_by_name}</td>
              <td><button className="link" onClick={() => remove(x.id)}>{t('Delete')}</button></td></tr>))}
          {items.length === 0 && <tr><td colSpan={6}>{t('No records.')}</td></tr>}
        </tbody></table></div>
      </div>
    </>
  );
}