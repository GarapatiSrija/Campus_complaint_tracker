function Home() {
  return (
    <div className="page">
      <div className="card">
        <h2 className="text-2xl font-bold mb-4">
          Welcome to Campus Complaint Tracker
        </h2>

        <p className="text-gray-600 mb-4">
          A centralized platform for students to report campus issues
          and track their resolution status in real time.
        </p>

        <ul className="text-left list-disc pl-6 text-gray-700 space-y-2">
          <li>Submit complaints without login</li>
          <li>Track status using Complaint ID</li>
          <li>Quick QR-based complaint submission</li>
          <li>Admin-managed resolution workflow</li>
        </ul>
      </div>
    </div>
  );
}

export default Home;
