import { useState, type FormEvent } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, LogOut, Menu, Search, X } from 'lucide-react';
import { useAuth } from '../../../context/AuthContext';
import { primaryNavLinks } from '../../../data/navigation';
import { useEscapeKey } from '../../../hooks/useEscapeKey';
import { useWorkoutSearch } from '../../../hooks/useWorkoutSearch';
import { BrandSymbol, Wordmark } from '../BrandMark/BrandMark';
import { ThemeToggle } from '../ThemeToggle/ThemeToggle';
import './Navbar.css';

export function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchText, setSearchText] = useState('');
  const { setQuery } = useWorkoutSearch();
  const navigate = useNavigate();

  useEscapeKey(searchOpen || mobileOpen, () => {
    setSearchOpen(false);
    setMobileOpen(false);
  });

  const homeTarget = isAuthenticated && user ? `/${user.experience}` : '/dashboard';

  const handleLogout = () => {
    logout();
    setMobileOpen(false);
    setSearchOpen(false);
    navigate('/', { replace: true });
  };

  const submitSearch = (event: FormEvent) => {
    event.preventDefault();
    setQuery(searchText);
    navigate('/workouts');
    setSearchOpen(false);
    setMobileOpen(false);
  };

  return (
    <header className="site-header">
      <Link to={homeTarget} className="brand-link">
        <BrandSymbol variant="header" />
        <Wordmark />
      </Link>

      <nav className={`primary-nav${mobileOpen ? ' nav-open' : ''}`} aria-label="Main navigation">
        {primaryNavLinks.map((item) => {
          const target = item.to === '/dashboard' ? homeTarget : item.to;
          return (
            <NavLink
              key={item.to}
              to={target}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) => (isActive ? 'nav-link is-active' : 'nav-link')}
            >
              {item.label}
            </NavLink>
          );
        })}
      </nav>

      <div className="header-actions">
        <ThemeToggle className="header-theme" />
        <button
          className="icon-button search-trigger"
          type="button"
          aria-label="Search workouts"
          aria-expanded={searchOpen}
          onClick={() => setSearchOpen((value) => !value)}
        >
          <Search size={17} />
        </button>

        {isAuthenticated && user ? (
          <>
            <span className="header-user" title={user.email}>
              {user.name.split(' ')[0]}
            </span>
            <button
              type="button"
              className="button button-small button-outline header-logout"
              onClick={handleLogout}
            >
              <LogOut size={13} />
              <span>Log out</span>
            </button>
          </>
        ) : (
          <>
            <Link className="header-login" to="/login">
              Log in
            </Link>
            <Link className="button button-small header-join" to="/signup">
              Join FITVERSE <ArrowUpRight size={13} />
            </Link>
          </>
        )}

        <button
          type="button"
          className="icon-button mobile-trigger"
          aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((value) => !value)}
        >
          {mobileOpen ? <X size={19} /> : <Menu size={19} />}
        </button>
      </div>

      <AnimatePresence>
        {searchOpen && (
          <motion.form
            className="search-popover"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            onSubmit={submitSearch}
          >
            <Search size={17} />
            <input
              autoFocus
              value={searchText}
              onChange={(event) => setSearchText(event.target.value)}
              placeholder="Search exercises, muscle groups…"
              aria-label="Search exercises"
            />
            <button className="button button-small" type="submit">
              Search
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </header>
  );
}
