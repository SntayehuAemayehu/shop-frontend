
import { useEffect, useState, type FormEvent } from 'react';
import { api, errMsg, fmt, getAll } from '../api';
import { useT } from '../i18n';
import type { Customer } from '../types';

export default function Customers() {
  const { t } = useT();
  const [items, setItems] = useState<Customer[]>([]);
  const [q, setQ] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [editId, setEditId] = useState<number | null>(null);
  const [err, setErr] = useState('');
  const load = () => getAll<Customer>('/customers/').then(setItems);
  useEffect(() => { load(); }, []);
  const clear = () => { setEditId(null); setName(''); setPhone(''); };
  const save = async (e: FormEvent) => {
    e.preventDefault(); setErr('');
    try {
      if (editId) await api.put(`/customers/${editId}/`, { name, phone }); else await api.post('/customers/', { name, phone });
      clear(); load();
    } catch (x) { setErr(errMsg(x)); }
  };
  const shown = items.filter((c) => (c.name + ' ' + c.phone).toLowerCase().includes(q.toLowerCase()));
  return (
    <>
      <form className="card" onSubmit={save}><h3>{t(editId ? 'Edit customer' : 'Add customer')}</h3>
        <div className="grid"><label>{t('Name')}<input value={name} onChange={(e) => setName(e.target.value)} required /></label>
          <label>{t('Phone')}<input value={phone} onChange={(e) => setPhone(e.target.value)} /></label></div>
        {err && <p className="err">{err}</p>}
        <button>{t(editId ? 'Update' : 'Add')}</button>{' '}{editId && <button type="button" className="ghost" onClick={clear}>{t('Cancel')}</button>}</form>
      <div className="card"><input placeholder={t('Search customers…')} value={q} onChange={(e) => setQ(e.target.value)} />
        <div className="scroll"><table><thead><tr><th>{t('Name')}</th><th>{t('Phone')}</th><th>{t('Owes')}</th><th></th></tr></thead><tbody>
          {shown.map((c) => (
            <tr key={c.id}><td>{c.name}</td><td>{c.phone}</td><td className={Number(c.debt) > 0 ? 'warn' : ''}>{fmt(c.debt ?? 0)}</td>
              <td><button className="link" onClick={() => { setEditId(c.id); setName(c.name); setPhone(c.phone); window.scrollTo(0, 0); }}>{t('Edit')}</button></td></tr>))}
        </tbody></table></div></div>
    </>
  );
}