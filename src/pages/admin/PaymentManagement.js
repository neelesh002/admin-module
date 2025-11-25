import React, { useState } from "react";
import "./PaymentManagement.css";
 
export default function PaymentManagement() {
  const [search, setSearch] = useState("");
  const [entries, setEntries] = useState(5);
  const [currentPage, setCurrentPage] = useState(1);
 
  // Dummy Payment Data
  const payments = [
    {
      id: 1,
      salonName: "Salon Luxe",
      ownerName: "Ravi Sharma",
      service: "Haircut, Facial",
      client: "Neha Singh",
      amount20: "₹400",
      remaining: "₹1600",
      paymentMode: "UPI",
    },
    {
      id: 2,
      salonName: "Beauty Bliss",
      ownerName: "Priya Verma",
      service: "Makeup, Spa",
      client: "Anjali Gupta",
      amount20: "₹300",
      remaining: "₹1200",
      paymentMode: "Cash",
    },
    {
      id: 3,
      salonName: "The Groom Studio",
      ownerName: "Amit Patel",
      service: "Beard Trim, Haircut",
      client: "Rohit Mehta",
      amount20: "₹250",
      remaining: "₹1000",
      paymentMode: "Card",
    },
    {
      id: 4,
      salonName: "Glam Hub",
      ownerName: "Sneha Kapoor",
      service: "Facial, Pedicure",
      client: "Simran Kaur",
      amount20: "₹350",
      remaining: "₹1400",
      paymentMode: "UPI",
    },
    {
      id: 5,
      salonName: "Elite Cuts",
      ownerName: "Rahul Mehta",
      service: "Hair Styling, Shaving",
      client: "Vikas Sharma",
      amount20: "₹280",
      remaining: "₹1120",
      paymentMode: "Cash",
    },
  ];
 
  // Filter and Pagination
  const filtered = payments.filter(
    (item) =>
      item.salonName.toLowerCase().includes(search.toLowerCase()) ||
      item.ownerName.toLowerCase().includes(search.toLowerCase()) ||
      item.client.toLowerCase().includes(search.toLowerCase()) ||
      item.paymentMode.toLowerCase().includes(search.toLowerCase())
  );
 
  const totalPages = Math.ceil(filtered.length / entries);
  const startIndex = (currentPage - 1) * entries;
  const displayed = filtered.slice(startIndex, startIndex + entries);
 
  return (
    <div className="payment-container">
      {/* Header Section */}
      <div className="header-bar">
        <h2 className="heading">Manage Payments</h2>
        <input
          type="text"
          className="search-bar-heading"
          placeholder="Search salon, owner, or client..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setCurrentPage(1);
          }}
        />
      </div>
 
      {/* Toolbar */}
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
 
      {/* Table */}
      <div className="table-container">
        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Salon Name</th>
              <th>Owner Name</th>
              <th>Service</th>
              <th>Client</th>
              <th>Amount (20%)</th>
              <th>Remaining Amount</th>
              <th>Payment Mode</th>
            </tr>
          </thead>
          <tbody>
            {displayed.length > 0 ? (
              displayed.map((item) => (
                <tr key={item.id}>
                  <td>{item.id}</td>
                  <td>{item.salonName}</td>
                  <td>{item.ownerName}</td>
                  <td>{item.service}</td>
                  <td>{item.client}</td>
                  <td>{item.amount20}</td>
                  <td>{item.remaining}</td>
                  <td>{item.paymentMode}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="8" style={{ textAlign: "center", color: "#777" }}>
                  No records found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
 
      {/* Pagination */}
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
    </div>
  );
}