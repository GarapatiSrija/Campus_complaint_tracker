import { Link } from "react-router-dom";

const features = [
  {
    title: "Fast issue reporting",
    text: "Students can submit complaints in a few simple steps without any login friction.",
    icon: "⚡",
  },
  {
    title: "Live tracking",
    text: "Use your complaint ID to follow progress and stay informed about updates.",
    icon: "📍",
  },
  {
    title: "QR-ready workflow",
    text: "Quickly submit complaints from specific campus locations using QR-assisted access.",
    icon: "📷",
  },
  {
    title: "Admin management",
    text: "Campus staff can review, assign priorities, and update statuses from one dashboard.",
    icon: "🛠️",
  },
];

function Home() {
  return (
    <div className="page">
      <div className="container">
        <section className="hero-panel card">
          <div className="hero-copy">
            <p className="eyebrow">Campus support made simple</p>
            <h1>Report campus issues faster and track them with confidence.</h1>
            <p className="lead">
              Conveniently raise concerns about facilities, cleanliness, infrastructure,
              and more. Keep students informed and help the campus team resolve issues quickly.
            </p>

            <div className="hero-actions">
              <Link to="/complaint" className="primary-btn">
                Submit Complaint
              </Link>
              <Link to="/track" className="secondary-btn">
                Track Status
              </Link>
            </div>

            <div className="mini-stats">
              <div>
                <strong>24/7</strong>
                <span>Student access</span>
              </div>
              <div>
                <strong>Live</strong>
                <span>Status updates</span>
              </div>
              <div>
                <strong>QR</strong>
                <span>Location reports</span>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-card">
              <span className="status-pill success">Resolved</span>
              <h3>Complaint overview</h3>
              <ul>
                <li>Electrical fault in Block 3</li>
                <li>Priority: High</li>
                <li>Updated 10 minutes ago</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="features-section">
          <div className="section-title">
            <p className="eyebrow">Why this platform works</p>
            <h2>Everything students need in one place</h2>
          </div>

          <div className="feature-grid">
            {features.map((feature) => (
              <div key={feature.title} className="feature-card">
                <div className="feature-icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export default Home;
