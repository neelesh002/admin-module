// src/Navbar.js
import React, { useState } from "react";
import './Navbar.css'
import {
  User,
  ChevronDown,
  ChevronUp,
  LogOut,
  Bell,
  Settings,
  Menu,
  X
} from "lucide-react";  // <-- ADDED Menu & X
import { NavLink, useNavigate } from "react-router-dom";

export default function Navbar({ isSidebarOpen, setIsSidebarOpen }) {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("crm_user");
    navigate("/admin-login", { replace: true });
  };

  const closeDropdown = () => {
    setIsProfileOpen(false);
  };

  return (
    <header
      className="navbar"
      style={{
        paddingLeft: "60px",
        paddingRight: "25px",
        height: "70px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        background: "#fff",
        borderBottom: "1px solid #e2e8f0",
        position: "relative",
        zIndex: 1000,
      }}
    >

      {/* 🔥 HAMBURGER BUTTON — MOBILE ONLY */}
      <button
        className="navbar-hamburger"
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
      >
        {isSidebarOpen ? <X size={26} /> : <Menu size={26} />}
      </button>

      {/* LEFT */}
      <div className="navbar-left">
        <h3 style={{ fontWeight: 600, color: "#1e293b" }}>
          Welcome, <span style={{ color: "#2563eb" }}>Admin</span>
        </h3>
      </div>

      {/* RIGHT */}
      <div
        className="navbar-right"
        style={{ display: "flex", alignItems: "center", gap: "20px" }}
      >
        {/* Bell */}
        <NavLink to="/admin/notifications">
          <Bell size={22} />
        </NavLink>

        {/* Profile */}
        <div style={{ position: "relative", cursor: "pointer" }}>
          <button
            onClick={() => setIsProfileOpen(!isProfileOpen)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              border: "none",
              background: "transparent",
            }}
          >
            <img
              src="https://i.pravatar.cc/40"
              alt="Profile"
              style={{ borderRadius: "50%", width: "40px", height: "40px" }}
            />

            {isProfileOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
          </button>

          {isProfileOpen && (
            <div
              style={{
                position: "absolute",
                top: "50px",
                right: 0,
                background: "#fff",
                borderRadius: "10px",
                boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                padding: "10px 0",
                width: "180px",
                zIndex: 1500,
              }}
            >
              <NavLink
                to="/admin/profile"
                onClick={closeDropdown}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  padding: "10px 15px",
                  color: "#334155",
                  textDecoration: "none",
                }}
              >
                <User size={16} /> View Profile
              </NavLink>

              <NavLink
                to="/admin/settings"
                onClick={closeDropdown}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  padding: "10px 15px",
                  color: "#334155",
                  textDecoration: "none",
                }}
              >
                <Settings size={16} /> Settings
              </NavLink>

              <button
                onClick={handleLogout}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  padding: "10px 15px",
                  width: "100%",
                  border: "none",
                  background: "transparent",
                  color: "black",
                  cursor: "pointer",
                }}
              >
                <LogOut size={16} /> Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
