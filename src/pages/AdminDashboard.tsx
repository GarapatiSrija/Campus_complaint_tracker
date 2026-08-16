import { useEffect, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { supabase } from "../supabase/client";

type Complaint = {
  id: string;
  roll_number: string;
  location: string;
  room_number: string | null;
  description: string;
  category: string;
  priority: string;
  status: string;
  created_at: string;
};

function AdminDashboard() {
  if (localStorage.getItem("admin_logged_in") !== "true") {
    return <Navigate to="/admin-login" />;
  }

  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    total: 0,
    open: 0,
    progress: 0,
    resolved: 0,
  });
  const navigate = useNavigate();

  async function fetchComplaints() {
    const { data, error } = await supabase
      .from("complaints")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error(error);
      setLoading(false);
      return;
    }

    if (data) {
      setComplaints(data);
      setStats({
        total: data.length,
        open: data.filter((c) => c.status === "Open").length,
        progress: data.filter((c) => c.status === "In Progress").length,
        resolved: data.filter((c) => c.status === "Resolved").length,
      });
    }

    setLoading(false);
  }

  async function updateStatus(id: string, status: string) {
    await supabase
      .from("complaints")
      .update({
        status,
        updated_at: new Date().toISOString(),
      })
      .eq("id", id);

    fetchComplaints();
  }

  function handleLogout() {
    localStorage.removeItem("admin_logged_in");
    navigate("/admin-login");
  }

  useEffect(() => {
    fetchComplaints();
  }, []);

  if (loading) {
    return (
      <div className="page">
        <div className="card form-card compact-width">
          <p className="muted-text">Loading complaints...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page admin-page">
      <div className="card dashboard-panel">
        <div className="dashboard-header">
          <div>
            <p className="eyebrow">Operations overview</p>
            <h1>Admin Dashboard</h1>
          </div>
          <button className="secondary-btn dark" onClick={handleLogout}>
            Logout
          </button>
        </div>

        <div className="stat-grid">
          <div className="stat-card">
            <span>Total</span>
            <strong>{stats.total}</strong>
          </div>
          <div className="stat-card danger">
            <span>Open</span>
            <strong>{stats.open}</strong>
          </div>
          <div className="stat-card warning">
            <span>In Progress</span>
            <strong>{stats.progress}</strong>
          </div>
          <div className="stat-card success">
            <span>Resolved</span>
            <strong>{stats.resolved}</strong>
          </div>
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Roll No</th>
                <th>Location</th>
                <th>Category</th>
                <th>Priority</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {complaints.map((c) => (
                <tr key={c.id}>
                  <td>{c.id.slice(0, 6)}...</td>
                  <td>{c.roll_number}</td>
                  <td>
                    {c.location}
                    {c.room_number ? ` - ${c.room_number}` : ""}
                  </td>
                  <td>{c.category}</td>
                  <td>{c.priority}</td>
                  <td>
                    <span className={`status-chip ${c.status.toLowerCase().replace(/\s+/g, "-")}`}>
                      {c.status}
                    </span>
                  </td>
                  <td>
                    <select value={c.status} onChange={(e) => updateStatus(c.id, e.target.value)}>
                      <option>Open</option>
                      <option>In Progress</option>
                      <option>Resolved</option>
                      <option>Rejected</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
