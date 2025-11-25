import React, { useState } from "react";
import { Modal, Button, Form } from "react-bootstrap";
import { FaEye, FaEdit, FaTrash } from "react-icons/fa";

export default function ManageStaff() {
  const [searchTerm, setSearchTerm] = useState("");
  const [showEntries, setShowEntries] = useState(5);
  const [currentPage, setCurrentPage] = useState(1);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState("view");
  const [selectedStaff, setSelectedStaff] = useState(null);
  const [formErrors, setFormErrors] = useState({});
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [calculatedHours, setCalculatedHours] = useState("");

  const [staffs, setStaffs] = useState([
    {
      id: 1,
      name: "Amit Sharma",
      role: "Hair Stylist",
      phone: "9876543210",
      email: "amit@salon.com",
      branch: "Main Branch",
      shift: "09:00 - 17:00",
      hours: "8",
      leaves: 2,
      joiningDate: "2023-05-10",
      image: "https://via.placeholder.com/60",
    },
    {
      id: 2,
      name: "Priya Patel",
      role: "Beautician",
      phone: "9876501234",
      email: "priya@salon.com",
      branch: "Downtown Branch",
      shift: "13:00 - 21:00",
      hours: "8",
      leaves: 1,
      joiningDate: "2024-03-01",
      image: "https://via.placeholder.com/60",
    },
  ]);

  const filteredStaffs = staffs.filter((staff) =>
    staff.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const indexOfLast = currentPage * showEntries;
  const indexOfFirst = indexOfLast - showEntries;
  const currentData = filteredStaffs.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(filteredStaffs.length / showEntries);

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this staff member?")) {
      setStaffs(staffs.filter((s) => s.id !== id));
    }
  };

  const handleAction = (type, staff) => {
    setModalType(type);
    setSelectedStaff(staff);
    setFormErrors({});
    setShowModal(true);
    if (staff) {
      const [start, end] = staff.shift.split(" - ");
      setStartTime(start || "");
      setEndTime(end || "");
      setCalculatedHours(staff.hours || "");
    }
  };

  const calculateHours = (start, end) => {
    if (start && end) {
      const startParts = start.split(":");
      const endParts = end.split(":");
      const startMinutes = parseInt(startParts[0]) * 60 + parseInt(startParts[1]);
      const endMinutes = parseInt(endParts[0]) * 60 + parseInt(endParts[1]);
      const diff = endMinutes - startMinutes;
      if (diff > 0) {
        let hours = Math.floor(diff / 60);
        if (hours < 1) hours = 1;
        if (hours > 12) hours = 12;
        setCalculatedHours(hours.toString());
      } else {
        setCalculatedHours("");
      }
    }
  };

  const handleValidation = (name, value) => {
    let error = "";
    if (["name", "branch", "role"].includes(name) && !/^[A-Za-z\s]+$/.test(value)) {
      error = "Only letters allowed.";
    }
    if (name === "phone" && !/^[0-9]{10}$/.test(value)) {
      error = "Phone must be 10 digits.";
    }
    if (name === "email" && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(value)) {
      error = "Invalid email format.";
    }
    if (name === "leaves" && !/^\d+$/.test(value)) {
      error = "Only numbers allowed.";
    }
    // ✅ Updated validation for Working Hours
    if (name === "hours" && !/^\d+$/.test(value)) {
      error = "Only numbers allowed.";
    }

    setFormErrors((prev) => ({ ...prev, [name]: error }));
  };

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

    updated.shift = `${startTime} - ${endTime}`;
    updated.hours = calculatedHours;

    const updatedStaff = { ...selectedStaff, ...updated };
    setStaffs(staffs.map((s) => (s.id === selectedStaff.id ? updatedStaff : s)));
    setShowModal(false);
    alert("✅ Staff details updated successfully!");
  };

  const roleOptions = [
    "Hair Stylist",
    "Beautician",
    "Cleaner",
    "Receptionist",
    "Manager",
    "Makeup Artist",
    "Nail Artist",
  ];

  return (
    <div className="container-fluid mt-4">
      <div className="card shadow border-0">
        <div
          className="card-header text-white fw-bold fs-5 d-flex justify-content-between align-items-center"
          style={{ backgroundColor: "#198754" }}
        >
          <span>Manage Staff</span>

          <Form className="d-flex" style={{ width: "250px" }}>
            <Form.Control
              type="text"
              placeholder="Search staff..."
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

          <div className="table-responsive">
            <table className="table table-bordered align-middle text-center">
              <thead className="table-dark">
                <tr>
                  <th>ID</th>
                  <th>Image</th>
                  <th>Name</th>
                  <th>Role</th>
                  <th>Phone</th>
                  <th>Email</th>
                  <th>Branch</th>
                  <th>Shift</th>
                  <th>Working Hours</th>
                  <th>Leaves</th>
                  <th>Joining Date</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {currentData.length > 0 ? (
                  currentData.map((staff) => (
                    <tr key={staff.id}>
                      <td>{staff.id}</td>
                      <td>
                        <img
                          src={staff.image}
                          alt={staff.name}
                          className="rounded"
                          width="60"
                          height="60"
                        />
                      </td>
                      <td>{staff.name}</td>
                      <td>{staff.role}</td>
                      <td>{staff.phone}</td>
                      <td>{staff.email}</td>
                      <td>{staff.branch}</td>
                      <td>{staff.shift}</td>
                      <td>{staff.hours}</td>
                      <td>{staff.leaves}</td>
                      <td>{staff.joiningDate}</td>
                      <td>
                        <div className="d-flex flex-column align-items-center gap-2">
                          <button
                            className="btn btn-outline-success btn-sm w-100"
                            onClick={() => handleAction("view", staff)}
                          >
                            <FaEye />
                          </button>
                          <button
                            className="btn btn-outline-primary btn-sm w-100"
                            onClick={() => handleAction("edit", staff)}
                          >
                            <FaEdit />
                          </button>
                          <button
                            className="btn btn-outline-danger btn-sm w-100"
                            onClick={() => handleDelete(staff.id)}
                          >
                            <FaTrash />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="12" className="text-muted">
                      No matching staff found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* ✅ Pagination */}
          <div className="d-flex justify-content-between align-items-center mt-3">
            <span className="fw-semibold text-secondary">
               page {currentPage} of {totalPages || 1}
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

                {Array.from({ length: totalPages }, (_, i) => i + 1)
                  .filter(
                    (page) =>
                      page === 1 ||
                      page === totalPages ||
                      (page >= currentPage - 1 && page <= currentPage + 1)
                  )
                  .map((page, index, array) => {
                    const prevPage = array[index - 1];
                    const showEllipsis = prevPage && page - prevPage > 1;
                    return (
                      <React.Fragment key={page}>
                        {showEllipsis && (
                          <li className="page-item disabled">
                            <span className="page-link">…</span>
                          </li>
                        )}
                        <li
                          className={`page-item ${currentPage === page ? "active" : ""}`}
                        >
                          <button
                            className="page-link"
                            onClick={() => setCurrentPage(page)}
                          >
                            {page}
                          </button>
                        </li>
                      </React.Fragment>
                    );
                  })}

                <li
                  className={`page-item ${currentPage === totalPages ? "disabled" : ""}`}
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
            {modalType === "view" ? "View Staff Details" : "Edit Staff Details"}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedStaff && modalType === "view" && (
            <div>
              <img
                src={selectedStaff.image}
                alt={selectedStaff.name}
                className="rounded mb-3"
                width="100%"
              />
              <p><strong>Name:</strong> {selectedStaff.name}</p>
              <p><strong>Role:</strong> {selectedStaff.role}</p>
              <p><strong>Phone:</strong> {selectedStaff.phone}</p>
              <p><strong>Email:</strong> {selectedStaff.email}</p>
              <p><strong>Branch:</strong> {selectedStaff.branch}</p>
              <p><strong>Shift:</strong> {selectedStaff.shift}</p>
              <p><strong>Working Hours:</strong> {selectedStaff.hours}</p>
              <p><strong>Leaves:</strong> {selectedStaff.leaves}</p>
              <p><strong>Joining Date:</strong> {selectedStaff.joiningDate}</p>
            </div>
          )}

          {selectedStaff && modalType === "edit" && (
            <Form onSubmit={handleEditSubmit}>
              <Form.Group className="mb-3">
                <Form.Label>Name</Form.Label>
                <Form.Control
                  type="text"
                  name="name"
                  defaultValue={selectedStaff.name}
                  onChange={(e) => handleValidation("name", e.target.value)}
                  required
                />
                {formErrors.name && <small className="text-danger">{formErrors.name}</small>}
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Role</Form.Label>
                <Form.Select
                  name="role"
                  defaultValue={selectedStaff.role}
                  onChange={(e) => handleValidation("role", e.target.value)}
                  required
                >
                  <option value="">-- Select Role --</option>
                  {roleOptions.map((r, i) => (
                    <option key={i} value={r}>{r}</option>
                  ))}
                </Form.Select>
                {formErrors.role && <small className="text-danger">{formErrors.role}</small>}
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Phone</Form.Label>
                <Form.Control
                  type="text"
                  name="phone"
                  defaultValue={selectedStaff.phone}
                  onChange={(e) => handleValidation("phone", e.target.value)}
                  required
                />
                {formErrors.phone && <small className="text-danger">{formErrors.phone}</small>}
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Email</Form.Label>
                <Form.Control
                  type="email"
                  name="email"
                  defaultValue={selectedStaff.email}
                  onChange={(e) => handleValidation("email", e.target.value)}
                  required
                />
                {formErrors.email && <small className="text-danger">{formErrors.email}</small>}
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Branch</Form.Label>
                <Form.Control
                  type="text"
                  name="branch"
                  defaultValue={selectedStaff.branch}
                  onChange={(e) => handleValidation("branch", e.target.value)}
                  required
                />
                {formErrors.branch && <small className="text-danger">{formErrors.branch}</small>}
              </Form.Group>

              {/* ✅ Time Fields */}
              <Form.Group className="mb-3 d-flex gap-3">
                <div className="w-50">
                  <Form.Label>Start Time</Form.Label>
                  <Form.Control
                    type="time"
                    value={startTime}
                    onChange={(e) => {
                      setStartTime(e.target.value);
                      calculateHours(e.target.value, endTime);
                    }}
                    required
                  />
                </div>
                <div className="w-50">
                  <Form.Label>End Time</Form.Label>
                  <Form.Control
                    type="time"
                    value={endTime}
                    onChange={(e) => {
                      setEndTime(e.target.value);
                      calculateHours(startTime, e.target.value);
                    }}
                    required
                  />
                </div>
              </Form.Group>

              {/* ✅ Working Hours - same validation as Leaves */}
              <Form.Group className="mb-3">
                <Form.Label>Working Hours</Form.Label>
                <Form.Control
                  type="text"
                  name="hours"
                  value={calculatedHours}
                  onChange={(e) => {
                    const val = e.target.value;
                    handleValidation("hours", val);
                    if (/^\d*$/.test(val)) {
                      setCalculatedHours(val);
                    }
                  }}
                  required
                />
                {formErrors.hours && <small className="text-danger">{formErrors.hours}</small>}
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Leaves</Form.Label>
                <Form.Control
                  type="text"
                  name="leaves"
                  defaultValue={selectedStaff.leaves}
                  onChange={(e) => handleValidation("leaves", e.target.value)}
                  required
                />
                {formErrors.leaves && <small className="text-danger">{formErrors.leaves}</small>}
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Joining Date</Form.Label>
                <Form.Control
                  type="date"
                  name="joiningDate"
                  defaultValue={selectedStaff.joiningDate}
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
          text-align: center !important;
          vertical-align: middle !important;
        }
        .pagination .page-link {
          border-radius: 6px !important;
        }
        .pagination .page-item.active .page-link {
          background-color: #198754;
          border-color: #198754;
        }
      `}</style>
    </div>
  );
}
