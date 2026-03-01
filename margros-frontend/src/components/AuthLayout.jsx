export default function AuthLayout({ children, title, subtitle }) {
  return (
    <div style={styles.container}>
      <div style={styles.left}>
        <h1 style={styles.brand}>RestoConnect</h1>
        <p style={styles.tagline}>
          Connecting Restaurants with Service Professionals
        </p>
      </div>

      <div style={styles.right}>
        <div style={styles.card}>
          <h2 style={styles.title}>{title}</h2>
          <p style={styles.subtitle}>{subtitle}</p>
          {children}
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    height: "100vh",
    fontFamily: "Inter, sans-serif",
    background: "#FFF8F0",
  },
  left: {
    flex: 1,
    background: "linear-gradient(135deg, #FF9B50, #FFB87A)",
    color: "white",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    padding: "60px",
  },
  brand: {
    fontSize: "40px",
    fontWeight: "700",
    marginBottom: "20px",
  },
  tagline: {
    fontSize: "18px",
    opacity: 0.9,
  },
  right: {
    flex: 1,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    width: "400px",
    background: "white",
    padding: "40px",
    borderRadius: "16px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
  },
  title: {
    marginBottom: "5px",
  },
  subtitle: {
    marginBottom: "30px",
    color: "#666",
  },
};
