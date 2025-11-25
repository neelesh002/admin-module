import React, { useState } from "react";
import { Modal, Button, Form } from "react-bootstrap";
import { FaEye, FaEdit, FaTrash } from "react-icons/fa";

export default function ManageService() {
  const [searchTerm, setSearchTerm] = useState("");
  const [showEntries, setShowEntries] = useState(5);
  const [currentPage, setCurrentPage] = useState(1);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState("view");
  const [selectedService, setSelectedService] = useState(null);
  const [formErrors, setFormErrors] = useState({});

  // ✅ Dummy Data
  const [services, setServices] = useState([
    {
      id: 1,
      name: "Hair Cut",
      type: "Hair",
      price: 300,
      discount: 10,
      time: "30min",
      location: "Main Branch",
      opening: "09:00",
      image: "https://via.placeholder.com/60",
    },
    {
      id: 2,
      name: "Facial",
      type: "Skin",
      price: 700,
      discount: 15,
      time: "45min",
      location: "Downtown Branch",
      opening: "10:00",
      image: "https://via.placeholder.com/60",
    },
  ]);

  // 🔍 Filtered Data
  const filteredServices = services.filter((service) =>
    service.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // 🔢 Pagination Logic
  const indexOfLast = currentPage * showEntries;
  const indexOfFirst = indexOfLast - showEntries;
  const currentData = filteredServices.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(filteredServices.length / showEntries);

  // ❌ Delete Service
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this service?")) {
      setServices(services.filter((s) => s.id !== id));
    }
  };

  // 👁️ Handle Modal
  const handleAction = (type, service) => {
    setModalType(type);
    setSelectedService(service);
    setFormErrors({});
    setShowModal(true);
  };

  // 🔍 Validation
  const handleValidation = (name, value) => {
    let error = "";
    if (name === "time" && !/^[0-9a-zA-Z\s]+$/.test(value)) {
      error = "Service Time can contain only letters and numbers (e.g., 30min, 1hr)";
    }
    if (["name", "location"].includes(name) && !/^[A-Za-z\s]+$/.test(value)) {
      error = "Only letters allowed.";
    }
    if (["price", "discount"].includes(name) && !/^\d*$/.test(value)) {
      error = "Only digits allowed.";
    }
    setFormErrors((prev) => ({ ...prev, [name]: error }));
  };

  // 💾 Edit Submit
  const handleEditSubmit = (e) => {
    e.preventDefault();
    const form = e.target;
    const updated = {};

    for (let [key, value] of new FormData(form).entries()) {
      handleValidation(key, value);
      if (formErrors[key]) {
        alert("Please fix validation errors before saving.");
        return;
      }
      updated[key] = value.trim();
    }

    const updatedService = {
      ...selectedService,
      ...updated,
      price: parseFloat(updated.price),
      discount: parseFloat(updated.discount) || 0,
    };

    setServices(
      services.map((s) => (s.id === selectedService.id ? updatedService : s))
    );
    setShowModal(false);
    alert("✅ Service updated successfully!");
  };

  const serviceTypes = ["Hair", "Skin", "Nails", "Massage", "Makeup", "Beard", "Spa"];

  return (
    <div className="container-fluid mt-4">
      <div className="card shadow border-0">
        <div
          className="card-header text-white fw-bold fs-5 d-flex justify-content-between align-items-center"
          style={{ backgroundColor: "#198754" }}
        >
          <span>Manage Services</span>
          <Form className="d-flex" style={{ width: "250px" }}>
            <Form.Control
              type="text"
              placeholder="Search service..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </Form>
        </div>

        <div className="card-body">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <div>
              <label className="me-2 fw-semibold">Show</label>
              <select
                className="form-select d-inline-block w-auto"
                value={showEntries}
                onChange={(e) => {
                  setShowEntries(parseInt(e.target.value));
                  setCurrentPage(1);
                }}
              >
                <option value={5}>5</option>
                <option value={10}>10</option>
                <option value={25}>25</option>
              </select>
              <span className="ms-2">entries</span>
            </div>
          </div>

          {/* 📋 Table */}
          <div className="table-responsive">
            <table className="table table-bordered align-middle text-center">
              <thead className="table-dark text-center">
                <tr>
                  <th>ID</th>
                  <th>Image</th>
                  <th>Service Name</th>
                  <th>Type</th>
                  <th>Price (₹)</th>
                  <th>Discount (%)</th>
                  <th>Service Time</th>
                  <th>Location</th>
                  <th>Opening Time</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {currentData.length > 0 ? (
                  currentData.map((service) => (
                    <tr key={service.id}>
                      <td>{service.id}</td>
                      <td>
                        <img
                          src={service.image}
                          alt={service.name}
                          className="rounded"
                          width="60"
                          height="60"
                        />
                      </td>
                      <td>{service.name}</td>
                      <td>{service.type}</td>
                      <td>{service.price}</td>
                      <td>{service.discount}</td>
                      <td>{service.time}</td>
                      <td>{service.location}</td>
                      <td>{service.opening}</td>
                      <td>
                        <div className="d-flex flex-column align-items-center gap-2">
                          <button
                            className="btn btn-outline-success btn-sm w-75"
                            onClick={() => handleAction("view", service)}
                          >
                            <FaEye />
                          </button>
                          <button
                            className="btn btn-outline-primary btn-sm w-75"
                            onClick={() => handleAction("edit", service)}
                          >
                            <FaEdit />
                          </button>
                          <button
                            className="btn btn-outline-danger btn-sm w-75"
                            onClick={() => handleDelete(service.id)}
                          >
                            <FaTrash />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="10" className="text-muted">
                      No matching services found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* 🔢 Pagination (Updated) */}
          <div className="d-flex justify-content-between align-items-center mt-3">
            <span className="fw-semibold text-secondary">
              Page {currentPage} of {totalPages || 1}
            </span>
            <nav>
              <ul className="pagination pagination-sm mb-0">
                <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
                  <button
                    className="page-link"
                    onClick={() => setCurrentPage(currentPage - 1)}
                  >
                    «
                  </button>
                </li>
                {[...Array(totalPages)].map((_, i) => (
                  <li
                    key={i}
                    className={`page-item ${currentPage === i + 1 ? "active" : ""}`}
                  >
                    <button
                      className="page-link"
                      onClick={() => setCurrentPage(i + 1)}
                    >
                      {i + 1}
                    </button>
                  </li>
                ))}
                <li
                  className={`page-item ${
                    currentPage === totalPages ? "disabled" : ""
                  }`}
                >
                  <button
                    className="page-link"
                    onClick={() => setCurrentPage(currentPage + 1)}
                  >
                    »
                  </button>
                </li>
              </ul>
            </nav>
          </div>
        </div>
      </div>

      {/* 🪟 Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Modal.Header closeButton style={{ backgroundColor: "#198754", color: "white" }}>
          <Modal.Title>
            {modalType === "view" ? "View Service Details" : "Edit Service"}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedService && modalType === "view" && (
            <div className="text-center">
              <img
                src={selectedService.image}
                alt={selectedService.name}
                className="rounded mb-3"
                width="100%"
              />
              <p><strong>Service Name:</strong> {selectedService.name}</p>
              <p><strong>Type:</strong> {selectedService.type}</p>
              <p><strong>Price:</strong> ₹{selectedService.price}</p>
              <p><strong>Discount:</strong> {selectedService.discount}%</p>
              <p><strong>Time:</strong> {selectedService.time}</p>
              <p><strong>Location:</strong> {selectedService.location}</p>
              <p><strong>Opening Time:</strong> {selectedService.opening}</p>
            </div>
          )}

          {selectedService && modalType === "edit" && (
            <Form onSubmit={handleEditSubmit}>
              <Form.Group className="mb-3">
                <Form.Label>Service Name</Form.Label>
                <Form.Control
                  type="text"
                  name="name"
                  defaultValue={selectedService.name}
                  onChange={(e) => handleValidation("name", e.target.value)}
                  required
                />
                {formErrors.name && (
                  <small className="text-danger">{formErrors.name}</small>
                )}
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Service Type</Form.Label>
                <Form.Select
                  name="type"
                  defaultValue={selectedService.type}
                  onChange={(e) => handleValidation("type", e.target.value)}
                  required
                >
                  <option value="">-- Select Service Type --</option>
                  {serviceTypes.map((t, i) => (
                    <option key={i} value={t}>
                      {t}
                    </option>
                  ))}
                </Form.Select>
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Price (₹)</Form.Label>
                <Form.Control
                  type="text"
                  name="price"
                  defaultValue={selectedService.price}
                  onChange={(e) => handleValidation("price", e.target.value)}
                  required
                />
                {formErrors.price && (
                  <small className="text-danger">{formErrors.price}</small>
                )}
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Discount (%)</Form.Label>
                <Form.Control
                  type="text"
                  name="discount"
                  defaultValue={selectedService.discount}
                  onChange={(e) => handleValidation("discount", e.target.value)}
                />
                {formErrors.discount && (
                  <small className="text-danger">{formErrors.discount}</small>
                )}
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Service Time</Form.Label>
                <Form.Control
                  type="text"
                  name="time"
                  defaultValue={selectedService.time}
                  placeholder="e.g., 30min, 1hr"
                  onChange={(e) => handleValidation("time", e.target.value)}
                  required
                />
                {formErrors.time && (
                  <small className="text-danger">{formErrors.time}</small>
                )}
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Location</Form.Label>
                <Form.Control
                  type="text"
                  name="location"
                  defaultValue={selectedService.location}
                  onChange={(e) => handleValidation("location", e.target.value)}
                  required
                />
                {formErrors.location && (
                  <small className="text-danger">{formErrors.location}</small>
                )}
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Opening Time</Form.Label>
                <Form.Control
                  type="time"
                  name="opening"
                  defaultValue={selectedService.opening}
                  required
                />
              </Form.Group>

              <Button variant="success" type="submit" className="w-100">
                Save Changes
              </Button>
            </Form>
          )}
        </Modal.Body>
      </Modal>

      <style>{`
        .table-bordered th, .table-bordered td {
          border: 1px solid #dee2e6 !important;
          vertical-align: middle !important;
          text-align: center !important;
        }
        .table thead th {
          text-align: center;
        }
        .btn-sm {
          padding: 4px 8px;
        }
      `}</style>
    </div>
  );
}
