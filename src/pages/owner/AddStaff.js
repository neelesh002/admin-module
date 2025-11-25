import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

export default function AddStaff() {
  const [formData, setFormData] = useState({
    staffName: "",
    email: "",
    phone: "",
    role: "",
    branch: "",
    workingHours: "",
    shiftStart: "",
    shiftEnd: "",
    leaves: "",
    joiningDate: "",
  });

  const [errors, setErrors] = useState({});

  const onlyLetters = /^[A-Za-z\s]+$/;
  const onlyNumbers = /^[0-9]+$/;
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const validateField = (name, value) => {
    let errorMsg = "";

    switch (name) {
      case "staffName":
        if (!value.trim()) errorMsg = "Staff name is required.";
        else if (!onlyLetters.test(value))
          errorMsg = "Only letters allowed (A–Z, a–z).";
        break;

      case "email":
        if (!value.trim()) errorMsg = "Email is required.";
        else if (!emailPattern.test(value))
          errorMsg = "Enter a valid email address.";
        break;

      case "phone":
        if (!value.trim()) errorMsg = "Phone is required.";
        else if (!onlyNumbers.test(value))
          errorMsg = "Phone must contain only digits.";
        else if (value.length !== 10)
          errorMsg = "Phone number must be 10 digits.";
        break;

      case "branch":
        if (!value.trim()) errorMsg = "Branch name is required.";
        else if (!onlyLetters.test(value))
          errorMsg = "Branch must contain only letters.";
        break;

      case "role":
        if (!value.trim()) errorMsg = "Please select role.";
        break;

      case "workingHours":
        if (!value.trim()) errorMsg = "Working hours required.";
        else if (!onlyNumbers.test(value))
          errorMsg = "Only numbers allowed (in hours).";
        break;

      case "shiftStart":
      case "shiftEnd":
        if (!value.trim()) errorMsg = "Please select time.";
        break;

      case "leaves":
        if (!value.trim()) errorMsg = "Leave count required.";
        else if (!onlyNumbers.test(value))
          errorMsg = "Only numbers allowed.";
        break;

      case "joiningDate":
        if (!value.trim()) errorMsg = "Joining date is required.";
        break;

      default:
        break;
    }

    setErrors((prev) => ({ ...prev, [name]: errorMsg }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    validateField(name, value);
  };

  const validateForm = () => {
    let valid = true;
    const newErrors = {};
    Object.keys(formData).forEach((key) => {
      validateField(key, formData[key]);
      if (!formData[key]) {
        newErrors[key] = "This field is required.";
        valid = false;
      }
    });
    setErrors(newErrors);
    return valid;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      alert("✅ Staff added successfully!");
      setFormData({
        staffName: "",
        email: "",
        phone: "",
        role: "",
        branch: "",
        workingHours: "",
        shiftStart: "",
        shiftEnd: "",
        leaves: "",
        joiningDate: "",
      });
      setErrors({});
    }
  };

  return (
    <div className="container mt-4">
      <div className="card shadow p-4" style={{ borderRadius: "15px" }}>
        {/* ✅ Updated Heading with Background Color */}
        <h4
          className="text-center mb-4 fw-bold"
          style={{
            backgroundColor: "#0F736B",
            color: "#fff",
            padding: "12px 0",
            borderRadius: "10px 10px 0 0",
          }}
        >
          Add New Staff
        </h4>

        <form onSubmit={handleSubmit} noValidate>
          <div className="row g-3">
            {/* Staff Name */}
            <div className="col-md-6">
              <label className="form-label fw-semibold">Staff Name</label>
              <input
                type="text"
                name="staffName"
                value={formData.staffName}
                onChange={handleChange}
                className={`form-control ${
                  errors.staffName ? "is-invalid" : ""
                }`}
                placeholder="Enter staff name"
              />
              {errors.staffName && (
                <div className="invalid-feedback">{errors.staffName}</div>
              )}
            </div>

            {/* Email */}
            <div className="col-md-6">
              <label className="form-label fw-semibold">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={`form-control ${errors.email ? "is-invalid" : ""}`}
                placeholder="Enter email"
              />
              {errors.email && (
                <div className="invalid-feedback">{errors.email}</div>
              )}
            </div>

            {/* Phone */}
            <div className="col-md-6">
              <label className="form-label fw-semibold">Phone</label>
              <input
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className={`form-control ${errors.phone ? "is-invalid" : ""}`}
                placeholder="Enter 10-digit phone number"
              />
              {errors.phone && (
                <div className="invalid-feedback">{errors.phone}</div>
              )}
            </div>

            {/* Role Dropdown */}
            <div className="col-md-6">
              <label className="form-label fw-semibold">Role / Position</label>
              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
                className={`form-select ${errors.role ? "is-invalid" : ""}`}
              >
                <option value="">Select Role</option>
                <option>Hair Stylist</option>
                <option>Beautician</option>
                <option>Cleaner</option>
                <option>Receptionist</option>
                <option>Manager</option>
                <option>Makeup Artist</option>
                <option>Nail Artist</option>
              </select>
              {errors.role && (
                <div className="invalid-feedback">{errors.role}</div>
              )}
            </div>

            {/* Branch */}
            <div className="col-md-6">
              <label className="form-label fw-semibold">Branch</label>
              <input
                type="text"
                name="branch"
                value={formData.branch}
                onChange={handleChange}
                className={`form-control ${errors.branch ? "is-invalid" : ""}`}
                placeholder="Enter branch name"
              />
              {errors.branch && (
                <div className="invalid-feedback">{errors.branch}</div>
              )}
            </div>

            {/* Working Hours */}
            <div className="col-md-6">
              <label className="form-label fw-semibold">Working Hours</label>
              <input
                type="text"
                name="workingHours"
                value={formData.workingHours}
                onChange={handleChange}
                className={`form-control ${
                  errors.workingHours ? "is-invalid" : ""
                }`}
                placeholder="e.g. 8"
              />
              {errors.workingHours && (
                <div className="invalid-feedback">{errors.workingHours}</div>
              )}
            </div>

            {/* Shift Start */}
            <div className="col-md-6">
              <label className="form-label fw-semibold">Shift Start</label>
              <input
                type="time"
                name="shiftStart"
                value={formData.shiftStart}
                onChange={handleChange}
                className={`form-control ${
                  errors.shiftStart ? "is-invalid" : ""
                }`}
              />
              {errors.shiftStart && (
                <div className="invalid-feedback">{errors.shiftStart}</div>
              )}
            </div>

            {/* Shift End */}
            <div className="col-md-6">
              <label className="form-label fw-semibold">Shift End</label>
              <input
                type="time"
                name="shiftEnd"
                value={formData.shiftEnd}
                onChange={handleChange}
                className={`form-control ${errors.shiftEnd ? "is-invalid" : ""}`}
              />
              {errors.shiftEnd && (
                <div className="invalid-feedback">{errors.shiftEnd}</div>
              )}
            </div>

            {/* Leaves */}
            <div className="col-md-6">
              <label className="form-label fw-semibold">Leaves</label>
              <input
                type="text"
                name="leaves"
                value={formData.leaves}
                onChange={handleChange}
                className={`form-control ${errors.leaves ? "is-invalid" : ""}`}
                placeholder="e.g. 4"
              />
              {errors.leaves && (
                <div className="invalid-feedback">{errors.leaves}</div>
              )}
            </div>

            {/* Joining Date */}
            <div className="col-md-6">
              <label className="form-label fw-semibold">Joining Date</label>
              <input
                type="date"
                name="joiningDate"
                value={formData.joiningDate}
                onChange={handleChange}
                className={`form-control ${
                  errors.joiningDate ? "is-invalid" : ""
                }`}
              />
              {errors.joiningDate && (
                <div className="invalid-feedback">{errors.joiningDate}</div>
              )}
            </div>

            {/* Submit Button */}
            <div className="col-12 text-center mt-4">
              <button
                type="submit"
                className="btn px-5 fw-bold"
                style={{
                  backgroundColor: "#0F736B",
                  border: "none",
                  color: "#fff",
                }}
              >
                Add Staff
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
