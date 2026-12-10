import { useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useTheme } from '../../../context/ThemeContext';
import type { AuthUser } from '../../../interfaces';
import {
  AUTH_CHANGE_EVENT,
  clearAuthSession,
  getStoredUser,
} from '../../../utils/api';
import './Navbar.css';

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState<AuthUser | null>(() =>
    getStoredUser()
  );

  useEffect(() => {
    const syncAuth = () => {
      setCurrentUser(getStoredUser());
    };

    window.addEventListener(AUTH_CHANGE_EVENT, syncAuth);
    window.addEventListener('storage', syncAuth);

    return () => {
      window.removeEventListener(AUTH_CHANGE_EVENT, syncAuth);
      window.removeEventListener('storage', syncAuth);
    };
  }, []);

  const handleSignOut = () => {
    clearAuthSession();
    navigate('/signin');
  };

  return (
    <header className="navbar">
      <nav className="navbar__inner" aria-label="Huvudmeny">
        <Link to="/jobs" className="navbar__brand">
          JobChaser
        </Link>

        <div className="navbar__actions">
          <div className="navbar__links">
            <NavLink
              to="/jobs"
              className={({ isActive }) =>
                `navbar__link ${isActive ? 'navbar__link--active' : ''}`
              }
            >
              Jobb
            </NavLink>

            {currentUser ? (
              <>
                <span className="navbar__user" title={currentUser.email}>
                  {currentUser.name}
                </span>
                <button
                  type="button"
                  className="navbar__logout-btn"
                  onClick={handleSignOut}
                >
                  Logga ut
                </button>
              </>
            ) : (
              <>
                <NavLink
                  to="/signup"
                  className={({ isActive }) =>
                    `navbar__link ${isActive ? 'navbar__link--active' : ''}`
                  }
                >
                  Registrera
                </NavLink>
                <NavLink
                  to="/signin"
                  className={({ isActive }) =>
                    `navbar__link ${isActive ? 'navbar__link--active' : ''}`
                  }
                >
                  Logga in
                </NavLink>
              </>
            )}
          </div>

          <button
            type="button"
            className="navbar__theme-btn"
            onClick={toggleTheme}
            aria-label={`Byt till ${theme === 'light' ? 'mörkt' : 'ljust'} tema`}
          >
            {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
          </button>
        </div>
      </nav>
    </header>
  );
}
