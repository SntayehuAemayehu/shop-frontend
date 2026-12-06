
import { useState } from 'react';
import { api, errMsg } from '../api';
import { useT } from '../i18n';

const iso = (d: Date) => d.toLocaleDateString('en-CA');

export default function Reports() {
  const { t } = useT();
  const [from, setFrom] = useState(iso(new Date(Date.now() - 6 * 864e5)));
  const [to, setTo] = useState(iso(new Date()));
  const [err, setErr] = useState('');
  const download = async (path: string, ext: string) => {
    setErr('');
    try {
      const r = await api.get(path, { params: { from, to }, responseType: 'blob' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(r.data);
      a.download = `sales-${from}-to-${to}.${ext}`;
      a.click();
      URL.revokeObjectURL(a.href);
    } catch (x) { setErr(errMsg(x)); }
  };
  return (
    <div className="card"><h3>{t('Sales report')}</h3>
      <div className="grid"><label>{t('From')}<input type="date" value={from} onChange={(e) => setFrom(e.target.value)} /></label>
        <label>{t('To')}<input type="date" value={to} onChange={(e) => setTo(e.target.value)} /></label></div>
      {err && <p className="err">{err}</p>}
      <button onClick={() => download('/reports/sales-pdf/', 'pdf')}>{t('Download PDF report')}</button>{' '}
      <button className="ghost" onClick={() => download('/reports/sales-csv/', 'csv')}>{t('Download CSV (Excel)')}</button>
      <p><small>{t('PDF reports are in English.')}</small></p>
    </div>
  );
}