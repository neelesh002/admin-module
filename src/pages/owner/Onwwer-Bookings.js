// src/pages/ManageBooking.jsx
import React, { useState } from "react";
import { Modal, Button, Form } from "react-bootstrap";

const ManageBooking = () => {
  const [bookings, setBookings] = useState([
    {
      id: 1,
      customer: "Riya Sharma",
      service: "Haircut",
      date: "2025-10-30",
      time: "10:00 AM",
      staff: "Not Assigned",
      status: "Pending",
    },
    {
      id: 2,
      customer: "Amit Patel",
      service: "Facial",
      date: "2025-10-25",
      time: "3:30 PM",
      staff: "Priya",
      status: "Accepted",
    },
    {
      id: 3,
      customer: "Neha Singh",
      service: "Hair Color",
      date: "2025-10-20",
      time: "12:00 PM",
      staff: "Rahul",
      status: "Completed",
    },
  ]);

  const [filter, setFilter] = useState("upcoming");
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [showRescheduleModal, setShowRescheduleModal] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [selectedStaff, setSelectedStaff] = useState("");
  const [newDate, setNewDate] = useState("");
  const [newTime, setNewTime] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [entries, setEntries] = useState(5);
  const [currentPage, setCurrentPage] = useState(1);

  const today = new Date().toISOString().split("T")[0];

  const filteredBookings = bookings.filter((b) =>
    filter === "upcoming" ? b.date >= today : b.date < today
  );

  const searchedBookings = filteredBookings.filter(
    (b) =>
      b.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.service.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.staff.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const indexOfLast = currentPage * entries;
  const indexOfFirst = indexOfLast - entries;
  const currentBookings = searchedBookings.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(searchedBookings.length / entries);

  const handleStatusChange = (id, status) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === id ? { ...b, status } : b))
    );
  };

  const handleAssignStaff = () => {
    if (!selectedStaff) return alert("Please select a staff member!");
    setBookings((prev) =>
      prev.map((b) =>
        b.id === selectedBooking.id ? { ...b, staff: selectedStaff } : b
      )
    );
    setShowAssignModal(false);
  };

  const handleReschedule = () => {
    if (!newDate || !newTime) return alert("Please select date & time!");
    setBookings((prev) =>
      prev.map((b) =>
        b.id === selectedBooking.id
          ? { ...b, date: newDate, time: newTime, status: "Rescheduled" }
          : b
      )
    );
    setShowRescheduleModal(false);
  };

  return (
    <div className="container-fluid p-3">
      {/* Header Section */}
      <div
        className="d-flex justify-content-between align-items-center mb-4 p-3 rounded"
        style={{ backgroundColor: "#0F736B" }}
      >
        <h3 className="fw-bold text-white m-0">Manage Bookings</h3>
        <div>
          <Button
            variant={filter === "upcoming" ? "light" : "outline-light"}
            className="me-2"
            onClick={() => setFilter("upcoming")}
          >
            Upcoming
          </Button>
          <Button
            variant={filter === "past" ? "light" : "outline-light"}
            onClick={() => setFilter("past")}
          >
            Past
          </Button>
        </div>
      </div>

      {/* Search & Show Entries */}
      <div className="d-flex justify-content-between align-items-center mb-3">
        <div className="d-flex align-items-center">
          <label className="me-2 text-secondary">Show</label>
          <Form.Select
            size="sm"
            style={{ width: "80px" }}
            value={entries}
            onChange={(e) => {
              setEntries(Number(e.target.value));
              setCurrentPage(1);
            }}
          >
            <option value={5}>5</option>
            <option value={10}>10</option>
            <option value={25}>25</option>
          </Form.Select>
          <span className="ms-2 text-secondary">entries</span>
        </div>

        <div>
          <Form.Control
            type="text"
            placeholder="Search..."
            size="sm"
            style={{ width: "200px" }}
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
          />
        </div>
      </div>

      {/* Table */}
      <div className="card shadow-sm border-0 rounded-3">
        <div className="card-body p-0">
          <div className="table-responsive">
            <table className="table table-bordered table-hover align-middle mb-0">
              <thead
                style={{
                  backgroundColor: "#E9F7F5",
                  borderBottom: "2px solid #0F736B",
                }}
              >
                <tr>
                  <th>ID</th>
                  <th>Customer</th>
                  <th>Service</th>
                  <th>Date</th>
                  <th>Time</th>
                  <th>Staff</th>
                  <th>Status</th>
                  <th className="text-center">Actions</th>
                </tr>
              </thead>
              <tbody style={{ backgroundColor: "white" }}>
                {currentBookings.length > 0 ? (
                  currentBookings.map((b) => (
                    <tr key={b.id}>
                      <td>{b.id}</td>
                      <td>{b.customer}</td>
                      <td>{b.service}</td>
                      <td>{b.date}</td>
                      <td>{b.time}</td>
                      <td>{b.staff}</td>
                      <td>
                        <span
                          className={`badge ${
                            b.status === "Pending"
                              ? "bg-warning text-dark"
                              : b.status === "Accepted"
                              ? "bg-success"
                              : b.status === "Rejected"
                              ? "bg-danger"
                              : b.status === "Completed"
                              ? "bg-primary"
                              : "bg-info"
                          }`}
                        >
                          {b.status}
                        </span>
                      </td>
                      <td className="text-center">
                        {b.status === "Pending" && (
                          <>
                            <Button
                              variant="success"
                              size="sm"
                              className="me-2"
                              onClick={() =>
                                handleStatusChange(b.id, "Accepted")
                              }
                            >
                              Accept
                            </Button>
                            <Button
                              variant="danger"
                              size="sm"
                              className="me-2"
                              onClick={() =>
                                handleStatusChange(b.id, "Rejected")
                              }
                            >
                              Reject
                            </Button>
                          </>
                        )}
                        <Button
                          variant="info"
                          size="sm"
                          className="me-2"
                          onClick={() => {
                            setSelectedBooking(b);
                            setShowRescheduleModal(true);
                          }}
                        >
                          Reschedule
                        </Button>
                        <Button
                          variant="secondary"
                          size="sm"
                          onClick={() => {
                            setSelectedBooking(b);
                            setShowAssignModal(true);
                          }}
                        >
                          Assign
                        </Button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="8" className="text-center text-muted py-3">
                      No bookings found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* ✅ Pagination Section (with arrows and center page numbers) */}
      {searchedBookings.length > 0 && (
        <div className="d-flex justify-content-between align-items-center mt-3">
          {/* Left Side Text */}
          <p className="text-secondary mb-0">
            Page <strong>{currentPage}</strong> of{" "}
            <strong>{totalPages}</strong>
          </p>

          {/* Right Side Arrows + Numbers */}
          <ul className="pagination mb-0">
            <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
              <button
                className="page-link"
                onClick={() => setCurrentPage(currentPage - 1)}
              >
                «
              </button>
            </li>

            {Array.from({ length: totalPages }, (_, index) => (
              <li
                key={index}
                className={`page-item ${
                  currentPage === index + 1 ? "active" : ""
                }`}
              >
                <button
                  className="page-link"
                  onClick={() => setCurrentPage(index + 1)}
                >
                  {index + 1}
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
        </div>
      )}

      {/* Assign Staff Modal */}
      <Modal show={showAssignModal} onHide={() => setShowAssignModal(false)}>
        <Modal.Header
          closeButton
          style={{ backgroundColor: "#0F736B", color: "white" }}
        >
          <Modal.Title>Assign Staff</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form.Group>
            <Form.Label>Select Staff</Form.Label>
            <Form.Select
              value={selectedStaff}
              onChange={(e) => setSelectedStaff(e.target.value)}
            >
              <option value="">-- Select --</option>
              <option value="Priya">Priya</option>
              <option value="Rahul">Rahul</option>
              <option value="Neha">Neha</option>
            </Form.Select>
          </Form.Group>
        </Modal.Body>
        <Modal.Footer>
          <Button
            variant="outline-secondary"
            onClick={() => setShowAssignModal(false)}
          >
            Close
          </Button>
          <Button variant="success" onClick={handleAssignStaff}>
            Assign
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Reschedule Modal */}
      <Modal
        show={showRescheduleModal}
        onHide={() => setShowRescheduleModal(false)}
      >
        <Modal.Header
          closeButton
          style={{ backgroundColor: "#0F736B", color: "white" }}
        >
          <Modal.Title>Reschedule Booking</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>New Date</Form.Label>
              <Form.Control
                type="date"
                value={newDate}
                onChange={(e) => setNewDate(e.target.value)}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>New Time</Form.Label>
              <Form.Control
                type="time"
                value={newTime}
                onChange={(e) => setNewTime(e.target.value)}
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button
            variant="outline-secondary"
            onClick={() => setShowRescheduleModal(false)}
          >
            Close
          </Button>
          <Button variant="success" onClick={handleReschedule}>
            Save Changes
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default ManageBooking;
