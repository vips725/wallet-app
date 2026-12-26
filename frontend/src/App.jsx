import HomePage from './pages/HomePage';
import { Navigate, Route, Routes } from 'react-router-dom';
import AppLayout from './components/AppLayout';
import { useAuth } from './context/AuthContext';
import { ForgotPage, ActivatePage, LoginPage, RegisterPage } from './pages/AuthPages';
import { lazy, Suspense } from 'react';
import { Skeleton } from '@/components/ui/skeleton';
const DashboardPage = lazy(() => import('./pages/DashboardPage'));
const TransactionsPage = lazy(() => import('./pages/TransactionsPage'));
const BudgetsPage = lazy(() => import('./pages/BudgetsPage'));
const AccountPage = lazy(() => import('./pages/AccountPage'));
const CategoriesPage = lazy(() => import('./pages/CategoriesPage'));

function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? children : <Navigate to="/login" replace />;
}

function GuestRoute({ children }) {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? <Navigate to="/dashboard" replace /> : children;
}

function RootRedirect() {
  const { isAuthenticated } = useAuth();
  return <Navigate to={isAuthenticated ? '/dashboard' : '/login'} replace />;
}

function NotFound() {
  return <div className="not-found"><span className="eyebrow">404 / PAGE NOT FOUND</span><h1>Looks like a wrong turn.</h1><p>The page you're looking for doesn't exist.</p><a className="button button-primary" href="/dashboard">Back to Moneta</a></div>;
}

export default function App() {
  return (
    <Suspense fallback={<div style={{ margin: 32 }}><Skeleton className="h-64 w-full" /></div>}>
    <Routes>
        <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<GuestRoute><LoginPage /></GuestRoute>} />
      <Route path="/register" element={<GuestRoute><RegisterPage /></GuestRoute>} />
      <Route path="/forgot" element={<GuestRoute><ForgotPage /></GuestRoute>} />
      <Route path="/activate" element={<ActivatePage />} />
      <Route path="/" element={<ProtectedRoute><AppLayout /></ProtectedRoute>}>
        <Route path="dashboard" element={<DashboardPage />} />
        <Route path="income" element={<TransactionsPage type="INCOME" />} />
        <Route path="expenses" element={<TransactionsPage type="EXPENSE" />} />
        <Route path="transactions" element={<TransactionsPage type="ALL" />} />
        <Route path="budgets" element={<BudgetsPage />} />
        <Route path="account" element={<AccountPage />} />
        <Route path="categories" element={<CategoriesPage />} />
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
    </Suspense>
  );
}
