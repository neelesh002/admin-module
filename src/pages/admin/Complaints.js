import React, { useState } from "react";
import "./Complaints.css";
import { FaEye, FaClock, FaCheckCircle } from "react-icons/fa";

export default function ManageComplaints() {
  const [search, setSearch] = useState("");
  const [entries, setEntries] = useState(5);
  const [currentPage, setCurrentPage] = useState(1);

  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [showModal, setShowModal] = useState(false);

  // NEW — STATUS FILTER
  const [statusFilter, setStatusFilter] = useState("All");

  const [complaints, setComplaints] = useState([
    {
      id: 1,
      user: "Ravi Sharma",
      email: "ravi@example.com",
      mobile: "9876543210",
      complaint: "Booking was cancelled without notification.",
      date: "2025-02-14",
      status: "Pending",
    },
    {
      id: 2,
      user: "Priya Verma",
      email: "priya@example.com",
      mobile: "8765432109",
      complaint: "Salon staff was unprofessional.",
      date: "2025-02-13",
      status: "In-Process",
    },
    {
      id: 3,
      user: "Amit Patil",
      email: "amit@example.com",
      mobile: "9988776655",
      complaint: "Payment deducted but booking not confirmed.",
      date: "2025-02-12",
      status: "Resolved",
    },
  ]);

  // STATUS UPDATE HANDLER
  const updateStatus = (id, newStatus) => {
    setComplaints(
      complaints.map((item) =>
        item.id === id ? { ...item, status: newStatus } : item
      )
    );
  };

  // OPEN MODAL
  const openModal = (complaint) => {
    setSelectedComplaint(complaint);
    setShowModal(true);
  };

  // FILTER + PAGINATION LOGIC (UPDATED WITH statusFilter)
  const filtered = complaints.filter((c) => {
    const matchSearch =
      c.user.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase()) ||
      c.mobile.includes(search) ||
      c.complaint.toLowerCase().includes(search.toLowerCase());

    const matchStatus =
      statusFilter === "All" ? true : c.status === statusFilter;

    return matchSearch && matchStatus;
  });

  const totalPages = Math.ceil(filtered.length / entries);
  const startIndex = (currentPage - 1) * entries;
  const displayed = filtered.slice(startIndex, startIndex + entries);

  return (
    <div className="manage-complaints-container">

      {/* HEADER BAR */}
      <div className="header-bar">
        <h2 className="heading">Manage Complaints</h2>

        <input
          type="text"
          className="search-bar-heading"
          placeholder="Search complaint..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setCurrentPage(1);
          }}
        />
      </div>

      {/* NEW RIGHT SIDE FILTER BUTTONS */}
      <div className="filter-buttons-container">
        <button
          className={`filter-btn all-btn ${statusFilter === "All" ? "active" : ""}`}
          onClick={() => setStatusFilter("All")}
        >
          All
        </button>

        <button
          className={`filter-btn pending-btn ${statusFilter === "Pending" ? "active" : ""}`}
          onClick={() => setStatusFilter("Pending")}
        >
          Pending
        </button>

        <button
          className={`filter-btn process-btn ${statusFilter === "In-Process" ? "active" : ""}`}
          onClick={() => setStatusFilter("In-Process")}
        >
          In-Process
        </button>

        <button
          className={`filter-btn resolved-btn ${statusFilter === "Resolved" ? "active" : ""}`}
          onClick={() => setStatusFilter("Resolved")}
        >
          Resolved
        </button>
      </div>

      {/* TOOLBAR */}
      <div className="toolbar">
        <div className="entries-select">
          <label>Show </label>
          <select
            value={entries}
            onChange={(e) => {
              setEntries(Number(e.target.value));
              setCurrentPage(1);
            }}
          >
            <option value={5}>5</option>
            <option value={10}>10</option>
            <option value={15}>15</option>
          </select>
          <span> entries</span>
        </div>
      </div>

      {/* TABLE */}
      <div className="table-container">
        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>User</th>
              <th>Email</th>
              <th>Mobile</th>
              <th>Complaint</th>
              <th>Date</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {displayed.length > 0 ? (
              displayed.map((c) => (
                <tr key={c.id}>
                  <td>{c.id}</td>
                  <td>{c.user}</td>
                  <td>{c.email}</td>
                  <td>{c.mobile}</td>
                  <td className="complaint-text">{c.complaint}</td>
                  <td>{c.date}</td>

                  <td>
                    <span
                      className={`status-badge ${
                        c.status === "Pending"
                          ? "status-pending"
                          : c.status === "In-Process"
                          ? "status-process"
                          : "status-resolved"
                      }`}
                    >
                      {c.status}
                    </span>
                  </td>

                  <td className="action-btns">
                    <button className="btn-view" onClick={() => openModal(c)}>
                      <FaEye /> View
                    </button>

                    {c.status === "Pending" && (
                      <button
                        className="btn-process"
                        onClick={() => updateStatus(c.id, "In-Process")}
                      >
                        <FaClock /> Process
                      </button>
                    )}

                    {c.status !== "Resolved" && (
                      <button
                        className="btn-resolve"
                        onClick={() => updateStatus(c.id, "Resolved")}
                      >
                        <FaCheckCircle /> Close
                      </button>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="8" className="no-data">
                  No complaints found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* PAGINATION */}
      <div className="pagination-container">
        <div className="page-info">
          Page {currentPage} of {totalPages || 1}
        </div>

        <div className="pagination">
          <button
            className="page-btn"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(currentPage - 1)}
          >
            «
          </button>

          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i + 1}
              className={`page-btn ${currentPage === i + 1 ? "active" : ""}`}
              onClick={() => setCurrentPage(i + 1)}
            >
              {i + 1}
            </button>
          ))}

          <button
            className="page-btn"
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage(currentPage + 1)}
          >
            »
          </button>
        </div>
      </div>

      {/* VIEW MODAL */}
      {showModal && selectedComplaint && (
        <div className="modal-overlay">
          <div className="modal-box">
            <h3>Complaint Details</h3>

            <p>
              <strong>User:</strong> {selectedComplaint.user}
            </p>
            <p>
              <strong>Email:</strong> {selectedComplaint.email}
            </p>
            <p>
              <strong>Mobile:</strong> {selectedComplaint.mobile}
            </p>
            <p>
              <strong>Date:</strong> {selectedComplaint.date}
            </p>
            <p>
              <strong>Complaint:</strong> <br />
              {selectedComplaint.complaint}
            </p>

            <button className="btn-close" onClick={() => setShowModal(false)}>
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
