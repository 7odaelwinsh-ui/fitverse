import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { ScrollToTop } from '../components/common/ScrollToTop/ScrollToTop';
import { MainLayout } from '../components/layout/MainLayout/MainLayout';
import { useAuth } from '../context/AuthContext';
import { ForgotPassword } from '../pages/Authentication/ForgotPassword';
import { Login } from '../pages/Authentication/Login';
import { Signup } from '../pages/Authentication/Signup';
import { Dashboard } from '../pages/Dashboard/Dashboard';
import { Landing } from '../pages/Landing/Landing';
import { NotFound } from '../pages/NotFound/NotFound';
import { Nutrition } from '../pages/Nutrition/Nutrition';
import { Plans } from '../pages/Plans/Plans';
import { Progress } from '../pages/Progress/Progress';
import { Supplements } from '../pages/Supplements/Supplements';
import { Workouts } from '../pages/Workouts/Workouts';
import type { Theme } from '../types/theme';

function RootEntry() {
  const { isAuthenticated, user } = useAuth();

  if (isAuthenticated && user) {
    return <Navigate to={`/${user.experience}`} replace />;
  }

  return <Landing />;
}

function safeNextPath(value: string | null): string | null {
  return value && value.startsWith('/') && !value.startsWith('//') ? value : null;
}

function GuestOnlyAuthRoute({ children }: { children: React.ReactElement }) {
  const { isAuthenticated, user } = useAuth();
  const location = useLocation();
  const next = safeNextPath(new URLSearchParams(location.search).get('next'));

  if (isAuthenticated && user) {
    return <Navigate to={next ?? `/${user.experience}`} replace />;
  }

  return children;
}

function ProtectedRoute({ children }: { children: React.ReactElement }) {
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    const next = encodeURIComponent(`${location.pathname}${location.search}`);
    return <Navigate to={`/login?next=${next}`} replace />;
  }

  return children;
}

function ExperienceDashboardRoute({ experience }: { experience: Theme }) {
  const { updateExperience } = useAuth();

  useEffect(() => {
    updateExperience(experience);
  }, [experience, updateExperience]);

  return <Dashboard />;
}

function DashboardEntryRoute() {
  const { user } = useAuth();

  return <Navigate to={user ? `/${user.experience}` : '/login'} replace />;
}

export function AppRouter() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<RootEntry />} />

        <Route
          path="/login"
          element={
            <GuestOnlyAuthRoute>
              <Login />
            </GuestOnlyAuthRoute>
          }
        />
        <Route
          path="/signup"
          element={
            <GuestOnlyAuthRoute>
              <Signup />
            </GuestOnlyAuthRoute>
          }
        />
        <Route path="/forgot-password" element={<ForgotPassword />} />

        <Route
          path="/auth/login"
          element={
            <GuestOnlyAuthRoute>
              <Login />
            </GuestOnlyAuthRoute>
          }
        />
        <Route
          path="/auth/signup"
          element={
            <GuestOnlyAuthRoute>
              <Signup />
            </GuestOnlyAuthRoute>
          }
        />
        <Route path="/auth/forgot-password" element={<ForgotPassword />} />

        <Route
          element={
            <ProtectedRoute>
              <MainLayout />
            </ProtectedRoute>
          }
        >
          <Route path="/women" element={<ExperienceDashboardRoute experience="women" />} />
          <Route path="/men" element={<ExperienceDashboardRoute experience="men" />} />
          <Route path="/dashboard" element={<DashboardEntryRoute />} />
          <Route path="/workouts" element={<Workouts />} />
          <Route path="/plans" element={<Plans />} />
          <Route path="/nutrition" element={<Nutrition />} />
          <Route path="/supplements" element={<Supplements />} />
          <Route path="/progress" element={<Progress />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
