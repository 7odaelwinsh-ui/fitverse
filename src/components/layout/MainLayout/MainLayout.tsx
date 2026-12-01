import { Outlet } from 'react-router-dom';
import { Footer } from '../../common/Footer/Footer';
import { Navbar } from '../../common/Navbar/Navbar';
import './MainLayout.css';

export function MainLayout() {
  return (
    <div className="site-shell">
      <Navbar />
      <main className="app-main">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
