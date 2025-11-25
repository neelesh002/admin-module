import React, { useState } from "react";
import "./Users.css";
import { FaEdit, FaTrash } from "react-icons/fa";

export default function ManageUsers() {
  const [search, setSearch] = useState("");
  const [entries, setEntries] = useState(5);
  const [currentPage, setCurrentPage] = useState(1);

  const [users, setUsers] = useState([
    {
      id: 1,
      profile: "https://i.pravatar.cc/40?img=1",
      name: "Ravi Sharma",
      email: "ravi@example.com",
      contact: "9876543210",
      address: "Pune, Maharashtra",
      dob: "1996-04-12",
      age: 28,
      gender: "Male",
    },
    {
      id: 2,
      profile: "https://i.pravatar.cc/40?img=2",
      name: "Priya Verma",
      email: "priya@example.com",
      contact: "8765432109",
      address: "Mumbai, Maharashtra",
      dob: "1998-03-22",
      age: 26,
      gender: "Female",
    },
    {
      id: 3,
      profile: "https://i.pravatar.cc/40?img=3",
      name: "Amit Patil",
      email: "amit@example.com",
      contact: "9988776655",
      address: "Nagpur, Maharashtra",
      dob: "1995-12-17",
      age: 29,
      gender: "Male",
    },
    {
      id: 4,
      profile: "https://i.pravatar.cc/40?img=4",
      name: "Sneha Kapoor",
      email: "sneha@example.com",
      contact: "9871234567",
      address: "Delhi",
      dob: "1999-09-03",
      age: 25,
      gender: "Female",
    },
  ]);

  // Delete user
  const deleteUser = (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      setUsers(users.filter((user) => user.id !== id));
    }
  };

  // Filter + Pagination
  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase()) ||
      user.contact.includes(search) ||
      user.address.toLowerCase().includes(search.toLowerCase())
  );

  const totalPages = Math.ceil(filteredUsers.length / entries);
  const startIndex = (currentPage - 1) * entries;
  const displayedUsers = filteredUsers.slice(startIndex, startIndex + entries);

  return (
    <div className="manage-users-container">

      {/* Header with Search */}
      <div className="header-bar">
        <h2 className="heading">Manage Users</h2>
        <input
          type="text"
          className="search-bar-heading"
          placeholder="Search user..."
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
              <th>Profile</th>
              <th>Name</th>
              <th>Email</th>
              <th>Contact</th>
              <th>Address</th>
              <th>DOB</th>
              <th>Age</th>
              <th>Gender</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {displayedUsers.length > 0 ? (
              displayedUsers.map((user) => (
                <tr key={user.id}>
                  <td>{user.id}</td>

                  {/* Profile Photo */}
                  <td>
                    <img
                      src={user.profile}
                      alt="profile"
                      className="user-profile-img"
                    />
                  </td>

                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.contact}</td>
                  <td>{user.address}</td>
                  <td>{user.dob}</td>
                  <td>{user.age}</td>
                  <td>{user.gender}</td>

                  <td className="action-btns">
                    <button className="btn-edit">
                      <FaEdit /> Edit
                    </button>

                    <button
                      className="btn-delete"
                      onClick={() => deleteUser(user.id)}
                    >
                      <FaTrash /> Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="10" style={{ color: "#777", padding: "12px" }}>
                  No users found.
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
