import { useEffect, useState, type FormEvent } from 'react';
import { api, errMsg, fmt, getAll } from '../api';
import { useT } from '../i18n';
import type { Customer } from '../types';

export default function Customers() {
  const { t } = useT();
  const [items, setItems] = useState<Customer[]>([]);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [err, setErr] = useState('');
  const load = () => getAll<Customer>('/customers/').then(setItems);
  useEffect(() => { load(); }, []);
  const add = async (e: FormEvent) => {
    e.preventDefault(); setErr('');
    try { await api.post('/customers/', { name, phone }); setName(''); setPhone(''); load(); } catch (x) { setErr(errMsg(x)); }
  };
  return (
    <>
      <form className="card" onSubmit={add}><h3>{t('Add customer')}</h3>
        <div className="grid"><label>{t('Name')}<input value={name} onChange={(e) => setName(e.target.value)} required /></label>
          <label>{t('Phone')}<input value={phone} onChange={(e) => setPhone(e.target.value)} /></label></div>
        {err && <p className="err">{err}</p>}<button>{t('Add')}</button></form>
      <div className="card"><table><thead><tr><th>{t('Name')}</th><th>{t('Phone')}</th><th>{t('Owes')}</th></tr></thead><tbody>
        {items.map((c) => <tr key={c.id}><td>{c.name}</td><td>{c.phone}</td><td className={Number(c.debt) > 0 ? 'warn' : ''}>{fmt(c.debt ?? 0)}</td></tr>)}
      </tbody></table></div>
    </>
  );
}
