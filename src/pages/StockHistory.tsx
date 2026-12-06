import { useEffect, useState } from 'react';
import { api } from '../api';
import { useT } from '../i18n';
import type { StockMove } from '../types';

const reasons: Record<string, string> = { sale: 'Sale', restock: 'Restock', void: 'Cancelled sale', edit: 'Manual edit', initial: 'Opening stock' };

export default function StockHistory() {
  const { t } = useT();
  const [q, setQ] = useState('');
  const [rows, setRows] = useState<StockMove[]>([]);
  useEffect(() => {
    api.get('/stock-history/', { params: { search: q, page_size: 100 } }).then((r) => setRows(r.data.results));
  }, [q]);
  return (
    <div className="card"><h3>{t('Stock history')}</h3>
      <input placeholder={t('Search…')} value={q} onChange={(e) => setQ(e.target.value)} />
      <div className="scroll"><table><thead><tr><th>{t('Time')}</th><th>{t('Products')}</th><th>{t('Change')}</th><th>{t('Reason')}</th><th>{t('By')}</th></tr></thead><tbody>
        {rows.map((r) => (
          <tr key={r.id}><td>{new Date(r.created).toLocaleString()}</td><td>{r.product_name}</td>
            <td className={r.change > 0 ? 'ok' : 'warn'}>{r.change > 0 ? '+' : ''}{r.change}</td>
            <td>{t(reasons[r.reason] ?? r.reason)}</td><td>{r.user_name}</td></tr>))}
        {rows.length === 0 && <tr><td colSpan={5}>{t('No records.')}</td></tr>}
      </tbody></table></div>
    </div>
  );
}