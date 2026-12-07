
import { useEffect, useState } from 'react';
import { api, errMsg, fmt, getAll } from '../api';
import { useAuth } from '../auth';
import Receipt from '../components/Receipt';
import { useT } from '../i18n';
import type { Sale } from '../types';

const today = () => new Date().toLocaleDateString('en-CA');

export default function Sales() {
  const { t } = useT();
  const { isOwner } = useAuth();
  const [day, setDay] = useState(today());
  const [sales, setSales] = useState<Sale[]>([]);
  const [view, setView] = useState<Sale | null>(null);
  const [err, setErr] = useState('');
  const load = () => getAll<Sale>('/sales/', { date: day }).then(setSales);
  useEffect(() => { load(); }, [day]);
  const pay = async (s: Sale) => {
    const amount = window.prompt(`${t('Payment received')} (${t('Balance')} ${fmt(s.balance)}):`);
    if (!amount) return;
    try { await api.post(`/sales/${s.id}/pay/`, { amount }); load(); } catch (x) { setErr(errMsg(x)); }
  };
  const voidSale = async (s: Sale) => {
    if (!window.confirm(t('Cancel this sale? Stock will be returned.'))) return;
    try { await api.post(`/sales/${s.id}/void/`); load(); } catch (x) { setErr(errMsg(x)); }
  };
  const valid = sales.filter((s) => !s.voided);
  const total = valid.reduce((sum, x) => sum + Number(x.total), 0);
  return (
    <>
      {view && <Receipt sale={view} onClose={() => setView(null)} closeLabel="Close" />}
      <div className="card no-print">
        <label>{t('Date')}<input type="date" value={day} onChange={(e) => setDay(e.target.value)} /></label>
        <h2>{fmt(total)} {t('birr')} <small>({valid.length} {t('Sales').toLowerCase()})</small></h2>
        {err && <p className="err">{err}</p>}
        <div className="scroll"><table><thead><tr><th>#</th><th>{t('Time')}</th><th>{t('Customer')}</th><th>{t('Items')}</th><th>{t('Total')}</th><th>{t('Balance')}</th><th></th></tr></thead><tbody>
          {sales.map((s) => (
            <tr key={s.id} className={s.voided ? 'off' : ''}><td>{s.id}</td><td>{new Date(s.created).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</td>
              <td>{s.customer_name === 'Walk-in' ? t('Walk-in') : s.customer_name}</td>
              <td>{s.items.map((i) => `${i.product_name}×${i.quantity}`).join(', ')}</td><td>{fmt(s.total)}</td>
              <td className={!s.voided && Number(s.balance) > 0 ? 'warn' : ''}>{s.voided ? t('CANCELLED') : fmt(s.balance)}{' '}
                {!s.voided && Number(s.balance) > 0 && <button className="link" onClick={() => pay(s)}>{t('Receive')}</button>}</td>
              <td><button className="link" onClick={() => { setView(s); window.scrollTo(0, 0); }}>{t('Receipt')}</button>{' '}
                {isOwner && !s.voided && <button className="link" onClick={() => voidSale(s)}>{t('Cancel sale')}</button>}</td></tr>))}
          {sales.length === 0 && <tr><td colSpan={7}>{t('No sales on this day.')}</td></tr>}
        </tbody></table></div>
      </div>
    </>
  );
}