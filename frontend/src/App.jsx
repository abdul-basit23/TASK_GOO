// src/App.jsx

import { useState } from "react";
import AuthForm from "./components/AuthForm";
import Profile from "./components/Profile";
import Posts from "./components/Posts";
import "./App.css";

export default function App() {
  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const [page, setPage] = useState("profile"); // "profile" | "posts"

  if (!token) {
    return (
      <div className="app">
        <AuthForm onLoginSuccess={(t) => setToken(t)} />
      </div>
    );
  }

  return (
    <div className="app">
      <div style={{ width: "100%", maxWidth: "400px" }}>
        {/* Nav */}
        <div className="tabs" style={{ marginBottom: "1rem" }}>
          <button
            className={`tab ${page === "profile" ? "active" : ""}`}
            onClick={() => setPage("profile")}
          >
            Profile
          </button>
          <button
            className={`tab ${page === "posts" ? "active" : ""}`}
            onClick={() => setPage("posts")}
          >
            Posts
          </button>
        </div>

        {/* Page */}
        {page === "profile" ? (
          <Profile token={token} onLogout={() => setToken("")} />
        ) : (
          <Posts token={token} />
        )}
      </div>
    </div>
  );
}
