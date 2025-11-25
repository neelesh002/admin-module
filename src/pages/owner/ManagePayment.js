// src/pages/ManagePayments.jsx
import React, { useState, useEffect } from "react";
import { Modal,  Form } from "react-bootstrap";
import { FaEye, FaTrash } from "react-icons/fa";

export default function ManagePayments() {
  const [searchTerm, setSearchTerm] = useState("");
  const [showEntries, setShowEntries] = useState(5);
  const [currentPage, setCurrentPage] = useState(1);
  const [showModal, setShowModal] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState(null);

  // Dummy payments data
  const [payments, setPayments] = useState([
    {
      id: 1,
      bookingId: "BK001",
      customerName: "Amit Sharma",
      service: "Haircut",
      amount: "500",
      method: "UPI",
      status: "Paid",
      date: "2025-10-25",
    },
    {
      id: 2,
      bookingId: "BK002",
      customerName: "Priya Patel",
      service: "Facial",
      amount: "800",
      method: "Card",
      status: "Pending",
      date: "2025-10-28",
    },
  ]);

  // Filter + pagination
  const filteredPayments = payments.filter((p) =>
    p.customerName.toLowerCase().includes(searchTerm.toLowerCase())
  );
  const totalPages = Math.max(1, Math.ceil(filteredPayments.length / showEntries));
  const indexOfLast = currentPage * showEntries;
  const indexOfFirst = indexOfLast - showEntries;
  const currentData = filteredPayments.slice(indexOfFirst, indexOfLast);

  useEffect(() => {
    if (currentPage > totalPages) setCurrentPage(totalPages);
  }, [totalPages, currentPage]);

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) setCurrentPage(page);
  };

  // View Payment
  const handleView = (payment) => {
    setSelectedPayment(payment);
    setShowModal(true);
  };

  // Delete Payment
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this payment record?")) {
      setPayments(payments.filter((p) => p.id !== id));
    }
  };

  return (
    <div className="container-fluid mt-4">
      <div className="card shadow border-0">
        {/* Header */}
        <div
          className="card-header text-white fw-bold fs-5 d-flex justify-content-between align-items-center"
          style={{ backgroundColor: "#0F736B" }}
        >
          <span>Manage Payments</span>

          {/* Search */}
          <Form className="d-flex" style={{ width: "250px" }}>
            <Form.Control
              type="text"
              placeholder="Search customer..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
            />
          </Form>
        </div>

        <div className="card-body">
          {/* Show entries */}
          <div className="d-flex justify-content-between align-items-center mb-3">
            <div>
              <label className="me-2 fw-semibold">Show</label>
              <select
                className="form-select d-inline-block w-auto"
                value={showEntries}
                onChange={(e) => {
                  setShowEntries(parseInt(e.target.value, 10));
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

          {/* Table */}
          <div className="table-responsive">
            <table className="table table-bordered align-middle text-center">
              <thead className="table-dark">
                <tr>
                  <th>Payment ID</th>
                  <th>Booking ID</th>
                  <th>Customer Name</th>
                  <th>Service</th>
                  <th>Amount (₹)</th>
                  <th>Method</th>
                  <th>Status</th>
                  <th>Date</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {currentData.length > 0 ? (
                  currentData.map((p) => (
                    <tr key={p.id}>
                      <td>{p.id}</td>
                      <td>{p.bookingId}</td>
                      <td>{p.customerName}</td>
                      <td>{p.service}</td>
                      <td>{p.amount}</td>
                      <td>{p.method}</td>
                      <td>
                        <span
                          className={`badge ${
                            p.status === "Paid"
                              ? "bg-success"
                              : p.status === "Pending"
                              ? "bg-warning text-dark"
                              : "bg-danger"
                          }`}
                        >
                          {p.status}
                        </span>
                      </td>
                      <td>{p.date}</td>
                      <td>
                        <button
                          className="btn btn-outline-success btn-sm me-2"
                          onClick={() => handleView(p)}
                        >
                          <FaEye />
                        </button>
                        <button
                          className="btn btn-outline-danger btn-sm"
                          onClick={() => handleDelete(p.id)}
                        >
                          <FaTrash />
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="9" className="text-muted">
                      No matching payments found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Page info + Pagination */}
          <div className="d-flex justify-content-between align-items-center mt-3">
            {/* Left side - Page info */}
            <div className="text-muted small">
              Page {currentPage} of {totalPages}
            </div>

            {/* Right side - Pagination arrows */}
            <nav>
              <ul className="pagination pagination-sm mb-0">
                <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
                  <button
                    className="page-link"
                    onClick={() => handlePageChange(currentPage - 1)}
                  >
                    &laquo;
                  </button>
                </li>

                {[...Array(totalPages)].map((_, i) => (
                  <li
                    key={i}
                    className={`page-item ${currentPage === i + 1 ? "active" : ""}`}
                  >
                    <button
                      className="page-link"
                      onClick={() => handlePageChange(i + 1)}
                    >
                      {i + 1}
                    </button>
                  </li>
                ))}

                <li className={`page-item ${currentPage === totalPages ? "disabled" : ""}`}>
                  <button
                    className="page-link"
                    onClick={() => handlePageChange(currentPage + 1)}
                  >
                    &raquo;
                  </button>
                </li>
              </ul>
            </nav>
          </div>
        </div>
      </div>

      {/* View Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Modal.Header closeButton style={{ backgroundColor: "#0F736B", color: "white" }}>
          <Modal.Title>View Payment Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedPayment && (
            <div>
              <p><strong>Payment ID:</strong> {selectedPayment.id}</p>
              <p><strong>Booking ID:</strong> {selectedPayment.bookingId}</p>
              <p><strong>Customer Name:</strong> {selectedPayment.customerName}</p>
              <p><strong>Service:</strong> {selectedPayment.service}</p>
              <p><strong>Amount:</strong> ₹{selectedPayment.amount}</p>
              <p><strong>Payment Method:</strong> {selectedPayment.method}</p>
              <p><strong>Status:</strong> {selectedPayment.status}</p>
              <p><strong>Date:</strong> {selectedPayment.date}</p>
            </div>
          )}
        </Modal.Body>
      </Modal>

      <style>{`
        .table-bordered th, .table-bordered td { 
          border: 1px solid #dee2e6 !important; 
        }
      `}</style>
    </div>
  );
}
