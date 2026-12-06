
import { useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { useAuth } from '../auth';
import { SHOP } from '../api';
import { useT } from '../i18n';
import { getTheme, setTheme } from '../theme';

export default function Layout() {
  const { logout, isOwner, user } = useAuth();
  const { t, lang, setLang } = useT();
  const [theme, setThemeState] = useState(getTheme());
  const [open, setOpen] = useState(false);
  const links = [...(isOwner ? [['/', 'Dashboard']] : []), ['/sell', 'New Sale'], ['/products', 'Products'], ['/sales', 'Sales'],
    ['/customers', 'Customers'], ...(isOwner ? [['/expenses', 'Expenses'], ['/stock', 'Stock history'], ['/reports', 'Reports'], ['/users', 'Users']] : []),
    ['/account', 'Account']];
  const flip = () => { const n = theme === 'dark' ? 'light' : 'dark'; setTheme(n); setThemeState(n); };
  return (
    <>
      <nav className="no-print">
        <b>{SHOP}</b>
        <button className="burger" onClick={() => setOpen(!open)} aria-label="Menu">☰</button>
        <div className={`links ${open ? 'open' : ''}`} onClick={() => setOpen(false)}>
          {links.map(([to, label]) => <NavLink key={to} to={to} end={to === '/'}>{t(label)}</NavLink>)}
          <button className="link" onClick={flip} title={t(theme === 'dark' ? 'Light mode' : 'Dark mode')}>{theme === 'dark' ? '☀️' : '🌙'}</button>
          <button className="link" onClick={() => setLang(lang === 'en' ? 'am' : 'en')}>{lang === 'en' ? 'አማርኛ' : 'English'}</button>
          <button className="link" onClick={logout}>{t('Logout')} ({user?.username})</button>
        </div>
      </nav>
      <main><Outlet /></main>
    </>
  );
}