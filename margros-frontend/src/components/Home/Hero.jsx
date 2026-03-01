import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

const Hero = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkScreen = () => {
      setIsMobile(window.innerWidth < 1024);
    };

    checkScreen(); // run once on mount
    window.addEventListener('resize', checkScreen);

    return () => window.removeEventListener('resize', checkScreen);
  }, []);

  return (
    <section style={styles.hero}>
      <div
        style={{
          ...styles.container,
          gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
          textAlign: isMobile ? 'center' : 'left',
        }}
      >
        {/* Left Content */}
        <div style={styles.content}>
          <div style={styles.badge}>
            ⚡ INDIA'S TRUSTED PLATFORM
          </div>

          <h1 style={styles.title}>
            India's Restaurant{' '}
            <span style={styles.highlight}>Workforce</span> & <br />
            Operations Network
          </h1>

          <p style={styles.description}>
            Hire verified staff. Secure trusted vendors. Stabilize your operations with India's dedicated restaurant network.
          </p>

          <div
            style={{
              ...styles.ctaButtons,
              flexDirection: isMobile ? 'column' : 'row',
              alignItems: isMobile ? 'center' : 'flex-start',
            }}
          >
            <Link to="/signup?type=restaurant" style={styles.primaryBtn}>
              👤 Hire Staff Now
            </Link>
            <Link to="/signup?type=worker" style={styles.secondaryBtn}>
              💼 Find Restaurant Jobs
            </Link>
          </div>

          <div
            style={{
              ...styles.trustBadge,
              justifyContent: isMobile ? 'center' : 'flex-start',
            }}
          >
            <div style={styles.avatars}>
              <div style={styles.avatar}>👨‍🍳</div>
              <div style={styles.avatar}>👩‍🍳</div>
              <div style={styles.avatar}>👨‍💼</div>
            </div>
            <span style={styles.trustText}>
              Joined by 10,000+ professionals
            </span>
          </div>
        </div>

        {/* Right Side Mock Dashboard */}
        <div style={styles.imageContainer}>
          <div style={styles.imagePlaceholder}>
            <div style={styles.mockCard}>
              <div style={styles.mockHeader}></div>
              <div style={styles.mockChart}></div>
              <div style={styles.mockFooter}>
                <div style={styles.notification}>
                  📋 14 New Applications
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const styles = {
  hero: {
    background: 'linear-gradient(to bottom, #FFF7F0 0%, #FFFFFF 100%)',
    padding: '4rem 2rem',
    minHeight: '90vh',
    display: 'flex',
    alignItems: 'center',
  },
  container: {
    maxWidth: '1400px',
    margin: '0 auto',
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '4rem',
    alignItems: 'center',
  },
  content: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
  },
  badge: {
    display: 'inline-block',
    alignSelf: 'flex-start',
    background: 'rgba(255, 155, 80, 0.1)',
    color: '#FF9B50',
    padding: '0.5rem 1rem',
    borderRadius: '50px',
    fontSize: '0.75rem',
    fontWeight: '700',
    letterSpacing: '0.05em',
  },
  title: {
    fontSize: 'clamp(2.5rem, 5vw, 3.5rem)',
    fontWeight: '800',
    color: '#020817',
    lineHeight: 1.2,
    margin: 0,
  },
  highlight: {
    color: '#FF9B50',
  },
  description: {
    fontSize: '1.125rem',
    color: '#6B7280',
    lineHeight: 1.7,
    margin: 0,
  },
  ctaButtons: {
    display: 'flex',
    gap: '1rem',
    marginTop: '1rem',
  },
  primaryBtn: {
    background: '#FF9B50',
    color: 'white',
    padding: '1rem 2rem',
    borderRadius: '8px',
    textDecoration: 'none',
    fontWeight: '600',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
  },
  secondaryBtn: {
    background: '#0a4817',
    color: 'white',
    padding: '1rem 2rem',
    borderRadius: '8px',
    textDecoration: 'none',
    fontWeight: '600',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
  },
  trustBadge: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    marginTop: '1rem',
  },
  avatars: {
    display: 'flex',
  },
  avatar: {
    width: '40px',
    height: '40px',
    borderRadius: '50%',
    background: '#E5E7EB',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: '-10px',
    border: '2px solid white',
    fontSize: '1.2rem',
  },
  trustText: {
    fontSize: '0.875rem',
    color: '#6B7280',
  },
  imageContainer: {
    position: 'relative',
  },
  imagePlaceholder: {
    background: 'linear-gradient(135deg, #F3F4F6, #E5E7EB)',
    borderRadius: '20px',
    padding: '2rem',
    boxShadow: '0 20px 60px rgba(0,0,0,0.1)',
  },
  mockCard: {
    background: 'white',
    borderRadius: '12px',
    padding: '1.5rem',
    boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
  },
  mockHeader: {
    height: '40px',
    background: '#F3F4F6',
    borderRadius: '8px',
    marginBottom: '1rem',
  },
  mockChart: {
    height: '200px',
    background: 'linear-gradient(to top, #0a4817 0%, #0a4817 60%, transparent 60%)',
    borderRadius: '8px',
    marginBottom: '1rem',
  },
  mockFooter: {
    position: 'relative',
  },
  notification: {
    background: '#FF9B50',
    color: 'white',
    padding: '0.75rem 1rem',
    borderRadius: '8px',
    fontSize: '0.875rem',
    fontWeight: '600',
    display: 'inline-block',
  },
};

export default Hero;
