
import { useEffect, useState, type FormEvent } from 'react';
import { api, errMsg, fmt, getAll } from '../api';
import { useAuth } from '../auth';
import { useT } from '../i18n';
import type { Product } from '../types';

const empty = { name: '', sku: '', category: '', price: '', cost: '0', stock: '0', low_stock_alert: '5', is_active: true };

export default function Products() {
  const { isOwner } = useAuth();
  const { t } = useT();
  const [items, setItems] = useState<Product[]>([]);
  const [q, setQ] = useState('');
  const [form, setForm] = useState(empty);
  const [editId, setEditId] = useState<number | null>(null);
  const [err, setErr] = useState('');
  const load = () => getAll<Product>('/products/', { search: q }).then(setItems);
  useEffect(() => { load(); }, [q]);

  const save = async (e: FormEvent) => {
    e.preventDefault(); setErr('');
    try {
      if (editId) await api.put(`/products/${editId}/`, form); else await api.post('/products/', form);
      setForm(empty); setEditId(null); load();
    } catch (x) { setErr(errMsg(x)); }
  };
  const edit = (p: Product) => {
    setEditId(p.id); window.scrollTo(0, 0);
    setForm({ name: p.name, sku: p.sku, category: p.category, price: p.price, cost: p.cost ?? '0', stock: String(p.stock), low_stock_alert: String(p.low_stock_alert), is_active: p.is_active });
  };
  const restock = async (p: Product) => {
    const n = window.prompt(`${p.name}: ${t('How many units to add?')}`);
    if (!n) return;
    try { await api.post(`/products/${p.id}/restock/`, { quantity: n }); load(); } catch (x) { setErr(errMsg(x)); }
  };
  const f = (k: keyof typeof empty, label: string, type = 'text') => (
    <label>{t(label)}<input type={type} value={String(form[k])} required={k === 'name' || k === 'price'}
      onChange={(e) => setForm({ ...form, [k]: e.target.value })} /></label>
  );
  return (
    <>
      {isOwner && (
        <form className="card" onSubmit={save}>
          <h3>{t(editId ? 'Edit product' : 'Add product')}</h3>
          <div className="grid">{f('name', 'Name')}{f('sku', 'Code / Barcode')}{f('category', 'Category')}
            {f('price', 'Selling price', 'number')}{f('cost', 'Buying cost', 'number')}
            {f('stock', 'Stock', 'number')}{f('low_stock_alert', 'Low-stock alert at', 'number')}</div>
          <label className="row"><input type="checkbox" checked={form.is_active} onChange={(e) => setForm({ ...form, is_active: e.target.checked })} /> {t('Active (shown in New Sale)')}</label>
          {err && <p className="err">{err}</p>}
          <button>{t(editId ? 'Update' : 'Add')}</button>{' '}
          {editId && <button type="button" className="ghost" onClick={() => { setEditId(null); setForm(empty); }}>{t('Cancel')}</button>}
        </form>
      )}
      <div className="card">
        <input placeholder={t('Search products…')} value={q} onChange={(e) => setQ(e.target.value)} />
        <div className="scroll"><table><thead><tr><th>{t('Name')}</th><th>{t('Category')}</th><th>{t('Price')}</th><th>{t('Stock')}</th><th></th></tr></thead><tbody>
          {items.map((p) => (
            <tr key={p.id} className={p.is_active ? '' : 'off'}>
              <td>{p.name}<small> {p.sku}</small></td><td>{p.category}</td><td>{fmt(p.price)}</td>
              <td className={p.is_low ? 'warn' : ''}>{p.stock}</td>
              <td>{isOwner && <><button className="link" onClick={() => edit(p)}>{t('Edit')}</button>{' '}<button className="link" onClick={() => restock(p)}>{t('Add stock')}</button></>}</td></tr>))}
        </tbody></table></div>
      </div>
    </>
  );
}