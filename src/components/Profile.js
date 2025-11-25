import React, { useState, useEffect } from "react";
import "./Profile.css"; // ✅ External CSS added

export default function AdminProfile() {
  const [isEditing, setIsEditing] = useState(false);

  const [adminData, setAdminData] = useState({
    fullName: "CRM Administrator",
    email: "admin@crm.com",
    role: "Administrator",
    phone: "9876543210",
    lastLogin: "2025-01-20 14:22",
    createdAt: "2024-02-15",
    profileImage: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setAdminData((prev) => ({ ...prev, [name]: value }));
  };

  const handleEdit = () => setIsEditing(true);

  const handleSave = () => {
    setIsEditing(false);
    alert("✅ Admin profile updated!");
  };

  const handleProfilePicChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const previewURL = URL.createObjectURL(file);

    setAdminData((prev) => ({
      ...prev,
      profileImage: previewURL,
    }));
  };

  return (
    <div className="admin-profile-container">

      <h2 className="page-title">👤 Admin Profile</h2>

      <div className="profile-card shadow">

        {/* PROFILE PHOTO */}
        <div className="profile-photo-section">
          <img
            src={
              adminData.profileImage ||
              "https://cdn-icons-png.flaticon.com/512/3177/3177440.png"
            }
            className="profile-photo"
            alt="Admin"
          />
          {isEditing && (
            <input
              type="file"
              accept="image/*"
              className="form-control mt-2"
              onChange={handleProfilePicChange}
            />
          )}
        </div>

        {/* FORM DETAILS */}
        <div className="profile-details">

          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              name="fullName"
              value={adminData.fullName}
              onChange={handleChange}
              disabled={!isEditing}
            />
          </div>

          <div className="form-group">
            <label>Email (Read Only)</label>
            <input type="email" value={adminData.email} disabled />
          </div>

          <div className="form-group">
            <label>Role</label>
            <input type="text" value={adminData.role} disabled />
          </div>

          <div className="form-group">
            <label>Phone Number</label>
            <input
              type="text"
              name="phone"
              value={adminData.phone}
              onChange={handleChange}
              disabled={!isEditing}
            />
          </div>

          <div className="form-group">
            <label>Account Created</label>
            <input type="text" value={adminData.createdAt} disabled />
          </div>

          <div className="form-group">
            <label>Last Login</label>
            <input type="text" value={adminData.lastLogin} disabled />
          </div>
        </div>

        {/* ACTION BUTTONS */}
        <div className="action-buttons">
          <button
            className="btn btn-edit"
            onClick={handleEdit}
            disabled={isEditing}
          >
            ✏️ Edit Profile
          </button>

          <button
            className="btn btn-save"
            disabled={!isEditing}
            onClick={handleSave}
          >
            💾 Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}
