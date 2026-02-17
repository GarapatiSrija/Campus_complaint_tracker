import { useEffect, useState } from "react";
import { supabase } from "../supabase/client";
import { useSearchParams } from "react-router-dom";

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

  // 🔥 Reset success screen whenever page opens again
  useEffect(() => {
    setSuccessId(null);
  }, []);

  // 🔥 Auto-fill location from QR
  useEffect(() => {
    if (qrLocation) setLocation(qrLocation);
  }, [qrLocation]);

  // 🤖 Simple AI Category classifier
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

  // 🤖 Auto-update category while typing complaint
  useEffect(() => {
    if (complaint.trim() !== "") {
      setCategory(classifyCategory(complaint));
    }
  }, [complaint]);

  // 🚀 Submit complaint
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

    // show success screen
    setSuccessId(data.id);
  }

  // ✅ SUCCESS SCREEN
  if (successId) {
    return (
      <div className="page">
        <div className="card text-center">
          <h2 className="text-2xl mb-2">Complaint Submitted ✅</h2>
          <p>Your Complaint ID:</p>
          <h3 className="mt-2">{successId}</h3>
          <p className="mt-3">Save this ID to track status.</p>
        </div>
      </div>
    );
  }

  // 📝 FORM UI
  return (
    <div className="page">
      <div className="card">

        <h2>Submit a Complaint</h2>

        {/* Location */}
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

        {/* Room Number (only for blocks) */}
        {location.startsWith("Block") && (
          <>
            <label>Room Number</label>
            <input
              value={roomNumber}
              onChange={(e) => setRoomNumber(e.target.value)}
              placeholder="Ex: 2201"
            />
          </>
        )}

        {/* Roll Number */}
        <label>Roll Number</label>
        <input
          value={rollNumber}
          onChange={(e) => setRollNumber(e.target.value)}
          placeholder="21A51A1234"
        />

        {/* Complaint */}
        <label>Complaint Description</label>
        <textarea
          rows={3}
          value={complaint}
          onChange={(e) => setComplaint(e.target.value)}
        />

        {/* Category */}
        <label>Category (AI Suggested)</label>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option>Electrical</option>
          <option>Plumbing</option>
          <option>Cleanliness</option>
          <option>Infrastructure</option>
          <option>Others</option>
        </select>

        {/* Priority */}
        <label>Priority</label>
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>

        <button onClick={handleSubmit}>Submit Complaint</button>
      </div>
    </div>
  );
}

export default ComplaintForm;



