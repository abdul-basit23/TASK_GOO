import { useEffect, useState } from "react";
import { getProfile, addNumbers } from "../api/auth";

export default function Profile({ token, onLogout }) {
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");

  // Add numbers state
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [result, setResult] = useState(null);
  const [addError, setAddError] = useState("");
  const [addLoading, setAddLoading] = useState(false);

  useEffect(() => {
    getProfile(token)
      .then((data) => setUser(data.user))
      .catch((err) => setError(err.message));
  }, [token]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    onLogout();
  };

 const handleAdd = async (e) => {
  e.preventDefault();
  setAddError("");
  setResult(null);

  const n1 = parseInt(num1);
  const n2 = parseInt(num2);

  // ← ADD THIS CHECK
  if (isNaN(n1) || isNaN(n2)) {
    setAddError("Please enter valid numbers.");
    return;
  }

  setAddLoading(true);
  try {
    const data = await addNumbers(token, n1, n2);
    setResult(data.data);
  } catch (err) {
    setAddError(err.message);
  } finally {
    setAddLoading(false);
  }
};

  if (error) {
    return (
      <div className="card">
        <div className="alert alert-error">{error}</div>
        <button className="btn btn-secondary" onClick={handleLogout}>Back to Login</button>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="card" style={{ textAlign: "center" }}>
        <p style={{ color: "#6b7280" }}>Loading profile...</p>
      </div>
    );
  }

  const initials = user.username?.charAt(0).toUpperCase() || "U";
  const joinedDate = user.CreatedAt
    ? new Date(user.CreatedAt).toLocaleDateString()
    : "—";

  return (
    <div className="card">
      {/* Profile Header */}
      <div className="profile-header">
        <div className="avatar">{initials}</div>
        <h2 className="profile-name">{user.username}</h2>
        <p className="profile-sub">Authenticated User</p>
      </div>

      {/* User Info */}
      <div className="info-list">
        <div className="info-row">
          <span className="info-key">User ID</span>
          <span className="info-val">#{user.id}</span>
        </div>
        <div className="info-row">
          <span className="info-key">Username</span>
          <span className="info-val">{user.username}</span>
        </div>
        <div className="info-row">
          <span className="info-key">Joined</span>
          <span className="info-val">{joinedDate}</span>
        </div>
        <div className="info-row">
          <span className="info-key">Token Status</span>
          <span className="info-val status-active">● Active</span>
        </div>
      </div>

      {/* ← ADD NUMBERS SECTION */}
      <div className="add-section">
        <h3 className="add-title">Add Numbers</h3>
        {addError && <div className="alert alert-error">{addError}</div>}
        {result !== null && (
          <div className="alert alert-success">
            Result: <strong>{result}</strong>
          </div>
        )}
        <form onSubmit={handleAdd} style={{ display: "flex", gap: "8px", alignItems: "flex-end" }}>
          <div className="field" style={{ flex: 1, marginBottom: 0 }}>
            <label>Num 1</label>
            <input
              type="number"
              placeholder="e.g. 5"
              value={num1}
              onChange={(e) => setNum1(e.target.value)}
            />
          </div>
          <div className="field" style={{ flex: 1, marginBottom: 0 }}>
            <label>Num 2</label>
            <input
              type="number"
              placeholder="e.g. 3"
              value={num2}
              onChange={(e) => setNum2(e.target.value)}
            />
          </div>
          <button
            className="btn btn-primary"
            type="submit"
            disabled={addLoading}
            style={{ width: "auto", padding: "9px 20px" }}
          >
            {addLoading ? "..." : "Add"}
          </button>
        </form>
      </div>

      {/* Token */}
      <div className="token-box">
        <p className="token-label">JWT Token</p>
        <p className="token-value">{token}</p>
      </div>

      <button className="btn btn-secondary" onClick={handleLogout}>Logout</button>
    </div>
  );
}