import React, { useState } from "react";
import "./Bookings.css";

export default function Bookings() {
  // Dummy booking data
  const bookingData = [
    {
      id: "#BKG1021",
      customer: "Riya Sharma",
      salon: "Glam Studio",
      service: "Hair Cut",
      date: "2025-01-12",
      time: "3:00 PM",
      amount: "₹499",
      status: "Confirmed",
    },
    {
      id: "#BKG1022",
      customer: "Vikas Patil",
      salon: "Royal Salon",
      service: "Pedicure",
      date: "2025-01-13",
      time: "5:00 PM",
      amount: "₹799",
      status: "Pending",
    },
    {
      id: "#BKG1023",
      customer: "Neha Kulkarni",
      salon: "Blush Beauty",
      service: "Facial",
      date: "2025-01-14",
      time: "2:00 PM",
      amount: "₹1,299",
      status: "Completed",
    },
    // You can add more data here
  ];

  // Pagination States
  const [entriesPerPage, setEntriesPerPage] = useState(5);
  const [currentPage, setCurrentPage] = useState(1);

  const totalEntries = bookingData.length;
  const totalPages = Math.ceil(totalEntries / entriesPerPage);

  const startIndex = (currentPage - 1) * entriesPerPage;
  const currentEntries = bookingData.slice(startIndex, startIndex + entriesPerPage);

  return (
    <div className="page-container">
      <h2 className="page-title">Bookings</h2>

      {/* Filter Row */}
      <div className="filters-row">
        <input
          type="text"
          placeholder="Search Booking ID..."
          className="filter-input"
        />

        <select className="filter-select">
          <option>Filter by Status</option>
          <option>Pending</option>
          <option>Confirmed</option>
          <option>Completed</option>
          <option>Cancelled</option>
        </select>

        <button className="filter-btn">Search</button>
      </div>


      {/* Show Entries */}
      <div className="show-entries">
        <span>Show </span>
        <select
          value={entriesPerPage}
          onChange={(e) => {
            setEntriesPerPage(Number(e.target.value));
            setCurrentPage(1);
          }}
        >
          <option value={5}>5</option>
          <option value={10}>10</option>
          <option value={20}>20</option>
          <option value={50}>50</option>
        </select>
        <span> entries</span>
      </div>

      {/* Table */}
      <div className="card table-card">
        <div className="table-wrapper">
          <table className="table table-striped table-hover">
            <thead>
              <tr>
                <th>Booking ID</th>
                <th>Customer</th>
                <th>Salon</th>
                <th>Service</th>
                <th>Date</th>
                <th>Time</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {currentEntries.map((row, i) => (
                <tr key={i}>
                  <td>{row.id}</td>
                  <td>{row.customer}</td>
                  <td>{row.salon}</td>
                  <td>{row.service}</td>
                  <td>{row.date}</td>
                  <td>{row.time}</td>
                  <td>{row.amount}</td>
                  <td>
                    <span className={`status ${row.status.toLowerCase()}`}>
                      {row.status}
                    </span>
                  </td>
                  <td>
                    <button className="btn btn-sm btn-success me-1">View</button>
                    <button className="btn btn-sm btn-danger">Cancel</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}
      {/* Pagination */}
      <div className="pagination-container">
        <div className="page-info">
          Page {currentPage} of {totalPages}
        </div>

        <div className="pagination-buttons">
          <button
            className="page-arrow"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((prev) => prev - 1)}
          >
            ❮
          </button>

          <button className="page-number active">
            {currentPage}
          </button>

          <button
            className="page-arrow"
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage((prev) => prev + 1)}
          >
            ❯
          </button>
        </div>
      </div>

    </div>
  );
}