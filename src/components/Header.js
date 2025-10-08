   "use client"
import { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '../contexts/AuthContext';
import LoginModel from '../components/LoginModel';
import RegisterModel from '../components/RegisterModel';

export default function Header() {
  const { user, logout } = useAuth();
  const [showLoginModal, setShowLoginModel] = useState(false);
  const [showRegisterModal, setShowRegisterModel] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  const handleLoginSuccess = () => {
    setShowLoginModel(false);
  };

  const handleRegisterSuccess = () => {
    setShowRegisterModel(false);
  };

  const switchToRegister = () => {
    setShowLoginModel(false);
    setShowRegisterModel(true);
  };

  const switchToLogin = () => {
    setShowRegisterModel(false);
    setShowLoginModel(true);
  };

  return (
    <>
      <header className="header">
        <div className="container">
          <div className="header-content">
            {/* Logo */}
            <div className="logo">
              <Link href="/" className="logo-link">
                <span className="logo-icon">🏠</span>
                  <span className="logo-text">PropertyFinder</span>
              </Link>
            </div>

            {/* Navigation */}
            <nav className="nav">
              <Link href="/"  className="nav-link">
                Home
              </Link>
              <Link href="/properties"  className="nav-link">
                Properties
              </Link>
              <Link href="/about" className="nav-link">
                About
              </Link>
              <Link href="/contact" className="nav-link">
                Contact
              </Link>
            </nav>

            {/* Auth Section */}
            <div className="auth-section">
              {user ? (
                <div className="user-menu">
                  <button 
                    className="user-btn"
                    onClick={() => setShowUserMenu(!showUserMenu)}
                  >
                    <span className="user-avatar">
                      {user.name?.charAt(0).toUpperCase() || user.email?.charAt(0).toUpperCase()}
                    </span>
                    <span className="user-name">{user.name || user.email}</span>
                    <span className="dropdown-arrow">▼</span>
                  </button>
                  
                  {showUserMenu && (
                    <div className="user-dropdown">
                      <Link href="/profile" className="dropdown-item">
                        Profile
                      </Link>
                      <Link href="/favorites" className="dropdown-item">
                        Favorites
                      </Link>
                      <Link href="/my-properties" className="dropdown-item">
                       My Properties
                      </Link>
                      <div className="dropdown-divider"></div>
                      <button 
                        className="dropdown-item logout-btn"
                        onClick={logout}
                      >
                        Logout
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <div className="auth-buttons">
                  <button 
                    className="btn-login"
                    onClick={() => setShowLoginModel(true)}
                  >
                    Login
                  </button>
                  <button 
                    className="btn-register"
                    onClick={() => setShowRegisterModal(true)}
                  >
                    Register
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Login Modal */}
      {showLoginModal && (
        <LoginModel 
          onClose={() => setShowLoginModel(false)}
          onSuccess={handleLoginSuccess}
          onSwitchToRegister={switchToRegister}
        />
      )}

      {/* Register Modal */}
      {showRegisterModal && (
        <RegisterModel 
          onClose={() => setShowRegisterModel(false)}
          onSuccess={handleRegisterSuccess}
          onSwitchToLogin={switchToLogin}
        />
      )}

      {/* Overlay for dropdown */}
      {showUserMenu && (
        <div 
          className="dropdown-overlay"
          onClick={() => setShowUserMenu(false)}
        />
      )}
    </>
  );
}