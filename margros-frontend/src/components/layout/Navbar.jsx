// src/components/layout/Navbar.jsx
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

const Navbar = () => {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 1024);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024);
      if (window.innerWidth >= 1024) {
        setMenuOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <nav style={styles.nav}>
      <div style={styles.container}>
        
        {/* Logo */}
        <Link to="/" style={styles.logo}>
          <img
            src="https://margros.in/_next/image?url=%2Flogo%2Flogo.png&w=3840&q=75"
            alt="Logo"
            style={{ height: '100%' }}
          />
        </Link>

        {/* Desktop Navigation */}
        {!isMobile && (
          <>
            <div style={styles.navLinks}>
              <Link to="/restaurants" style={styles.link}>For Restaurants</Link>
              <Link to="/workers" style={styles.link}>For Workers</Link>
              <Link to="/vendors" style={styles.link}>For Vendors</Link>
              <Link to="/pricing" style={styles.link}>Pricing</Link>
              <Link to="/about" style={styles.link}>About</Link>
            </div>

            <div style={styles.ctaButtons}>
              <Link to="/login" style={styles.loginBtn}>Login</Link>
              <Link to="/signup" style={styles.signupBtn}>Create Account</Link>
            </div>
          </>
        )}

        {/* Mobile Hamburger */}
        {isMobile && (
          <div
            style={styles.hamburger}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            ☰
          </div>
        )}
      </div>

      {/* Mobile Menu */}
      {isMobile && menuOpen && (
        <div style={styles.mobileMenu}>
          <Link to="/restaurants" style={styles.mobileLink}>For Restaurants</Link>
          <Link to="/workers" style={styles.mobileLink}>For Workers</Link>
          <Link to="/vendors" style={styles.mobileLink}>For Vendors</Link>
          <Link to="/pricing" style={styles.mobileLink}>Pricing</Link>
          <Link to="/about" style={styles.mobileLink}>About</Link>
          <Link to="/login" style={styles.mobileLink}>Login</Link>
          <Link to="/signup" style={styles.mobileSignup}>Create Account</Link>
        </div>
      )}
    </nav>
  );
};

const styles = {
  nav: {
    background: '#FFFFFF',
    borderBottom: '1px solid #E5E7EB',
    padding: '1rem 0',
    position: 'sticky',
    top: 0,
    zIndex: 1000,
  },
  container: {
    maxWidth: '1400px',
    margin: '0 auto',
    padding: '0 2rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  logo: {
    display: 'flex',
    height: '4rem'
  },
  navLinks: {
    display: 'flex',
    gap: '2rem',
    alignItems: 'center',
  },
  link: {
    color: '#6B7280',
    textDecoration: 'none',
    fontSize: '0.95rem',
    fontWeight: '500',
  },
  ctaButtons: {
    display: 'flex',
    gap: '1rem',
    alignItems: 'center',
  },
  loginBtn: {
    color: '#020817',
    textDecoration: 'none',
    padding: '0.5rem 1.5rem',
    fontSize: '0.95rem',
    fontWeight: '600',
  },
  signupBtn: {
    background: '#FF9B50',
    color: 'white',
    textDecoration: 'none',
    padding: '0.65rem 1.5rem',
    borderRadius: '8px',
    fontSize: '0.95rem',
    fontWeight: '600',
  },
  hamburger: {
    fontSize: '1.8rem',
    cursor: 'pointer',
  },
  mobileMenu: {
    display: 'flex',
    flexDirection: 'column',
    padding: '1rem 2rem',
    gap: '1rem',
    background: '#FFFFFF',
    borderTop: '1px solid #E5E7EB',
  },
  mobileLink: {
    textDecoration: 'none',
    color: '#020817',
    fontWeight: '500',
  },
  mobileSignup: {
    background: '#FF9B50',
    color: 'white',
    textDecoration: 'none',
    padding: '0.75rem',
    borderRadius: '8px',
    textAlign: 'center',
    fontWeight: '600',
  },
};

export default Navbar;
