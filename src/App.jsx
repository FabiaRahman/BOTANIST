import botanistLogo from './assets/botanist-logo.svg';
import { useState, useEffect, useRef } from 'react';
import './App.css';

import { BrowserRouter, Routes, Route, Link, NavLink } from 'react-router-dom';

import Auth from './pages/Auth';
import ReturnToTop from './components/ReturnToTop';
import AIBotanist from './pages/AIBotanist';
import WeatherGuide from './pages/WeatherGuide';
import Home from './pages/Home';
import LeafLens from './pages/LeafLens';
import LanguageSwitch from './components/LanguageSwitch';

import {
  HomeIcon,
  LeafLensIcon,
  BotanistBotIcon,
  WeatherGuideIcon,
  BotanistMark
} from './components/BotanistIcons';

// Load saved user information
const getStoredUser = () => {
  try {
    const savedUser = localStorage.getItem('botanistUser');
    return savedUser ? JSON.parse(savedUser) : null;
  } catch {
    return null;
  }
};

function App() {
  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef(null);

  // Login status
  const [isLoggedIn, setIsLoggedIn] = useState(
    localStorage.getItem('botanistLoggedIn') === 'true'
  );

  // User information
  const [profileUser, setProfileUser] = useState(getStoredUser);

  // Update login status and profile information
  useEffect(() => {
    const updateUserInformation = () => {
      setIsLoggedIn(
        localStorage.getItem('botanistLoggedIn') === 'true'
      );

      setProfileUser(getStoredUser());
    };

    window.addEventListener('storage', updateUserInformation);
    window.addEventListener('botanist-auth-change', updateUserInformation);


    return () => {
      window.removeEventListener('storage', updateUserInformation);
      window.removeEventListener('botanist-auth-change', updateUserInformation);
    };
  }, []);

      // Logout function
    const handleLogout = () => {
      localStorage.removeItem('botanistLoggedIn');

      window.dispatchEvent(new Event('botanist-auth-change'));

      setProfileOpen(false);

      window.location.href = '/';
    };

  // Close profile dropdown on outside click or Escape
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        profileRef.current &&
        !profileRef.current.contains(event.target)
      ) {
        setProfileOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setProfileOpen(false);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  // Display location
  const userLocation = profileUser?.location?.fullAddress ||
    (typeof profileUser?.location === 'string' ? profileUser.location : '') ||
    profileUser?.locationMessage ||
    'Not shared';

  return (
    <BrowserRouter>
      <div className="app">

        {/* Header */}
        <header className="navbar">

          {/* Logo */}
          <Link className="logo" to="/">
            <span className="logo-mark">
              <img src={botanistLogo} alt="BOTANIST Logo" />
            </span>
            <span>BOTANIST</span>
          </Link>

          {/* Navigation */}
            <nav className="nav-links">
              <NavLink
                to="/"
                end
                className={({ isActive }) =>
                  `nav-item ${isActive ? 'active' : ''}`
                }
                aria-label="Home"
                title="Home"
              >
                <HomeIcon />
              </NavLink>

              <NavLink
                to="/leaf-lens"
                className={({ isActive }) =>
                  `nav-item ${isActive ? 'active' : ''}`
                }
                aria-label="Leaf Lens"
                title="Leaf Lens"
              >
                <LeafLensIcon />
              </NavLink>

              <NavLink
                to="/ai-botanist"
                className={({ isActive }) =>
                  `nav-item ${isActive ? 'active' : ''}`
                }
                aria-label="AI Botanist"
                title="AI Botanist"
              >
                <BotanistBotIcon />
              </NavLink>

              <NavLink
                to="/weather"
                className={({ isActive }) =>
                  `nav-item ${isActive ? 'active' : ''}`
                }
                aria-label="Weather Guide"
                title="Weather Guide"
              >
                <WeatherGuideIcon />
              </NavLink>
            </nav>

          {/* Right Side Header Actions */}
          <div className="navbar-actions">

            {/* Header Language Switch */}
            <LanguageSwitch />

            {/* Profile Dropdown */}
            <div className="profile-wrapper" ref={profileRef}>
              <button
                type="button"
                className={`profile-btn ${profileOpen ? 'active' : ''}`}
                onClick={() => setProfileOpen((prev) => !prev)}
                aria-expanded={profileOpen}
                aria-label="Open profile menu"
              >
                Profile
              </button>

              {profileOpen && (
                <div className="profile-dropdown">

                  <div className="profile-dropdown-heading">
                    <h3>My Profile</h3>
                  </div>

                  <div className="profile-information">

                    <div className="profile-info-item">
                      <span>USERNAME</span>
                      <strong>
                        {isLoggedIn
                          ? profileUser?.username || 'Information unavailable'
                          : 'Guest User'}
                      </strong>
                    </div>

                    <div className="profile-info-item">
                      <span>EMAIL ADDRESS</span>
                      <strong>
                        {isLoggedIn
                          ? profileUser?.email || 'Information unavailable'
                          : 'Not signed in'}
                      </strong>
                    </div>

                    <div className="profile-info-item">
                      <span>LOCATION</span>
                      <strong>
                        {isLoggedIn
                          ? userLocation
                          : 'Location not set'}
                      </strong>
                    </div>

                  </div>

                  <div className="profile-history-links">
                    <button
                      type="button"
                      className="profile-history-item"
                    >
                      <LeafLensIcon />
                      <span>Leaf Lens History</span>
                    </button>

                    <button
                      type="button"
                      className="profile-history-item"
                    >
                      <BotanistBotIcon />
                      <span>AI Botanist History</span>
                    </button>
                  </div>

                  {isLoggedIn && (
                    <button
                      type="button"
                      className="profile-history-item"
                      onClick={handleLogout}
                    >
                      <span>Logout</span>
                    </button>
                  )}


                  {/* Language Switch inside Profile */}
                  <div className="profile-dropdown-footer">
                    <LanguageSwitch />
                  </div>

                </div>
              )}
            </div>

            {/* Login / Logged In Button */}
            {isLoggedIn ? (
              <span className="header-login-btn">
                Logged In
              </span>
            ) : (
              <Link to="/auth" className="header-login-btn">
                Login
              </Link>
            )}

          </div>
        </header>

        {/* Main Pages */}
        <div className="main-background">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/leaf-lens" element={<LeafLens />} />
            <Route path="/ai-botanist" element={<AIBotanist />} />
            <Route path="/weather" element={<WeatherGuide />} />
            <Route path="/auth" element={<Auth />} />
          </Routes>
        </div>

        {/* Footer */}
        <footer className="footer">
          <p>BOTANIST — Growing a greener tomorrow.</p>
        </footer>

        <ReturnToTop />

      </div>
    </BrowserRouter>
  );
}

export default App;
