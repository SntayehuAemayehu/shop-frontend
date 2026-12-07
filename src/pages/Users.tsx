
import { useEffect, useState, type FormEvent } from 'react';
import { api, errMsg, getAll } from '../api';
import { useAuth } from '../auth';
import { useT } from '../i18n';
import type { AppUser } from '../types';

export default function Users() {
  const { t } = useT();
  const { user } = useAuth();
  const [items, setItems] = useState<AppUser[]>([]);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [owner, setOwner] = useState(false);
  const [resetId, setResetId] = useState<number | null>(null);
  const [newPw, setNewPw] = useState('');
  const [err, setErr] = useState('');
  const [msg, setMsg] = useState('');
  const load = () => getAll<AppUser>('/users/').then(setItems);
  useEffect(() => { load(); }, []);
  const add = async (e: FormEvent) => {
    e.preventDefault(); setErr(''); setMsg('');
    try { await api.post('/users/', { username, password, is_staff: owner }); setUsername(''); setPassword(''); setOwner(false); load(); }
    catch (x) { setErr(errMsg(x)); }
  };
  const toggle = async (u: AppUser) => { try { await api.patch(`/users/${u.id}/`, { is_active: !u.is_active }); load(); } catch (x) { setErr(errMsg(x)); } };
  const resetPw = async (u: AppUser) => {
    setErr(''); setMsg('');
    try { await api.patch(`/users/${u.id}/`, { password: newPw }); setResetId(null); setNewPw(''); setMsg(`${u.username}: ${t('Password changed.')}`); }
    catch (x) { setErr(errMsg(x)); }
  };
  return (
    <>
      <form className="card" onSubmit={add}><h3>{t('Add user')}</h3>
        <div className="grid"><label>{t('Username')}<input value={username} onChange={(e) => setUsername(e.target.value)} required /></label>
          <label>{t('Password')}<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required /></label>
          <label>{t('Role')}<select value={owner ? 'o' : 'c'} onChange={(e) => setOwner(e.target.value === 'o')}>
            <option value="c">{t('Cashier')}</option><option value="o">{t('Owner')}</option></select></label></div>
        {err && <p className="err">{err}</p>}{msg && <p className="ok">{msg}</p>}<button>{t('Add')}</button></form>
      <div className="card"><div className="scroll"><table><thead><tr><th>{t('Username')}</th><th>{t('Role')}</th><th>{t('Active')}</th></tr></thead><tbody>
        {items.map((u) => (
          <tr key={u.id} className={u.is_active ? '' : 'off'}><td>{u.username}</td><td>{t(u.is_staff ? 'Owner' : 'Cashier')}</td>
            <td>
              {u.username !== user?.username && <button className="link" onClick={() => toggle(u)}>{t(u.is_active ? 'Disable' : 'Enable')}</button>}{' '}
              {resetId === u.id ? (
                <span><input type="password" placeholder={t('New password')} value={newPw} onChange={(e) => setNewPw(e.target.value)} style={{ width: 160 }} />{' '}
                  <button onClick={() => resetPw(u)} disabled={newPw.length < 8}>{t('Save')}</button>{' '}
                  <button className="ghost" onClick={() => { setResetId(null); setNewPw(''); }}>{t('Cancel')}</button></span>
              ) : (
                <button className="link" onClick={() => { setResetId(u.id); setNewPw(''); }}>{t('Reset password')}</button>
              )}
            </td></tr>))}
      </tbody></table></div></div>
    </>
  );
}