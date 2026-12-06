import { NavLink, Outlet } from 'react-router-dom';
import { useAuth } from '../auth';
import { SHOP } from '../api';
import { useT } from '../i18n';

export default function Layout() {
  const { logout, isOwner, user } = useAuth();
  const { t, lang, setLang } = useT();
  const links = [...(isOwner ? [['/', 'Dashboard']] : []), ['/sell', 'New Sale'], ['/products', 'Products'], ['/sales', 'Sales'],
    ['/customers', 'Customers'], ...(isOwner ? [['/reports', 'Reports'], ['/users', 'Users']] : [])];
  return (
    <>
      <nav className="no-print">
        <b>{SHOP}</b>
        {links.map(([to, label]) => <NavLink key={to} to={to} end={to === '/'}>{t(label)}</NavLink>)}
        <button className="link" onClick={() => setLang(lang === 'en' ? 'am' : 'en')}>{lang === 'en' ? 'አማርኛ' : 'English'}</button>
        <button className="link" onClick={logout}>{t('Logout')} ({user?.username})</button>
      </nav>
      <main><Outlet /></main>
    </>
  );
}
