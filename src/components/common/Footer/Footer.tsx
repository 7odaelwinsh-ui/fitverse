import { Link } from 'react-router-dom';
import { Wordmark } from '../BrandMark/BrandMark';
import './Footer.css';

export function Footer() {
  return (
    <footer className="site-footer">
      <Link to="/dashboard">
        <Wordmark />
      </Link>
      <span>Train with care. Rest without guilt.</span>
      <div>
        <Link to="/nutrition">Health notes</Link>
        <Link to="/auth/signup">Create account</Link>
        <span>© FITVERSE · Prototype</span>
      </div>
    </footer>
  );
}
