import { useState } from "react";
import { supabase } from "../api/supabaseClient";
import { useNavigate } from "react-router-dom";

export default function CreateProfile() {
  const navigate = useNavigate();
  const [fullName, setFullName] = useState("");
  const [userType, setUserType] = useState("service_provider");

  const handleSave = async () => {
    const { data: userData } = await supabase.auth.getUser();

    await supabase
      .from("profiles")
      .update({
        full_name: fullName,
        user_type: userType,
      })
      .eq("id", userData.user.id);

    navigate("/home");
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2>Complete Your Profile</h2>

        <input
          style={styles.input}
          placeholder="Full Name"
          onChange={(e) => setFullName(e.target.value)}
        />

        <select
          style={styles.input}
          onChange={(e) => setUserType(e.target.value)}
        >
          <option value="service_provider">Service Provider</option>
          <option value="restaurant_owner">Restaurant Owner</option>
        </select>

        <button style={styles.button} onClick={handleSave}>
          Continue
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#FFF8F0",
  },
  card: {
    width: "400px",
    background: "white",
    padding: "40px",
    borderRadius: "16px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
  },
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
