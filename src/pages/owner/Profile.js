import React, { useState } from "react";


export default function Profile() {
  const [formData, setFormData] = useState({
    owner: "John Doe",
    salon: "Elite Salon & Spa",
    service: "Haircut",
    address: "123 Main Street, New Delhi",
    email: "elitesalon@gmail.com",
    phone: "+91 98765 43210",
  });

  const [isEditing, setIsEditing] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    setIsEditing(false);
    alert("✅ Profile details saved successfully!");
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  return (
    <div className="profile-page">
      <h2 className="profile-title">👤 Owner Profile</h2>

      <div className="profile-container">
        <div className="form-grid">
          <div className="form-group">
            <label>Owner Name</label>
            <input
              type="text"
              name="owner"
              value={formData.owner}
              onChange={handleChange}
              disabled={!isEditing}
            />
          </div>

          <div className="form-group">
            <label>Salon Name</label>
            <input
              type="text"
              name="salon"
              value={formData.salon}
              onChange={handleChange}
              disabled={!isEditing}
            />
          </div>

          <div className="form-group">
            <label>Service</label>
            <select
              name="service"
              value={formData.service}
              onChange={handleChange}
              disabled={!isEditing}
            >
              <option value="Haircut">Haircut</option>
              <option value="Hair Coloring">Hair Coloring</option>
              <option value="Facial">Facial</option>
              <option value="Spa">Spa</option>
              <option value="Manicure">Manicure</option>
              <option value="Pedicure">Pedicure</option>
            </select>
          </div>

          <div className="form-group">
            <label>Address</label>
            <input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleChange}
              disabled={!isEditing}
            />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              disabled={!isEditing}
            />
          </div>

          <div className="form-group">
            <label>Phone</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              disabled={!isEditing}
            />
          </div>
        </div>

        <div className="button-row">
          <button
            className="btn-outline edit-btn"
            onClick={handleEdit}
            disabled={isEditing}
          >
            ✏️ Edit
          </button>

          <button
            className="btn-primary save-btn"
            onClick={handleSave}
            disabled={!isEditing}
          >
            💾 Save
          </button>
        </div>
      </div>
    </div>
  );
}
