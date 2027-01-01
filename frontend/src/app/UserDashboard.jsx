import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getFavorites } from "../api/favoriteApi";
import "./Dashboard.css";

function UserDashboard() {
  const user = JSON.parse(localStorage.getItem("user") || "null");
  const [count, setCount] = useState(0);
  const [error, setError] = useState("");

  useEffect(() => {
    getFavorites()
      .then((response) => setCount(response.data.length))
      .catch(() => setError("Failed to load favorites."));
  }, []);

  return (
    <div className="dashboard">
      <h1>Customer Dashboard</h1>
      <h2>Welcome, {user.name}!</h2>

      <div className="dashboard-card">
        <h3>My Profile</h3>
        <p>Name: {user.name}</p>
        <p>Email: {user.email}</p>
        <p>Role: {user.role}</p>
      </div>

      <div className="dashboard-card">
        <h3>My Favorites</h3>
        {error ? <p>{error}</p> : <p>Saved Cars: {count}</p>}
        <Link to="/favorites">View Favorites</Link>
      </div>

      <Link to="/store">Browse Cars</Link>
    </div>
  );
}

export default UserDashboard;
