import { useState } from "react";
import { supabase } from "../api/supabaseClient";
import AuthLayout from "../components/AuthLayout";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setLoading(true);

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    setLoading(false);

    if (error) {
      alert(error.message);
      return;
    }

    navigate("/home");
  };

  return (
    <AuthLayout
      title="Welcome Back"
      subtitle="Login to continue your journey"
    >
      <input
        style={styles.input}
        type="email"
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        style={styles.input}
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button style={styles.button} onClick={handleLogin}>
        {loading ? "Logging in..." : "Login"}
      </button>
    </AuthLayout>
  );
}

const styles = {
  input: {
    width: "100%",
    padding: "12px",
    marginBottom: "15px",
    borderRadius: "8px",
    border: "1px solid #ddd",
    fontSize: "14px",
  },
  button: {
    width: "100%",
    padding: "12px",
    background: "#FF9B50",
    border: "none",
    color: "white",
    borderRadius: "8px",
    fontWeight: "600",
    cursor: "pointer",
  },
};
