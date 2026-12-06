import { useState, type FormEvent } from 'react';
import { useAuth } from '../auth';
import { SHOP, errMsg } from '../api';
import { useT } from '../i18n';

export default function Login() {
  const { login } = useAuth();
  const { t, lang, setLang } = useT();
  const [u, setU] = useState('');
  const [p, setP] = useState('');
  const [err, setErr] = useState('');
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    try { await login(u, p); } catch (x) { setErr(errMsg(x).includes('Network') ? errMsg(x) : t('Wrong username or password.')); }
  };
  return (
    <form className="card login" onSubmit={submit}>
      <h2>{SHOP}</h2>
      <label>{t('Username')}<input value={u} onChange={(e) => setU(e.target.value)} required autoFocus /></label>
      <label>{t('Password')}<input type="password" value={p} onChange={(e) => setP(e.target.value)} required /></label>
      {err && <p className="err">{err}</p>}
      <button>{t('Login')}</button>{' '}
      <button type="button" className="ghost" onClick={() => setLang(lang === 'en' ? 'am' : 'en')}>{lang === 'en' ? 'አማርኛ' : 'English'}</button>
    </form>
  );
}
