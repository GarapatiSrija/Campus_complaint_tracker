import { useEffect, useState } from "react";
import { supabase } from "../supabase/client";
import { Link, useSearchParams } from "react-router-dom";

function ComplaintForm() {
  const [location, setLocation] = useState("");
  const [roomNumber, setRoomNumber] = useState("");
  const [rollNumber, setRollNumber] = useState("");
  const [complaint, setComplaint] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [category, setCategory] = useState("Others");
  const [successId, setSuccessId] = useState<string | null>(null);

  const [searchParams] = useSearchParams();
  const qrLocation = searchParams.get("location");

  useEffect(() => {
    setSuccessId(null);
  }, []);

  useEffect(() => {
    if (qrLocation) setLocation(qrLocation);
  }, [qrLocation]);

  function classifyCategory(text: string) {
    const t = text.toLowerCase();

    if (t.includes("fan") || t.includes("light") || t.includes("power"))
      return "Electrical";

    if (t.includes("water") || t.includes("leak") || t.includes("tap"))
      return "Plumbing";

    if (t.includes("dirty") || t.includes("clean") || t.includes("dust"))
      return "Cleanliness";

    if (t.includes("broken") || t.includes("chair") || t.includes("window"))
      return "Infrastructure";

    return "Others";
  }

  useEffect(() => {
    if (complaint.trim() !== "") {
      setCategory(classifyCategory(complaint));
    }
  }, [complaint]);

  async function handleSubmit() {
    if (!location || !rollNumber || !complaint) {
      alert("Please fill all required fields");
      return;
    }

    if (location.startsWith("Block") && !roomNumber) {
      alert("Room number required for block locations");
      return;
    }

    const { data, error } = await supabase
      .from("complaints")
      .insert({
        location,
        room_number: location.startsWith("Block") ? roomNumber : null,
        roll_number: rollNumber,
        description: complaint,
        category,
        priority,
        status: "Open",
      })
      .select()
      .single();

    if (error) {
      alert(error.message);
      return;
    }

    setSuccessId(data.id);
  }

  if (successId) {
    return (
      <div className="page">
        <div className="card success-panel">
          <div className="success-badge">✅</div>
          <h2>Complaint Submitted</h2>
          <p className="success-label">Your complaint ID</p>
          <div className="success-id">{successId}</div>
          <p className="muted-text">Please save this ID to track your complaint status later.</p>
          <div className="hero-actions compact-actions">
            <Link to="/track" className="primary-btn">
              Track Complaint
            </Link>
            <Link to="/" className="secondary-btn">
              Back Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="card form-card">
        <div className="section-heading">
          <p className="eyebrow">Campus support</p>
          <h2>Submit a Complaint</h2>
        </div>

        <div className="form-grid">
          <div className="field-group">
            <label>Location</label>
            <select
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              disabled={!!qrLocation}
            >
              <option value="">Select Location</option>
              <option>Block 1</option>
              <option>Block 2</option>
              <option>Block 3</option>
              <option>Block 5</option>
              <option>Cafeteria</option>
              <option>Auditorium</option>
              <option>IT Park</option>
              <option>TIIC Centre</option>
            </select>
          </div>

          {location.startsWith("Block") && (
            <div className="field-group">
              <label>Room Number</label>
              <input
                value={roomNumber}
                onChange={(e) => setRoomNumber(e.target.value)}
                placeholder="Ex: 2201"
              />
            </div>
          )}

          <div className="field-group">
            <label>Roll Number</label>
            <input
              value={rollNumber}
              onChange={(e) => setRollNumber(e.target.value)}
              placeholder="21A51A1234"
            />
          </div>

          <div className="field-group full-width">
            <label>Complaint Description</label>
            <textarea
              rows={4}
              value={complaint}
              onChange={(e) => setComplaint(e.target.value)}
              placeholder="Describe the issue clearly so the team can help quickly."
            />
          </div>

          <div className="field-group">
            <label>Category</label>
            <select value={category} onChange={(e) => setCategory(e.target.value)}>
              <option>Electrical</option>
              <option>Plumbing</option>
              <option>Cleanliness</option>
              <option>Infrastructure</option>
              <option>Others</option>
            </select>
          </div>

          <div className="field-group">
            <label>Priority</label>
            <select value={priority} onChange={(e) => setPriority(e.target.value)}>
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>
          </div>
        </div>

        <button className="primary-btn form-submit" onClick={handleSubmit}>
          Submit Complaint
        </button>
      </div>
    </div>
  );
}

export default ComplaintForm;

