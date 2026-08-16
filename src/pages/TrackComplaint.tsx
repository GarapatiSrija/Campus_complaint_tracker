import { useState } from "react";
import { supabase } from "../supabase/client";

function TrackComplaint() {
  const [rollNumber, setRollNumber] = useState("");
  const [complaintId, setComplaintId] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState("");

  async function handleTrack() {
    setError("");
    setResult(null);
    setLoading(true);

    const { data, error } = await supabase
      .from("complaints")
      .select("*")
      .eq("id", complaintId)
      .eq("roll_number", rollNumber)
      .single();

    setLoading(false);

    if (error || !data) {
      setError("No complaint found. Please check the complaint ID and roll number.");
    } else {
      setResult(data);
    }
  }

  const statusClass = result?.status
    ? result.status.toLowerCase().replace(/\s+/g, "-")
    : "";

  return (
    <div className="page">
      <div className="card form-card compact-width">
        <div className="section-heading centered">
          <p className="eyebrow">Track your report</p>
          <h2>Check Complaint Status</h2>
        </div>

        <div className="field-group">
          <label>Roll Number</label>
          <input
            type="text"
            placeholder="21A51A1234"
            value={rollNumber}
            onChange={(e) => setRollNumber(e.target.value)}
          />
        </div>

        <div className="field-group">
          <label>Complaint ID</label>
          <input
            type="text"
            placeholder="Enter complaint ID"
            value={complaintId}
            onChange={(e) => setComplaintId(e.target.value)}
          />
        </div>

        <button className="primary-btn form-submit" onClick={handleTrack}>
          {loading ? "Checking..." : "Track Complaint"}
        </button>

        {error && <p className="error-message">{error}</p>}

        {result && (
          <div className="result-panel">
            <div className="result-header">
              <h3>Complaint Status</h3>
              <span className={`status-chip ${statusClass}`}>{result.status}</span>
            </div>

            <div className="detail-grid">
              <div>
                <span>Location</span>
                <strong>{result.location}</strong>
              </div>
              {result.room_number && (
                <div>
                  <span>Room</span>
                  <strong>{result.room_number}</strong>
                </div>
              )}
              <div>
                <span>Category</span>
                <strong>{result.category}</strong>
              </div>
              <div>
                <span>Priority</span>
                <strong>{result.priority}</strong>
              </div>
            </div>

            <p className="muted-text small-gap">
              Last updated: {new Date(result.updated_at).toLocaleString()}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default TrackComplaint;

