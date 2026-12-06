import { useEffect, useState } from 'react';
import { api, errMsg, fmt, getAll, SHOP } from '../api';
import Scanner, { canScan } from '../components/Scanner';
import { useT } from '../i18n';
import type { Customer, Product, Sale } from '../types';

export default function NewSale() {
  const { t } = useT();
  const [products, setProducts] = useState<Product[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [q, setQ] = useState('');
  const [cart, setCart] = useState<Record<number, number>>({});
  const [customer, setCustomer] = useState('');
  const [paid, setPaid] = useState('');
  const [err, setErr] = useState('');
  const [scanning, setScanning] = useState(false);
  const [receipt, setReceipt] = useState<Sale | null>(null);
  const load = () => getAll<Product>('/products/', { is_active: true }).then(setProducts);
  useEffect(() => { load(); getAll<Customer>('/customers/').then(setCustomers); }, []);

  const lines = Object.entries(cart).map(([id, qty]) => ({ p: products.find((x) => x.id === +id)!, qty })).filter((l) => l.p);
  const total = lines.reduce((s, l) => s + Number(l.p.price) * l.qty, 0);
  const add = (p: Product) => setCart((c) => ({ ...c, [p.id]: Math.min((c[p.id] ?? 0) + 1, p.stock) }));
  const setQty = (id: number, n: number) => setCart((c) => { const x = { ...c }; if (n <= 0) delete x[id]; else x[id] = n; return x; });
  const byCode = (code: string) => {
    const p = products.find((x) => x.sku && x.sku === code.trim() && x.stock > 0);
    if (p) { add(p); setErr(''); return true; }
    setErr(t('No product with this code.')); return false;
  };
  const shown = products.filter((p) => (p.name + ' ' + p.sku).toLowerCase().includes(q.toLowerCase()));

  const submit = async () => {
    setErr('');
    try {
      const body: Record<string, unknown> = { customer: customer || null, items: lines.map((l) => ({ product: l.p.id, quantity: l.qty })) };
      if (paid !== '') body.paid = paid;
      const r = await api.post<Sale>('/sales/', body);
      setReceipt(r.data); setCart({}); setPaid(''); load();
    } catch (x) { setErr(errMsg(x)); }
  };

  if (receipt) return (
    <div className="card receipt">
      <h3>{SHOP}</h3><small>{t('Receipt')} #{receipt.id} · {new Date(receipt.created).toLocaleString()}</small>
      <table><tbody>{receipt.items.map((i) => <tr key={i.id}><td>{i.product_name} × {i.quantity}</td><td>{fmt(Number(i.price) * i.quantity)}</td></tr>)}</tbody></table>
      <p><b>{t('Total')}: {fmt(receipt.total)} {t('birr')}</b><br />{t('Paid')}: {fmt(receipt.paid)} · {t('Balance')}: {fmt(receipt.balance)}</p>
      <p className="no-print"><button onClick={() => window.print()}>{t('Print')}</button>{' '}<button className="ghost" onClick={() => setReceipt(null)}>{t('New Sale')}</button></p>
    </div>
  );
  return (
    <div className="split">
      <div>
        {scanning && <Scanner onClose={() => setScanning(false)} onCode={(c) => { setScanning(false); byCode(c); }} />}
        <div className="card">
          <input placeholder={t('Search product or scan barcode…')} value={q} autoFocus
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter' && q && (byCode(q) || shown.length === 1)) { if (shown.length === 1) add(shown[0]); setQ(''); } }} />
          {canScan() && <p><button className="ghost" onClick={() => setScanning(true)}>📷 {t('Scan with camera')}</button></p>}
          <div className="scroll tall">{shown.map((p) => (
            <button key={p.id} className="prod" disabled={p.stock === 0} onClick={() => add(p)}>
              {p.name}<small>{fmt(p.price)} {t('birr')} · {p.stock} {t('left')}</small></button>))}</div>
        </div>
      </div>
      <div className="card">
        <h3>{t('Cart')}</h3>
        {lines.length === 0 && <p>{t('Tap a product to add it.')}</p>}
        {lines.map((l) => (
          <div key={l.p.id} className="line"><span>{l.p.name}</span>
            <input type="number" min={0} max={l.p.stock} value={l.qty} onChange={(e) => setQty(l.p.id, Math.min(+e.target.value, l.p.stock))} />
            <b>{fmt(Number(l.p.price) * l.qty)}</b></div>))}
        <h2>{fmt(total)} {t('birr')}</h2>
        <label>{t('Customer (needed for credit)')}
          <select value={customer} onChange={(e) => setCustomer(e.target.value)}>
            <option value="">{t('Walk-in')}</option>{customers.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select></label>
        <label>{t('Amount paid (empty = paid in full)')}<input type="number" min={0} value={paid} onChange={(e) => setPaid(e.target.value)} /></label>
        {err && <p className="err">{err}</p>}
        <button disabled={lines.length === 0} onClick={submit}>{t('Complete sale')}</button>
      </div>
    </div>
  );
}
