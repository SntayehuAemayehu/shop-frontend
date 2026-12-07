import { fmt, SHOP } from '../api';
import { useT } from '../i18n';
import type { Sale } from '../types';

export default function Receipt({ sale, onClose, closeLabel }: { sale: Sale; onClose: () => void; closeLabel: string }) {
  const { t } = useT();
  return (
    <div className="card receipt">
      <h3>{SHOP}</h3>
      <small>{t('Receipt')} #{sale.id} · {new Date(sale.created).toLocaleString()} · {sale.cashier_name}</small>
      {sale.voided && <p className="err"><b>{t('CANCELLED')}</b></p>}
      <table><tbody>{sale.items.map((i) => <tr key={i.id}><td>{i.product_name} × {i.quantity}</td><td>{fmt(Number(i.price) * i.quantity)}</td></tr>)}</tbody></table>
      <p><b>{t('Total')}: {fmt(sale.total)} {t('birr')}</b><br />{t('Paid')}: {fmt(sale.paid)} · {t('Balance')}: {fmt(sale.balance)}</p>
      <p className="no-print"><button onClick={() => window.print()}>{t('Print')}</button>{' '}<button className="ghost" onClick={onClose}>{t(closeLabel)}</button></p>
    </div>
  );
}