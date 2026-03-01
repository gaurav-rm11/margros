import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("admin_token");

  useEffect(() => {
    if (!token) {
      navigate("/admin/login");
      return;
    }

    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await axios.get(
        "http://localhost:3000/api/admin/dashboard/stats",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setStats(res.data.stats);
    } catch (err) {
      console.error(err);
      localStorage.removeItem("admin_token");
      navigate("/admin/login");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("admin_token");
    navigate("/admin/login");
  };

  if (loading) return <h2 style={{ padding: "40px" }}>Loading...</h2>;

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2>Admin Dashboard</h2>
        <button onClick={handleLogout} style={styles.logout}>
          Logout
        </button>
      </div>

      <div style={styles.grid}>
        <StatCard title="Restaurants" value={stats?.restaurants} />
        <StatCard title="Providers" value={stats?.providers} />
        <StatCard title="Jobs" value={stats?.jobs} />
        <StatCard title="Applications" value={stats?.applications} />
      </div>
    </div>
  );
}

function StatCard({ title, value }) {
  return (
    <div style={styles.card}>
      <h3>{title}</h3>
      <p style={styles.number}>{value}</p>
    </div>
  );
}

const styles = {
  container: {
    padding: "40px",
    backgroundColor: "#0f172a",
    minHeight: "100vh",
    color: "#fff"
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "30px"
  },
  logout: {
    padding: "8px 16px",
    backgroundColor: "#ef4444",
    border: "none",
    borderRadius: "6px",
    color: "#fff",
    cursor: "pointer"
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "20px"
  },
  card: {
    padding: "20px",
    backgroundColor: "#1e293b",
    borderRadius: "12px",
    textAlign: "center"
  },
  number: {
    fontSize: "28px",
    fontWeight: "bold",
    marginTop: "10px"
  }
};
