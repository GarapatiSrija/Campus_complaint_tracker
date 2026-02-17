/*import { useEffect, useState } from "react";
import { supabase } from "../supabase/client";
import { Navigate } from "react-router-dom";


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
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [loading, setLoading] = useState(true);

  async function fetchComplaints() {
    const { data, error } = await supabase
      .from("complaints")
      .select("*")
      .order("created_at", { ascending: false });

    if (!error && data) {
      setComplaints(data);
    }
    setLoading(false);
  }

  async function updateStatus(id: string, status: string) {
    await supabase
      .from("complaints")
      .update({ status })
      .eq("id", id);

    fetchComplaints();
  }

  useEffect(() => {
    fetchComplaints();
  }, []);

  if (loading) {
    return <p className="p-6">Loading complaints...</p>;
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Admin Dashboard</h1>

      <div className="overflow-x-auto">
        <table className="w-full border border-gray-300 text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="border p-2">ID</th>
              <th className="border p-2">Roll No</th>
              <th className="border p-2">Location</th>
              <th className="border p-2">Category</th>
              <th className="border p-2">Priority</th>
              <th className="border p-2">Status</th>
              <th className="border p-2">Action</th>
            </tr>
          </thead>

          <tbody>
            {complaints.map((c) => (
              <tr key={c.id}>
                <td className="border p-2">{c.id.slice(0, 6)}...</td>
                <td className="border p-2">{c.roll_number}</td>
                <td className="border p-2">
                  {c.location}
                  {c.room_number && ` - ${c.room_number}`}
                </td>
                <td className="border p-2">{c.category}</td>
                <td className="border p-2">{c.priority}</td>
                <td className="border p-2">{c.status}</td>
                <td className="border p-2">
                  <select
                    value={c.status}
                    onChange={(e) =>
                      updateStatus(c.id, e.target.value)
                    }
                    className="border px-2 py-1"
                  >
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
  );
}

export default AdminDashboard;
*/
import { useEffect, useState } from "react";
import { supabase } from "../supabase/client";
import { Navigate, useNavigate } from "react-router-dom";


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

  // 🔐 Protect admin route
  if (localStorage.getItem("admin_logged_in") !== "true") {
    return <Navigate to="/admin-login" />;
  }

  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [loading, setLoading] = useState(true);

  // ⭐ Stats state
  const [stats, setStats] = useState({
    total: 0,
    open: 0,
    progress: 0,
    resolved: 0,
  });
  const navigate = useNavigate();


  // ===== FETCH COMPLAINTS =====
  async function fetchComplaints() {
    const { data, error } = await supabase
      .from("complaints")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error(error);
      return;
    }

    if (data) {
      setComplaints(data);

      // ⭐ Calculate stats
      const total = data.length;
      const open = data.filter(c => c.status === "Open").length;
      const progress = data.filter(c => c.status === "In Progress").length;
      const resolved = data.filter(c => c.status === "Resolved").length;

      setStats({ total, open, progress, resolved });
    }

    setLoading(false);
  }

  // ===== UPDATE STATUS =====
  async function updateStatus(id: string, status: string) {
  await supabase
    .from("complaints")
    .update({
      status,
      updated_at: new Date().toISOString()
    })
    .eq("id", id);

  fetchComplaints();
}

 

  useEffect(() => {
    fetchComplaints();
  }, []);

  if (loading) {
    return <div className="page"><div className="card">Loading complaints...</div></div>;
  }
  function handleLogout() {
  localStorage.removeItem("admin_logged_in");
  navigate("/admin-login");
}

  return (
    <div className="page">
      <div className="card" style={{ maxWidth: "1200px" }}>
        <div style={{display:"flex", justifyContent:"space-between", alignItems:"center"}}>
  <h1>Admin Dashboard</h1>
  <button onClick={handleLogout}>Logout</button>
</div>


        {/* ===== STATS ===== */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "16px",
          marginBottom: "20px"
        }}>
          <div className="card" style={{ textAlign: "center" }}>
            <h3>Total</h3>
            <h2>{stats.total}</h2>
          </div>

          <div className="card" style={{ textAlign: "center" }}>
            <h3>Open</h3>
            <h2 style={{ color: "#f87171" }}>{stats.open}</h2>
          </div>

          <div className="card" style={{ textAlign: "center" }}>
            <h3>In Progress</h3>
            <h2 style={{ color: "#facc15" }}>{stats.progress}</h2>
          </div>

          <div className="card" style={{ textAlign: "center" }}>
            <h3>Resolved</h3>
            <h2 style={{ color: "#4ade80" }}>{stats.resolved}</h2>
          </div>
        </div>

        {/* ===== TABLE ===== */}
        <div className="overflow-x-auto">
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
                  <td>{c.id.slice(0,6)}...</td>
                  <td>{c.roll_number}</td>
                  <td>{c.location} {c.room_number && `- ${c.room_number}`}</td>
                  <td>{c.category}</td>
                  <td>{c.priority}</td>
                  <td>{c.status}</td>
                  <td>
                    <select
                      value={c.status}
                      onChange={(e) => updateStatus(c.id, e.target.value)}
                    >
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
