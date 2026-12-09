import { Navigate, Route, Routes } from 'react-router-dom';
import { useAuth } from './auth';
import Layout from './components/Layout';
import Home from './pages/Home';
import Auth from './pages/Auth';
import Dashboard from './pages/Dashboard';
import Transactions from './pages/Transactions';
import Budgets from './pages/Budgets';
import Analytics from './pages/Analytics';

export default function App() {
  const { user, ready } = useAuth();
  if (!ready) return <div className="grid min-h-screen place-items-center text-muted">Loading Fynix…</div>;
  const guest = (el) => (user ? <Navigate to="/dashboard" replace /> : el);
  return (
    <Routes>
      <Route path="/" element={guest(<Home />)} />
      <Route path="/login" element={guest(<Auth mode="login" />)} />
      <Route path="/signup" element={guest(<Auth mode="signup" />)} />
      <Route element={user ? <Layout /> : <Navigate to="/login" replace />}>
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="transactions" element={<Transactions />} />
        <Route path="budgets" element={<Budgets />} />
        <Route path="analytics" element={<Analytics />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
