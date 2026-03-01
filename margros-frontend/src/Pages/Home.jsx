export default function Home() {
  return (
    <div style={styles.container}>
      <div style={styles.sidebar}>Sidebar</div>
      <div style={styles.feed}>Feed</div>
      <div style={styles.right}>Suggestions</div>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    height: "100vh",
    background: "#F9F9F9",
  },
  sidebar: {
    width: "250px",
    background: "white",
    padding: "20px",
  },
  feed: {
    flex: 1,
    padding: "30px",
  },
  right: {
    width: "300px",
    background: "white",
    padding: "20px",
  },
};
