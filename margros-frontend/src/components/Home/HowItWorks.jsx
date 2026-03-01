// src/components/home/HowItWorks.jsx
const HowItWorks = () => {
  const steps = [
    { number: '1', title: 'Sign Up', description: 'Create your business profile in minutes.' },
    { number: '2', title: 'Verify', description: 'Complete a quick KYC for platform security.' },
    { number: '3', title: 'Post Requirements', description: 'List job roles or vendor needs.' },
    { number: '4', title: 'Connect', description: 'Interview staff or compare vendor quotes.' },
    { number: '5', title: 'Manage', description: 'Handle sign-in and supply orders in one app.' },
  ];

  return (
    <section style={styles.section}>
      <div style={styles.container}>
        <div style={styles.header}>
          <h2 style={styles.title}>How Margros Works for Restaurants</h2>
        </div>

        <div style={styles.stepsContainer}>
          {steps.map((step, index) => (
            <div key={index} style={styles.step}>
              <div style={styles.circle}>
                <div style={styles.circleInner}>
                  <span style={styles.circleIcon}>
                    {index === 0 && '📝'}
                    {index === 1 && '📍'}
                    {index === 2 && '📋'}
                    {index === 3 && '📍'}
                    {index === 4 && '✓'}
                  </span>
                </div>
              </div>
              <h3 style={styles.stepTitle}>{step.title}</h3>
              <p style={styles.stepDescription}>{step.description}</p>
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
    background: 'white',
  },
  container: {
    maxWidth: '1400px',
    margin: '0 auto',
  },
  header: {
    textAlign: 'center',
    marginBottom: '4rem',
  },
  title: {
    fontSize: 'clamp(2rem, 4vw, 2.5rem)',
    fontWeight: '800',
    color: '#020817',
  },
  stepsContainer: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
    gap: '3rem',
    maxWidth: '1200px',
    margin: '0 auto',
  },
  step: {
    textAlign: 'center',
  },
  circle: {
    width: '80px',
    height: '80px',
    margin: '0 auto 1.5rem',
    borderRadius: '50%',
    border: '3px solid #F3F4F6',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  circleInner: {
    width: '64px',
    height: '64px',
    borderRadius: '50%',
    background: '#FF9B50',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  circleIcon: {
    fontSize: '2rem',
  },
  stepTitle: {
    fontSize: '1.125rem',
    fontWeight: '700',
    color: '#020817',
    marginBottom: '0.5rem',
  },
  stepDescription: {
    fontSize: '0.875rem',
    color: '#6B7280',
    lineHeight: 1.6,
  },
};

export default HowItWorks;
