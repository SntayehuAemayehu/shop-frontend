import { useEffect, useState } from 'react';
import { api, errMsg, fmt, getAll } from '../api';
import { useT } from '../i18n';
import type { Sale } from '../types';

const today = () => new Date().toLocaleDateString('en-CA');

export default function Sales() {
  const { t } = useT();
  const [day, setDay] = useState(today());
  const [sales, setSales] = useState<Sale[]>([]);
  const [err, setErr] = useState('');
  const load = () => getAll<Sale>('/sales/', { date: day }).then(setSales);
  useEffect(() => { load(); }, [day]);
  const pay = async (s: Sale) => {
    const amount = window.prompt(`${t('Payment received')} (${t('Balance')} ${fmt(s.balance)}):`);
    if (!amount) return;
    try { await api.post(`/sales/${s.id}/pay/`, { amount }); load(); } catch (x) { setErr(errMsg(x)); }
  };
  const total = sales.reduce((s, x) => s + Number(x.total), 0);
  return (
    <div className="card">
      <label>{t('Date')}<input type="date" value={day} onChange={(e) => setDay(e.target.value)} /></label>
      <h2>{fmt(total)} {t('birr')} <small>({sales.length} {t('Sales').toLowerCase()})</small></h2>
      {err && <p className="err">{err}</p>}
      <div className="scroll"><table><thead><tr><th>#</th><th>{t('Time')}</th><th>{t('Customer')}</th><th>{t('Items')}</th><th>{t('Total')}</th><th>{t('Balance')}</th></tr></thead><tbody>
        {sales.map((s) => (
          <tr key={s.id}><td>{s.id}</td><td>{new Date(s.created).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</td>
            <td>{s.customer_name === 'Walk-in' ? t('Walk-in') : s.customer_name}</td>
            <td>{s.items.map((i) => `${i.product_name}×${i.quantity}`).join(', ')}</td><td>{fmt(s.total)}</td>
            <td className={Number(s.balance) > 0 ? 'warn' : ''}>{fmt(s.balance)} {Number(s.balance) > 0 && <button className="link" onClick={() => pay(s)}>{t('Receive')}</button>}</td></tr>))}
        {sales.length === 0 && <tr><td colSpan={6}>{t('No sales on this day.')}</td></tr>}
      </tbody></table></div>
    </div>
  );
}
