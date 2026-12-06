import { useState } from 'react';
import { api, errMsg } from '../api';
import { useT } from '../i18n';

const iso = (d: Date) => d.toLocaleDateString('en-CA');

export default function Reports() {
  const { t } = useT();
  const [from, setFrom] = useState(iso(new Date(Date.now() - 6 * 864e5)));
  const [to, setTo] = useState(iso(new Date()));
  const [err, setErr] = useState('');
  const download = async () => {
    setErr('');
    try {
      const r = await api.get('/reports/sales-pdf/', { params: { from, to }, responseType: 'blob' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(r.data);
      a.download = `sales-${from}-to-${to}.pdf`;
      a.click();
      URL.revokeObjectURL(a.href);
    } catch (x) { setErr(errMsg(x)); }
  };
  return (
    <div className="card"><h3>{t('Sales report')}</h3>
      <div className="grid"><label>{t('From')}<input type="date" value={from} onChange={(e) => setFrom(e.target.value)} /></label>
        <label>{t('To')}<input type="date" value={to} onChange={(e) => setTo(e.target.value)} /></label></div>
      {err && <p className="err">{err}</p>}
      <button onClick={download}>{t('Download PDF report')}</button>
      <p><small>{t('PDF reports are in English.')}</small></p>
    </div>
  );
}
