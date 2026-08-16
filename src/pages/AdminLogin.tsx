import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  function handleLogin() {
    if (username === "admin" && password === "admin@123") {
      localStorage.setItem("admin_logged_in", "true");
      navigate("/admin");
    } else {
      setError("Invalid credentials. Please try again.");
    }
  }

  return (
    <div className="page">
      <div className="card form-card compact-width">
        <div className="section-heading centered">
          <p className="eyebrow">Admin access</p>
          <h2>Campus Admin Login</h2>
        </div>

        {error && <p className="error-message">{error}</p>}

        <div className="field-group">
          <label>Username</label>
          <input
            type="text"
            placeholder="Admin Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>

        <div className="field-group">
          <label>Password</label>
          <input
            type="password"
            placeholder="Admin Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button className="primary-btn form-submit" onClick={handleLogin}>
          Login to Dashboard
        </button>
      </div>
    </div>
  );
}

export default AdminLogin;
