import { Link } from 'react-router-dom';
import { useAuth } from '../../../context/AuthContext';
import { BrandSymbol, Wordmark } from '../BrandMark/BrandMark';
import './Footer.css';

export function Footer() {
  const { isAuthenticated, user } = useAuth();
  const homeTarget = isAuthenticated && user ? `/${user.experience}` : '/dashboard';

  return (
    <footer className="site-footer">
      <Link to={homeTarget} className="footer-brand">
        <BrandSymbol variant="header" />
        <Wordmark />
      </Link>
      <span>Train with care. Rest without guilt.</span>
      <div>
        <Link to="/nutrition">Health notes</Link>
        {isAuthenticated ? (
          <Link to="/plans">Training plans</Link>
        ) : (
          <Link to="/signup">Create account</Link>
        )}
        <span>© FITVERSE · {new Date().getFullYear()}</span>
      </div>
    </footer>
  );
}
