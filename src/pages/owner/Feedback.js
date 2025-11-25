import React, { useState } from "react";
import { Table, Button, Modal, Form } from "react-bootstrap";

export default function ManageFeedback() {
  const [feedbackData] = useState([
    { id: 1, name: "Aarav Mehta", rating: 5, comment: "Excellent service!", date: "2025-10-25", time: "10:15 AM" },
    { id: 2, name: "Riya Sharma", rating: 4, comment: "Good experience overall.", date: "2025-10-25", time: "11:30 AM" },
    { id: 3, name: "Karan Singh", rating: 3, comment: "Average experience.", date: "2025-10-26", time: "09:45 AM" },
    { id: 4, name: "Priya Das", rating: 5, comment: "Loved the staff and ambience!", date: "2025-10-26", time: "01:10 PM" },
    { id: 5, name: "Vivek Patel", rating: 4, comment: "Would recommend others!", date: "2025-10-27", time: "03:00 PM" },
    { id: 6, name: "Sonal Gupta", rating: 2, comment: "Needs improvement in timing.", date: "2025-10-27", time: "04:25 PM" },
    { id: 7, name: "Rohan Kumar", rating: 5, comment: "Fantastic work!", date: "2025-10-28", time: "09:00 AM" },
    { id: 8, name: "Neha Jain", rating: 4, comment: "Nice service!", date: "2025-10-28", time: "10:40 AM" },
    { id: 9, name: "Aditya Verma", rating: 3, comment: "Okay experience.", date: "2025-10-28", time: "11:55 AM" },
    { id: 10, name: "Tina Joshi", rating: 5, comment: "Amazing service!", date: "2025-10-28", time: "02:20 PM" },
  ]);

  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [recordsPerPage, setRecordsPerPage] = useState(5);
  const [showModal, setShowModal] = useState(false);
  const [selectedFeedback, setSelectedFeedback] = useState(null);
  const [responseText, setResponseText] = useState("");

  // Filtered data
  const filteredFeedback = feedbackData.filter((f) =>
    f.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const lastIndex = currentPage * recordsPerPage;
  const firstIndex = lastIndex - recordsPerPage;
  const records = filteredFeedback.slice(firstIndex, lastIndex);
  const nPages = Math.ceil(filteredFeedback.length / recordsPerPage);
  const pageNumbers = [...Array(nPages + 1).keys()].slice(1);

  const handlePrev = () => currentPage > 1 && setCurrentPage(currentPage - 1);
  const handleNext = () => currentPage < nPages && setCurrentPage(currentPage + 1);

  const handleRespond = (feedback) => {
    setSelectedFeedback(feedback);
    setResponseText("");
    setShowModal(true);
  };

  const handleSubmitResponse = () => {
    if (responseText.trim() === "") {
      alert("Please enter a response before submitting!");
      return;
    }
    alert(`Response sent to ${selectedFeedback.name}: ${responseText}`);
    setShowModal(false);
  };

  return (
    <div className="container-fluid mt-4">
      <div className="card shadow border-0">
        {/* Header */}
        <div
          className="card-header text-white fw-bold fs-5 d-flex justify-content-between align-items-center"
          style={{ backgroundColor: "#0F736B" }}
        >
          <span>Customer Feedback</span>

          {/* 🔍 Search bar */}
          <Form className="d-flex" style={{ width: "250px" }}>
            <Form.Control
              type="text"
              placeholder="Search by name..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
            />
          </Form>
        </div>

        <div className="card-body">
          {/* Show Entries */}
          <div className="d-flex justify-content-between align-items-center mb-3">
            <div className="d-flex align-items-center">
              <Form.Label className="me-2 mb-0 fw-semibold text-muted">
                Show Entries:
              </Form.Label>
              <Form.Select
                value={recordsPerPage}
                onChange={(e) => {
                  setRecordsPerPage(Number(e.target.value));
                  setCurrentPage(1);
                }}
                style={{ width: "80px" }}
              >
                <option value="5">5</option>
                <option value="10">10</option>
                <option value="15">15</option>
              </Form.Select>
            </div>
          </div>

          {/* Table */}
          <div className="table-responsive">
            <Table bordered hover className="align-middle text-center" style={{ border: "1px solid #dee2e6" }}>
              <thead style={{ backgroundColor: "#E9F7F5", borderBottom: "2px solid #0F736B" }}>
                <tr>
                  <th>#</th>
                  <th>Customer Name</th>
                  <th>Rating</th>
                  <th>Comment</th>
                  <th>Date</th>
                  <th>Time</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {records.length > 0 ? (
                  records.map((item, index) => (
                    <tr key={item.id}>
                      <td style={{ border: "1px solid #dee2e6" }}>{firstIndex + index + 1}</td>
                      <td style={{ border: "1px solid #dee2e6" }}>{item.name}</td>
                      <td style={{ border: "1px solid #dee2e6" }}>{"⭐".repeat(item.rating)}</td>
                      <td style={{ border: "1px solid #dee2e6" }}>{item.comment}</td>
                      <td style={{ border: "1px solid #dee2e6" }}>{item.date}</td>
                      <td style={{ border: "1px solid #dee2e6" }}>{item.time}</td>
                      <td style={{ border: "1px solid #dee2e6" }}>
                        <Button variant="success" size="sm" onClick={() => handleRespond(item)}>
                          Respond
                        </Button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="7" className="text-muted">
                      No feedback found.
                    </td>
                  </tr>
                )}
              </tbody>
            </Table>
          </div>

          {/* Pagination */}
          {records.length > 0 && (
            <div className="d-flex justify-content-between align-items-center mt-3">
              {/* Left Side: Page Info */}
              <div className="text-muted fw-semibold">
                Page {currentPage} of {nPages}
              </div>

              {/* Right Side: Pagination Buttons */}
              <nav>
                <ul className="pagination mb-0">
                  <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
                    <button className="page-link" onClick={handlePrev}>
                      &laquo;
                    </button>
                  </li>
                  {pageNumbers.map((n) => (
                    <li key={n} className={`page-item ${currentPage === n ? "active" : ""}`}>
                      <button className="page-link" onClick={() => setCurrentPage(n)}>
                        {n}
                      </button>
                    </li>
                  ))}
                  <li className={`page-item ${currentPage === nPages ? "disabled" : ""}`}>
                    <button className="page-link" onClick={handleNext}>
                      &raquo;
                    </button>
                  </li>
                </ul>
              </nav>
            </div>
          )}
        </div>
      </div>

      {/* Respond Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Modal.Header closeButton style={{ backgroundColor: "#0F736B", color: "white" }}>
          <Modal.Title>
            Respond to {selectedFeedback ? selectedFeedback.name : ""}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p className="fw-semibold text-muted">
            <strong>Feedback:</strong> {selectedFeedback?.comment}
          </p>
          <Form>
            <Form.Group>
              <Form.Label>Your Response</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                value={responseText}
                onChange={(e) => setResponseText(e.target.value)}
                placeholder="Write your response here..."
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Cancel
          </Button>
          <Button variant="success" onClick={handleSubmitResponse}>
            Send Reply
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}
