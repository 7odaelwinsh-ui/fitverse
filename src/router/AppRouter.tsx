import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ScrollToTop } from '../components/common/ScrollToTop/ScrollToTop';
import { MainLayout } from '../components/layout/MainLayout/MainLayout';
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

export function AppRouter() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route element={<MainLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/workouts" element={<Workouts />} />
          <Route path="/plans" element={<Plans />} />
          <Route path="/nutrition" element={<Nutrition />} />
          <Route path="/supplements" element={<Supplements />} />
          <Route path="/progress" element={<Progress />} />
          <Route path="/auth/login" element={<Login />} />
          <Route path="/auth/signup" element={<Signup />} />
          <Route path="/auth/forgot-password" element={<ForgotPassword />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
