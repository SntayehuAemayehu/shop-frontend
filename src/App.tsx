
import type { ReactElement } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { useAuth } from './auth';
import Layout from './components/Layout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Products from './pages/Products';
import NewSale from './pages/NewSale';
import Sales from './pages/Sales';
import Customers from './pages/Customers';
import Users from './pages/Users';
import Reports from './pages/Reports';
import Account from './pages/Account';
import Expenses from './pages/Expenses';
import StockHistory from './pages/StockHistory';

export default function App() {
  const { authed, isOwner } = useAuth();
  const owner = (el: ReactElement) => (isOwner ? el : <Navigate to="/sell" />);
  return (
    <Routes>
      <Route path="/login" element={authed ? <Navigate to="/" /> : <Login />} />
      <Route element={authed ? <Layout /> : <Navigate to="/login" />}>
        <Route index element={owner(<Dashboard />)} />
        <Route path="sell" element={<NewSale />} />
        <Route path="products" element={<Products />} />
        <Route path="sales" element={<Sales />} />
        <Route path="customers" element={<Customers />} />
        <Route path="users" element={owner(<Users />)} />
        <Route path="reports" element={owner(<Reports />)} />
        <Route path="account" element={<Account />} />
        <Route path="expenses" element={owner(<Expenses />)} />
        <Route path="stock" element={owner(<StockHistory />)} />
      </Route>
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}