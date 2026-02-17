import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  function handleLogin() {
    // ✅ HARD-CODED ADMIN CREDENTIALS
    if (username === "admin" && password === "admin@123") {
      localStorage.setItem("admin_logged_in", "true");
      navigate("/admin");
    } else {
      setError("Invalid credentials");
    }
  }
  
  return (
    <div className="page">
      <div className="card">
        <h2 className="text-xl font-bold mb-4 text-center">Admin Login</h2>

        {error && (
          <p className="text-red-400 mb-3 text-center">{error}</p>
        )}

        <input
          type="text"
          placeholder="Admin Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full p-2 mb-3 rounded bg-gray-700 border border-gray-600"
        />

        <input
          type="password"
          placeholder="Admin Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-2 mb-4 rounded bg-gray-700 border border-gray-600"
        />

        <button
          onClick={handleLogin}
          className="w-full bg-blue-600 hover:bg-blue-700 py-2 rounded font-semibold"
        >
          Login
        </button>
      </div>
    </div>
  );
}

export default AdminLogin;
