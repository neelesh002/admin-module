import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

export default function AddService() {
  const [formData, setFormData] = useState({
    serviceName: "",
    serviceType: "",
    price: "",
    discount: "",
    serviceTime: "",
    location: "",
    openingTime: "",
    image: null,
  });

  const [errors, setErrors] = useState({});
  const [preview, setPreview] = useState(null);

  const onlyLetters = /^[A-Za-z\s]+$/;
  const onlyNumbers = /^[0-9]+$/;
  const timePattern = /^[0-9a-zA-Z\s]+$/;

  // ✅ Real-time Validation
  const validateField = (name, value) => {
    let errorMsg = "";

    switch (name) {
      case "serviceName":
        if (!value.trim()) errorMsg = "Service name is required.";
        else if (!onlyLetters.test(value))
          errorMsg = "Only letters allowed (A–Z, a–z).";
        break;

      case "serviceType":
        if (!value.trim()) errorMsg = "Please select service type.";
        break;

      case "price":
        if (!value.trim()) errorMsg = "Price is required.";
        else if (!onlyNumbers.test(value))
          errorMsg = "Only digits allowed (e.g., 300)";
        break;

      case "discount":
        if (value && !onlyNumbers.test(value))
          errorMsg = "Only digits allowed (e.g., 10)";
        break;

      case "serviceTime":
        if (!value.trim()) errorMsg = "Service time required.";
        else if (!timePattern.test(value))
          errorMsg = "Only letters/numbers (e.g., 30min, 1hr).";
        break;

      case "location":
        if (!value.trim()) errorMsg = "Location required.";
        else if (!onlyLetters.test(value))
          errorMsg = "Only letters allowed.";
        break;

      case "openingTime":
        if (!value.trim()) errorMsg = "Opening time required.";
        break;

      case "image":
        if (!value) errorMsg = "Please upload an image.";
        break;

      default:
        break;
    }

    setErrors((prev) => ({ ...prev, [name]: errorMsg }));
  };

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "image" && files.length > 0) {
      const file = files[0];
      setFormData({ ...formData, image: file });
      setPreview(URL.createObjectURL(file));
      validateField(name, file);
    } else {
      setFormData({ ...formData, [name]: value });
      validateField(name, value);
    }
  };

  const validateForm = () => {
    let valid = true;
    const newErrors = {};

    Object.keys(formData).forEach((key) => {
      if (key !== "image") validateField(key, formData[key]);
      if (!formData[key]) {
        newErrors[key] = "This field is required.";
        valid = false;
      }
    });

    if (!formData.image) {
      newErrors.image = "Please upload an image.";
      valid = false;
    }

    setErrors(newErrors);
    return valid;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      alert("✅ Service added successfully!");
      console.log("Uploaded file:", formData.image);

      setFormData({
        serviceName: "",
        serviceType: "",
        price: "",
        discount: "",
        serviceTime: "",
        location: "",
        openingTime: "",
        image: null,
      });
      setPreview(null);
      setErrors({});
    }
  };

  const serviceTypes = [
    "Hair Cut",
    "Facial",
    "Beard Trim",
    "Massage",
    "Spa",
    "Makeup",
    "Nail Art",
    "Waxing",
    "Threading",
  ];

  return (
    <div className="container mt-4">
      <div className="card shadow p-4 border-0">
        {/* ✅ Green Header */}
        <div
          className="card-header text-white fw-bold fs-5 text-center mb-3"
          style={{ backgroundColor: "#0F756D" }}
        >
          Add New Service
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="row g-3">
            {/* Service Name */}
            <div className="col-md-6">
              <label className="form-label fw-semibold">Service Name</label>
              <input
                type="text"
                name="serviceName"
                value={formData.serviceName}
                onChange={handleChange}
                className={`form-control ${
                  errors.serviceName ? "is-invalid" : ""
                }`}
                placeholder="Enter service name"
              />
              {errors.serviceName && (
                <div className="invalid-feedback">{errors.serviceName}</div>
              )}
            </div>

            {/* Service Type */}
            <div className="col-md-6">
              <label className="form-label fw-semibold">Service Type</label>
              <select
                name="serviceType"
                value={formData.serviceType}
                onChange={handleChange}
                className={`form-select ${
                  errors.serviceType ? "is-invalid" : ""
                }`}
              >
                <option value="">Select Service Type</option>
                {serviceTypes.map((type, index) => (
                  <option key={index} value={type}>
                    {type}
                  </option>
                ))}
              </select>
              {errors.serviceType && (
                <div className="invalid-feedback">{errors.serviceType}</div>
              )}
            </div>

            {/* Price */}
            <div className="col-md-6">
              <label className="form-label fw-semibold">Price (₹)</label>
              <input
                type="text"
                name="price"
                value={formData.price}
                onChange={handleChange}
                className={`form-control ${errors.price ? "is-invalid" : ""}`}
                placeholder="Enter price"
              />
              {errors.price && (
                <div className="invalid-feedback">{errors.price}</div>
              )}
            </div>

            {/* Discount */}
            <div className="col-md-6">
              <label className="form-label fw-semibold">Discount (%)</label>
              <input
                type="text"
                name="discount"
                value={formData.discount}
                onChange={handleChange}
                className={`form-control ${
                  errors.discount ? "is-invalid" : ""
                }`}
                placeholder="Enter discount"
              />
              {errors.discount && (
                <div className="invalid-feedback">{errors.discount}</div>
              )}
            </div>

            {/* Service Time */}
            <div className="col-md-6">
              <label className="form-label fw-semibold">Service Time</label>
              <input
                type="text"
                name="serviceTime"
                value={formData.serviceTime}
                onChange={handleChange}
                className={`form-control ${
                  errors.serviceTime ? "is-invalid" : ""
                }`}
                placeholder="e.g., 30min, 1hr"
              />
              {errors.serviceTime && (
                <div className="invalid-feedback">{errors.serviceTime}</div>
              )}
            </div>

            {/* Location */}
            <div className="col-md-6">
              <label className="form-label fw-semibold">Location</label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                className={`form-control ${
                  errors.location ? "is-invalid" : ""
                }`}
                placeholder="Enter location"
              />
              {errors.location && (
                <div className="invalid-feedback">{errors.location}</div>
              )}
            </div>

            {/* Opening Time */}
            <div className="col-md-6">
              <label className="form-label fw-semibold">Opening Time</label>
              <input
                type="time"
                name="openingTime"
                value={formData.openingTime}
                onChange={handleChange}
                className={`form-control ${
                  errors.openingTime ? "is-invalid" : ""
                }`}
              />
              {errors.openingTime && (
                <div className="invalid-feedback">{errors.openingTime}</div>
              )}
            </div>

            {/* ✅ Image Upload */}
            <div className="col-md-6">
              <label className="form-label fw-semibold">
                Upload Service Image
              </label>
              <input
                type="file"
                name="image"
                accept="image/*"
                onChange={handleChange}
                className={`form-control ${errors.image ? "is-invalid" : ""}`}
              />
              {errors.image && (
                <div className="invalid-feedback">{errors.image}</div>
              )}
              {preview && (
                <img
                  src={preview}
                  alt="Preview"
                  className="mt-2 rounded"
                  style={{ width: "100px", height: "100px", objectFit: "cover" }}
                />
              )}
            </div>

            {/* Submit */}
          <div className="col-12 text-center mt-4">
  <button
    type="submit"
    className="btn px-5 fw-bold"
    style={{
      backgroundColor: "#0F756D",
      border: "none",
      color: "#fff",
    }}
  >
    Add Service
  </button>
</div>

          </div>
        </form>
      </div>
    </div>
  );
}
