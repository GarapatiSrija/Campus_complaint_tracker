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
      setError("No complaint found. Please check details.");
    } else {
      setResult(data);
    }
  }

  return (
    <div className="page">
      <div className="card">

        <h2 className="text-xl font-semibold mb-4 text-center">
          Track Complaint
        </h2>

        <input
          type="text"
          placeholder="Roll Number"
          value={rollNumber}
          onChange={(e) => setRollNumber(e.target.value)}
          className="w-full border px-3 py-2 rounded mb-3"
        />

        <input
          type="text"
          placeholder="Complaint ID"
          value={complaintId}
          onChange={(e) => setComplaintId(e.target.value)}
          className="w-full border px-3 py-2 rounded mb-4"
        />

        <button
          onClick={handleTrack}
          className="w-full bg-blue-600 text-white py-2 rounded"
        >
          {loading ? "Checking..." : "Track"}
        </button>

        {error && (
          <p className="text-red-400 mt-4">{error}</p>
        )}

        {result && (
          <div className="mt-6 p-4 bg-gray-800 rounded-lg">
            <h3 className="text-lg font-semibold mb-2">Complaint Status</h3>

            <p><b>Location:</b> {result.location}</p>
            {result.room_number && <p><b>Room:</b> {result.room_number}</p>}
            <p><b>Category:</b> {result.category}</p>
            <p><b>Priority:</b> {result.priority}</p>

            <p className={`mt-2 font-bold
              ${result.status === "Open" && "text-red-400"}
              ${result.status === "In Progress" && "text-yellow-400"}
              ${result.status === "Resolved" && "text-green-400"}
            `}>
              Status: {result.status}
            </p>

            {/* ⭐ NEW FEATURE */}
            <p className="mt-2 text-sm text-gray-300">
              Last Updated: {new Date(result.updated_at).toLocaleString()}
            </p>

          </div>
        )}

      </div>
    </div>
  );
}

export default TrackComplaint;

