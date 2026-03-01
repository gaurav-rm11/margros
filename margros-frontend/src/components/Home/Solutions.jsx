// src/components/home/Solutions.jsx
import { Link } from 'react-router-dom';

const Solutions = () => {
  const solutions = [
    {
      icon: '👨‍🍳',
      title: 'Staffing',
      description: 'Verified profiles and instant hiring for your kitchen and service team.',
      link: '/staffing',
    },
    {
      icon: '📦',
      title: 'Vendors',
      description: 'Access to a vetted supplier chain for all your restaurant needs.',
      link: '/vendors',
    },
    {
      icon: '🚀',
      title: 'Customer Engine',
      description: 'Growth and loyalty tools to power your restaurants growth.',
      link: '/customer-engine',
    },
  ];

  return (
    <section style={styles.section}>
      <div style={styles.container}>
        <div style={styles.header}>
          <h2 style={styles.title}>Our Core Solutions</h2>
          <p style={styles.subtitle}>
            We've built a three-pillar ecosystem to bring stability, trust, and growth to your restaurant business.
          </p>
          <Link to="/features" style={styles.exploreLink}>
            Explore all features →
          </Link>
        </div>

        <div style={styles.grid}>
          {solutions.map((solution, index) => (
            <div key={index} style={styles.card}>
              <div style={styles.iconContainer}>
                <span style={styles.icon}>{solution.icon}</span>
              </div>
              <h3 style={styles.cardTitle}>{solution.title}</h3>
              <p style={styles.cardDescription}>{solution.description}</p>
              <div style={styles.cardBorder}></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const styles = {
  section: {
    padding: '5rem 2rem',
    background: '#F9FAFB',
  },
  container: {
    maxWidth: '1400px',
    margin: '0 auto',
  },
  header: {
    marginBottom: '3rem',
    maxWidth: '800px',
  },
  title: {
    fontSize: 'clamp(2rem, 4vw, 2.5rem)',
    fontWeight: '800',
    color: '#020817',
    marginBottom: '1rem',
  },
  subtitle: {
    fontSize: '1.125rem',
    color: '#6B7280',
    lineHeight: 1.7,
    marginBottom: '1.5rem',
  },
  exploreLink: {
    color: '#FF9B50',
    textDecoration: 'none',
    fontWeight: '600',
    fontSize: '1rem',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
    gap: '2rem',
  },
  card: {
    background: 'white',
    padding: '2.5rem',
    borderRadius: '16px',
    border: '2px solid transparent',
    transition: 'all 0.3s',
    position: 'relative',
    overflow: 'hidden',
  },
  iconContainer: {
    marginBottom: '1.5rem',
  },
  icon: {
    fontSize: '3rem',
  },
  cardTitle: {
    fontSize: '1.5rem',
    fontWeight: '700',
    color: '#020817',
    marginBottom: '0.75rem',
  },
  cardDescription: {
    fontSize: '0.95rem',
    color: '#6B7280',
    lineHeight: 1.6,
  },
  cardBorder: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '4px',
    background: '#FF9B50',
  },
};

export default Solutions;
