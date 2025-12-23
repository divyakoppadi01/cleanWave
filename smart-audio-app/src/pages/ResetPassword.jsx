import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

const ResetPassword = () => {
  const { token } = useParams();
  const navigate = useNavigate();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleReset = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!password || !confirmPassword)
      return setError("All fields are required");

    if (password !== confirmPassword)
      return setError("Passwords do not match");

    try {
      const res = await fetch(
        `http://localhost:3002/api/auth/reset-password/${token}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ password })
        }
      );

      const data = await res.json();
      if (!res.ok) return setError(data.message);

      setSuccess("Password reset successful");
      setTimeout(() => navigate("/login"), 2000);

    } catch {
      setError("Server error");
    }
  };

  return (
    <div style={styles.container}>
      <form onSubmit={handleReset} style={styles.card}>
        <h2>Reset Password</h2>

        <input
          type="password"
          placeholder="New Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={styles.input}
        />

        <input
          type="password"
          placeholder="Confirm Password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          style={styles.input}
        />

        {error && <p style={{ color: "red" }}>{error}</p>}
        {success && <p style={{ color: "green" }}>{success}</p>}

        <button style={styles.btn}>Reset Password</button>
      </form>
    </div>
  );
};

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#f2f2f2"
  },
  card: {
    background: "#fff",
    padding: 30,
    width: "90%",
    maxWidth: 400,
    borderRadius: 10,
    textAlign: "center"
  },
  input: {
    width: "100%",
    padding: 12,
    margin: "10px 0",
    borderRadius: 6,
    border: "1px solid #ccc"
  },
  btn: {
    width: "100%",
    padding: 12,
    background: "#000",
    color: "#fff",
    border: "none",
    borderRadius: 6
  }
};

export default ResetPassword;

