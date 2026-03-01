// src/components/home/Stats.jsx
const Stats = () => {
  const stats = [
    { number: '5,000+', label: 'Restaurants Onboarded' },
    { number: '50k+', label: 'Verified Workers' },
    { number: '1,200+', label: 'Local Vendors' },
    { number: '28', label: 'Cities Across India' },
  ];

  return (
    <section style={styles.stats}>
      <div style={styles.container}>
        {stats.map((stat, index) => (
          <div key={index} style={styles.statItem}>
            <div style={styles.statNumber}>{stat.number}</div>
            <div style={styles.statLabel}>{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
};

const styles = {
  stats: {
    background: '#0A1929',
    padding: '3rem 2rem',
  },
  container: {
    maxWidth: '1400px',
    margin: '0 auto',
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '3rem',
    textAlign: 'center',
  },
  statItem: {
    color: 'white',
  },
  statNumber: {
    fontSize: '2.5rem',
    fontWeight: '800',
    marginBottom: '0.5rem',
  },
  statLabel: {
    fontSize: '0.95rem',
    color: 'rgba(255, 255, 255, 0.8)',
  },
};

export default Stats;
