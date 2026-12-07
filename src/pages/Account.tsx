import { useState, type FormEvent } from 'react';
import { api, errMsg } from '../api';
import { useAuth } from '../auth';
import { useT } from '../i18n';

export default function Account() {
  const { t } = useT();
  const { user } = useAuth();
  const [oldPw, setOldPw] = useState('');
  const [newPw, setNewPw] = useState('');
  const [again, setAgain] = useState('');
  const [err, setErr] = useState('');
  const [ok, setOk] = useState('');
  const submit = async (e: FormEvent) => {
    e.preventDefault(); setErr(''); setOk('');
    if (newPw !== again) { setErr(t('Passwords do not match.')); return; }
    try {
      await api.post('/me/password/', { old_password: oldPw, new_password: newPw });
      setOk(t('Password changed.')); setOldPw(''); setNewPw(''); setAgain('');
    } catch (x) { setErr(errMsg(x)); }
  };
  return (
    <form className="card" onSubmit={submit} style={{ maxWidth: 420 }}>
      <h3>{t('Change password')}</h3>
      <small>{t('Logged in as')} <b>{user?.username}</b></small>
      <label>{t('Current password')}<input type="password" value={oldPw} onChange={(e) => setOldPw(e.target.value)} required autoComplete="current-password" /></label>
      <label>{t('New password')}<input type="password" value={newPw} onChange={(e) => setNewPw(e.target.value)} required minLength={8} autoComplete="new-password" /></label>
      <label>{t('Confirm new password')}<input type="password" value={again} onChange={(e) => setAgain(e.target.value)} required autoComplete="new-password" /></label>
      {err && <p className="err">{err}</p>}{ok && <p className="ok">{ok}</p>}
      <button>{t('Save')}</button>
    </form>
  );
}