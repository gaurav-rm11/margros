// src/components/layout/Footer.jsx
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        {/* Brand Section */}
        <div style={styles.brandSection}>
          <div style={styles.logo}>
            <span style={styles.logoIcon}>🍽️</span>
            <span style={styles.logoText}>Margros</span>
          </div>
          <p style={styles.tagline}>
            We're the digital infrastructure for India's 8 million+ restaurants.
          </p>
          <div style={styles.socialIcons}>
            <a href="#" style={styles.socialIcon}>🐦</a>
            <a href="#" style={styles.socialIcon}>📘</a>
            <a href="#" style={styles.socialIcon}>📷</a>
            <a href="#" style={styles.socialIcon}>💼</a>
          </div>
        </div>

        {/* Platform Links */}
        <div style={styles.linkSection}>
          <h4 style={styles.linkTitle}>Platform</h4>
          <ul style={styles.linkList}>
            <li><Link to="/staff" style={styles.link}>For Staff</Link></li>
            <li><Link to="/vendors" style={styles.link}>Vendor Portal</Link></li>
            <li><Link to="/inventory" style={styles.link}>Inventory Management</Link></li>
            <li><Link to="/payroll" style={styles.link}>Payroll Solutions</Link></li>
          </ul>
        </div>

        {/* Support Links */}
        <div style={styles.linkSection}>
          <h4 style={styles.linkTitle}>Support</h4>
          <ul style={styles.linkList}>
            <li><Link to="/help" style={styles.link}>Help Center</Link></li>
            <li><Link to="/contact" style={styles.link}>Contact Us</Link></li>
            <li><Link to="/privacy" style={styles.link}>Privacy Policy</Link></li>
            <li><Link to="/terms" style={styles.link}>Terms of Service</Link></li>
          </ul>
        </div>

        {/* Company Links */}
        <div style={styles.linkSection}>
          <h4 style={styles.linkTitle}>Company</h4>
          <ul style={styles.linkList}>
            <li><Link to="/about" style={styles.link}>About Margros</Link></li>
            <li><Link to="/careers" style={styles.link}>Careers</Link></li>
            <li><Link to="/blog" style={styles.link}>Blog</Link></li>
            <li><Link to="/partners" style={styles.link}>Partners</Link></li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div style={styles.bottomBar}>
        <div style={styles.bottomContainer}>
          <p style={styles.copyright}>
            © 2026 Margros India Private Limited. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

const styles = {
  footer: {
    background: '#020817',
    color: 'white',
    paddingTop: '4rem',
  },
  container: {
    maxWidth: '1400px',
    margin: '0 auto',
    padding: '0 2rem',
    display: 'grid',
    gridTemplateColumns: '2fr 1fr 1fr 1fr',
    gap: '3rem',
    paddingBottom: '3rem',
  },
  brandSection: {
    maxWidth: '300px',
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    marginBottom: '1rem',
  },
  logoIcon: {
    fontSize: '1.8rem',
  },
  logoText: {
    fontSize: '1.5rem',
    fontWeight: 'bold',
  },
  tagline: {
    fontSize: '0.875rem',
    color: 'rgba(255, 255, 255, 0.7)',
    lineHeight: 1.6,
    marginBottom: '1.5rem',
  },
  socialIcons: {
    display: 'flex',
    gap: '1rem',
  },
  socialIcon: {
    fontSize: '1.5rem',
    textDecoration: 'none',
    transition: 'transform 0.3s',
  },
  linkSection: {},
  linkTitle: {
    fontSize: '1rem',
    fontWeight: '700',
    marginBottom: '1rem',
  },
  linkList: {
    listStyle: 'none',
    padding: 0,
    margin: 0,
  },
  link: {
    color: 'rgba(255, 255, 255, 0.7)',
    textDecoration: 'none',
    fontSize: '0.875rem',
    display: 'block',
    marginBottom: '0.75rem',
    transition: 'color 0.3s',
  },
  bottomBar: {
    borderTop: '1px solid rgba(255, 255, 255, 0.1)',
    padding: '2rem 0',
  },
  bottomContainer: {
    maxWidth: '1400px',
    margin: '0 auto',
    padding: '0 2rem',
    textAlign: 'center',
  },
  copyright: {
    fontSize: '0.875rem',
    color: 'rgba(255, 255, 255, 0.5)',
  },
};

export default Footer;
