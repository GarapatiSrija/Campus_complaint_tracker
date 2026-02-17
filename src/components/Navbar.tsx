/*import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-gray-900 text-white px-6 py-3 flex justify-between items-center">
      <h1 className="text-lg font-semibold">
        Campus Complaint Tracker
      </h1>

      <div className="space-x-4">
        <Link to="/" className="hover:text-blue-400">Home</Link>
        <Link to="/complaint" className="hover:text-blue-400">Submit</Link>
        <Link to="/track" className="hover:text-blue-400">Track</Link>
        <Link to="/admin" className="hover:text-blue-400">Admin</Link>
      </div>
    </nav>
  );
}

export default Navbar; */
import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const { pathname } = useLocation();

  const linkClass = (path: string) =>
    `px-3 py-1 rounded-md transition ${
      pathname === path
        ? "text-white bg-blue-600"
        : "text-blue-300 hover:text-white"
    }`;

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <span className="navbar-title">Campus Complaint Tracker</span>
      </div>

      <div className="navbar-right">
        <Link to="/" className={linkClass("/")}>Home</Link>
        <Link to="/submit" className={linkClass("/submit")}>Submit</Link>
        <Link to="/track" className={linkClass("/track")}>Track</Link>
        <Link to="/admin-login" className={linkClass("/admin-login")}>Admin</Link>
      </div>
    </nav>
  );
}

export default Navbar;
