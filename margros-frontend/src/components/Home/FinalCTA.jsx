// src/components/home/FinalCTA.jsx
import { Link } from 'react-router-dom';

const FinalCTA = () => {
  return (
    <section style={styles.section}>
      <div style={styles.container}>
        <h2 style={styles.title}>Stabilize Your Operations Today</h2>
        <p style={styles.description}>
          Join the fastest-growing restaurant network in India. Stop managing chaos
          and start scaling your culinary vision.
        </p>
        <div style={styles.buttons}>
          <Link to="/signup" style={styles.primaryBtn}>
            Get Started Free
          </Link>
          <Link to="/demo" style={styles.secondaryBtn}>
            Book a Demo
          </Link>
        </div>
      </div>
    </section>
  );
};

const styles = {
  section: {
    background: '#0A1929',
    padding: '5rem 2rem',
    textAlign: 'center',
  },
  container: {
    maxWidth: '800px',
    margin: '0 auto',
  },
  title: {
    fontSize: 'clamp(2rem, 4vw, 3rem)',
    fontWeight: '800',
    color: 'white',
    marginBottom: '1rem',
  },
  description: {
    fontSize: '1.125rem',
    color: 'rgba(255, 255, 255, 0.8)',
    lineHeight: 1.7,
    marginBottom: '2.5rem',
  },
  buttons: {
    display: 'flex',
    gap: '1rem',
    justifyContent: 'center',
    flexWrap: 'wrap',
  },
  primaryBtn: {
    background: '#FF9B50',
    color: 'white',
    padding: '1rem 2.5rem',
    borderRadius: '8px',
    textDecoration: 'none',
    fontWeight: '600',
    fontSize: '1rem',
    transition: 'all 0.3s',
  },
  secondaryBtn: {
    background: 'transparent',
    color: 'white',
    padding: '1rem 2.5rem',
    borderRadius: '8px',
    textDecoration: 'none',
    fontWeight: '600',
    fontSize: '1rem',
    border: '2px solid rgba(255, 255, 255, 0.3)',
    transition: 'all 0.3s',
  },
};

export default FinalCTA;
