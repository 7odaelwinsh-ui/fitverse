import { Outlet } from 'react-router-dom';
import { Footer } from '../../common/Footer/Footer';
import { Navbar } from '../../common/Navbar/Navbar';
import './MainLayout.css';

export function MainLayout() {
  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Navbar />
      <main className="app-main" id="main-content" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
