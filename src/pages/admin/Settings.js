import React, { useState } from "react";
import "./Settings.css";

export default function AdminSettings() {
  const [passwordData, setPasswordData] = useState({
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [preferences, setPreferences] = useState({
    notifications: true,
    darkMode: false,
  });

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswordData((prev) => ({ ...prev, [name]: value }));
  };

  const handlePreferenceToggle = (e) => {
    const { name, checked } = e.target;
    setPreferences((prev) => ({ ...prev, [name]: checked }));
  };

  const updatePassword = () => {
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      return alert("❌ New passwords do not match!");
    }

    alert("✅ Password updated successfully!");
  };

  return (
    <div className="settings-container">
      <h2 className="settings-title">⚙️ Admin Settings</h2>

      <div className="settings-card">

        {/* SECTION 1: ACCOUNT SETTINGS */}
        <h4 className="section-title">Account Security</h4>
        <div className="form-group">
          <label>Old Password</label>
          <input
            type="password"
            name="oldPassword"
            value={passwordData.oldPassword}
            onChange={handlePasswordChange}
            placeholder="Enter old password"
          />
        </div>

        <div className="form-group">
          <label>New Password</label>
          <input
            type="password"
            name="newPassword"
            value={passwordData.newPassword}
            onChange={handlePasswordChange}
            placeholder="Enter new password"
          />
        </div>

        <div className="form-group">
          <label>Confirm New Password</label>
          <input
            type="password"
            name="confirmPassword"
            value={passwordData.confirmPassword}
            onChange={handlePasswordChange}
            placeholder="Re-type new password"
          />
        </div>

        <button className="btn btn-save" onClick={updatePassword}>
          🔐 Update Password
        </button>

       

        {/* SECTION 2: APP PREFERENCES */}
       
      </div>
    </div>
  );
}
