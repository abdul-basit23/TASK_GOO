import { useState } from "react";
import { login, signup } from "../api/auth";

export default function AuthForm({ onLoginSuccess }) {
  const [tab, setTab] = useState("login"); // "login" | "signup"
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!username || !password) {
      setError("Username and password are required.");
      return;
    }

    setLoading(true);
    try {
      if (tab === "signup") {
        await signup(username, password);
        setSuccess("Account created! Please login.");
        setTab("login");
        setUsername("");
        setPassword("");
      } else {
        const data = await login(username, password);
        localStorage.setItem("token", data.token);
        onLoginSuccess(data.token);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const switchTab = (newTab) => {
    setTab(newTab);
    setError("");
    setSuccess("");
    setUsername("");
    setPassword("");
  };

  return (
    <div className="card">
      <div className="logo">
        <div className="logo-icon">🔐</div>
        <div>
          <h1 className="logo-title">Go Auth</h1>
          <p className="logo-sub">Gin + GORM Backend</p>
        </div>
      </div>

      <div className="tabs">
        <button
          className={`tab ${tab === "login" ? "active" : ""}`}
          onClick={() => switchTab("login")}
        >
          Login
        </button>
        <button
          className={`tab ${tab === "signup" ? "active" : ""}`}
          onClick={() => switchTab("signup")}
        >
          Register
        </button>
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <form onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="username">Username</label>
          <input
            id="username"
            type="text"
            placeholder="Enter username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            autoComplete="off"
          />
        </div>

        <div className="field">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button className="btn btn-primary" type="submit" disabled={loading}>
          {loading ? "Please wait..." : tab === "login" ? "Login" : "Register"}
        </button>
      </form>
    </div>
  );
}
