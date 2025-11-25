import React, { useState } from "react";
import "./Salons.css";
import { FaCheckCircle, FaTimesCircle } from "react-icons/fa";

export default function ManageSalons() {
  const [search, setSearch] = useState("");
  const [entries, setEntries] = useState(5);
  const [currentPage, setCurrentPage] = useState(1);

  const [salons, setSalons] = useState([
    {
      id: 1,
      owner: "Ravi Sharma",
      name: "Salon Luxe",
      location: "Main Branch",
      contact: "9876543210",
      time: "09:00 - 18:00",
      services: "Hair, Skin, Nails",
      status: "Pending",
    },
    {
      id: 2,
      owner: "Priya Verma",
      name: "Beauty Bliss",
      location: "Downtown Branch",
      contact: "8765432109",
      time: "10:00 - 19:00",
      services: "Hair Spa, Facial, Makeup",
      status: "Pending",
    },
    {
      id: 3,
      owner: "Amit Patel",
      name: "The Groom Studio",
      location: "City Center",
      contact: "9988776655",
      time: "08:30 - 17:30",
      services: "Beard, Haircut, Massage",
      status: "Pending",
    },
    {
      id: 4,
      owner: "Sneha Kapoor",
      name: "Glam Hub",
      location: "East Side",
      contact: "9871234567",
      time: "09:30 - 18:30",
      services: "Facial, Pedicure, Hair Color",
      status: "Pending",
    },
    {
      id: 5,
      owner: "Rahul Mehta",
      name: "Elite Cuts",
      location: "South Branch",
      contact: "9123456780",
      time: "10:00 - 19:30",
      services: "Hair Styling, Shaving, Spa",
      status: "Pending",
    },
    {
      id: 6,
      owner: "Divya Singh",
      name: "Mirror Magic",
      location: "Uptown Branch",
      contact: "9090909090",
      time: "09:00 - 18:00",
      services: "Hair, Makeup, Nails",
      status: "Pending",
    },
  ]);

  // Handle Status Change
  const updateStatus = (id, newStatus) => {
    setSalons((prev) =>
      prev.map((salon) =>
        salon.id === id ? { ...salon, status: newStatus } : salon
      )
    );
  };

  // Filter + Pagination
  const filteredSalons = salons.filter(
    (salon) =>
      salon.name.toLowerCase().includes(search.toLowerCase()) ||
      salon.owner.toLowerCase().includes(search.toLowerCase()) ||
      salon.location.toLowerCase().includes(search.toLowerCase())
  );

  const totalPages = Math.ceil(filteredSalons.length / entries);
  const startIndex = (currentPage - 1) * entries;
  const displayedSalons = filteredSalons.slice(
    startIndex,
    startIndex + entries
  );

  return (
    <div className="manage-salons-container">
      {/* Heading with Search */}
      <div className="header-bar">
        <h2 className="heading">Manage Salons</h2>
        <input
          type="text"
          className="search-bar-heading"
          placeholder="Search salon..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setCurrentPage(1);
          }}
        />
      </div>

      {/* Entries Selector */}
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
              <th>Owner Name</th>
              <th>Salon Name</th>
              <th>Location</th>
              <th>Contact No</th>
              <th>Time</th>
              <th>Type of Services</th>
              <th>Status</th> {/* NEW FIELD */}
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {displayedSalons.length > 0 ? (
              displayedSalons.map((salon) => (
                <tr key={salon.id}>
                  <td>{salon.id}</td>
                  <td>{salon.owner}</td>
                  <td>{salon.name}</td>
                  <td>{salon.location}</td>
                  <td>{salon.contact}</td>
                  <td>{salon.time}</td>
                  <td>{salon.services}</td>

                  {/* STATUS COLUMN */}
                  <td
                    style={{
                      fontWeight: "bold",
                      color:
                        salon.status === "Accepted"
                          ? "green"
                          : salon.status === "Rejected"
                          ? "red"
                          : "orange",
                    }}
                  >
                    {salon.status}
                  </td>

                  {/* ACTION BUTTONS */}
                  <td className="action-btns">
                    <button
                      className="btn-accept"
                      disabled={salon.status === "Accepted"}
                      onClick={() => updateStatus(salon.id, "Accepted")}
                    >
                      <FaCheckCircle /> Accept
                    </button>

                    <button
                      className="btn-reject"
                      disabled={salon.status === "Rejected"}
                      onClick={() => updateStatus(salon.id, "Rejected")}
                    >
                      <FaTimesCircle /> Reject
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="9" style={{ color: "#777", padding: "10px" }}>
                  No salons found.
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
