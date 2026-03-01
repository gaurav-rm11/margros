import { useState } from "react";
import { supabase } from "../api/supabaseClient";
import AuthLayout from "../components/AuthLayout";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = async () => {
    const { error } = await supabase.auth.signUp({
      email,
      password,
    });

    if (error) {
      alert(error.message);
      return;
    }

    navigate("/create-profile");
  };

  return (
    <AuthLayout
      title="Create Account"
      subtitle="Join the professional restaurant network"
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

      <button style={styles.button} onClick={handleSignup}>
        Sign Up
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
