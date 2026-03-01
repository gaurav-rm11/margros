// src/components/home/Problems.jsx
const Problems = () => {
  const problems = [
    {
      icon: '❌',
      title: 'High Staff Turnover',
      description: 'Finding and keeping qualified staff is a constant struggle. Staff leave your kitchen flow every single week.',
    },
    {
      icon: '📦',
      title: 'Unreliable Vendors',
      description: 'Sourcing quality ingredients from local vendors is challenging when delivery times and quality fluctuate.',
    },
    {
      icon: '📋',
      title: 'Operational Chaos',
      description: 'Managing disparate systems and manual processes creates data errors, and unnecessary stress.',
    },
  ];

  return (
    <section style={styles.section}>
      <div style={styles.container}>
        <div style={styles.header}>
          <h2 style={styles.title}>Running a restaurant shouldn't feel chaotic</h2>
          <p style={styles.subtitle}>
            Overcome the daily hurdles of restaurant management with our integrated solutions
            designed for the Indian hospitality landscape.
          </p>
        </div>

        <div style={styles.grid}>
          {problems.map((problem, index) => (
            <div key={index} style={styles.card}>
              <div style={styles.iconContainer}>
                <span style={styles.icon}>{problem.icon}</span>
              </div>
              <h3 style={styles.cardTitle}>{problem.title}</h3>
              <p style={styles.cardDescription}>{problem.description}</p>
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
    background: '#FFFFFF',
  },
  container: {
    maxWidth: '1400px',
    margin: '0 auto',
  },
  header: {
    textAlign: 'center',
    marginBottom: '3rem',
    maxWidth: '800px',
    margin: '0 auto 3rem',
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
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '2rem',
  },
  card: {
    background: '#F9FAFB',
    padding: '2rem',
    borderRadius: '12px',
    textAlign: 'center',
  },
  iconContainer: {
    marginBottom: '1rem',
  },
  icon: {
    fontSize: '2.5rem',
  },
  cardTitle: {
    fontSize: '1.25rem',
    fontWeight: '700',
    color: '#020817',
    marginBottom: '0.75rem',
  },
  cardDescription: {
    fontSize: '0.95rem',
    color: '#6B7280',
    lineHeight: 1.6,
  },
};

export default Problems;
