
import { useEffect, useState } from 'react';
import { api, fmt } from '../api';
import { useT } from '../i18n';
import type { Dash } from '../types';

export default function Dashboard() {
  const { t } = useT();
  const [d, setD] = useState<Dash | null>(null);
  useEffect(() => { api.get<Dash>('/dashboard/').then((r) => setD(r.data)); }, []);
  if (!d) return <p>{t('Loading…')}</p>;
  const max = Math.max(1, ...d.week.map((w) => Number(w.total)));
  const stat = (label: string, v: string, cls = '') => <div className="card stat"><span>{t(label)}</span><b className={cls}>{v}</b></div>;
  return (
    <>
      <div className="grid">
        {stat("Today's sales", `${fmt(d.today_total)} ${t('birr')}`)}
        {stat("Today's profit", `${fmt(d.today_profit)} ${t('birr')}`)}
        {stat("Today's expenses", `${fmt(d.today_expenses)} ${t('birr')}`)}
        {stat('Net profit today', `${fmt(d.today_profit - d.today_expenses)} ${t('birr')}`, d.today_profit - d.today_expenses < 0 ? 'warn' : '')}
        {stat('Credit owed to you', `${fmt(d.credit_owed)} ${t('birr')}`, d.credit_owed > 0 ? 'warn' : '')}
        {stat('Low stock items', String(d.low_stock_count), d.low_stock_count > 0 ? 'warn' : '')}
      </div>
      <div className="card"><h3>{t('Last 7 days')}</h3>
        <div className="bars">{d.week.map((w) => (
          <div key={w.date} className="bar"><i style={{ height: `${(Number(w.total) / max) * 100}%` }} /><small>{w.date.slice(5)}</small></div>))}</div></div>
      <div className="card"><h3>{t('Top products (30 days)')}</h3>
        {d.top_products.length === 0 && <p>{t('No sales yet.')}</p>}
        {d.top_products.map((p) => <p key={p.product__name}>{p.product__name} — <b>{p.qty}</b> {t('sold')}</p>)}</div>
    </>
  );
}