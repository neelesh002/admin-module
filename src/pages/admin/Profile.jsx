import React, { useState, useEffect } from "react";
import "./Profile.css";

export default function Profile() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("crm_user"));
    setUser(saved);
  }, []);

  if (!user) return <p>Loading...</p>;

  return (
    <div className="profile-page">
      <h2>Admin Profile</h2>
      <div className="profile-card">
        <p><strong>Name:</strong> Admin</p>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Role:</strong> {user.role}</p>
      </div>
    </div>
  );
}
