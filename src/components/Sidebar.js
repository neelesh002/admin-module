// src/components/Sidebar.js
import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import "./Sidebar.css";

import {
  LayoutDashboard,
  Scissors,
  CalendarCheck,
  Users,
  CreditCard,
  Bell,
  MessageCircle,
  LogOut,
  Settings,
  ChevronDown,
  ChevronUp
} from "lucide-react";

export default function Sidebar({
  userRole,
  isSidebarOpen,
  setIsSidebarOpen,   // ✅ coming from Navbar now
}) {
  const [isServiceOpen, setIsServiceOpen] = useState(false);
  const [isStaffOpen, setIsStaffOpen] = useState(false);

  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("crm_user");
    localStorage.removeItem("adminToken");
    navigate("/admin-login", { replace: true });
  };

  return (
    <>
      {/* ======= SIDEBAR (NO TOGGLE BUTTON HERE ANYMORE) ======= */}
      <aside className={`sidebar ${isSidebarOpen ? "open" : ""}`}>
        <div className="logo-area">
          <Scissors size={30} color="#fff" />
          <h2 className="logo">Salon Dashboard</h2>
        </div>

        <nav>
          <NavLink to={`/${userRole}/dashboard`}>
            <LayoutDashboard size={18} /> <span>Dashboard</span>
          </NavLink>

          {/* OWNER MENUS */}
          {userRole === "owner" && (
            <>
              {/* SERVICES */}
              <div className="sidebar-dropdown-container">
                <button
                  onClick={() => setIsServiceOpen(!isServiceOpen)}
                  className={`sidebar-dropdown-toggle ${
                    isServiceOpen ? "open" : ""
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Scissors size={18} /> <span>Services</span>
                  </div>
                  {isServiceOpen ? (
                    <ChevronUp size={16} />
                  ) : (
                    <ChevronDown size={16} />
                  )}
                </button>

                {isServiceOpen && (
                  <div className="sidebar-dropdown-menu">
                    <NavLink to="/owner/add-service">➕ Add Service</NavLink>
                    <NavLink to="/owner/manage-services">
                      🧾 Manage Services
                    </NavLink>
                  </div>
                )}
              </div>

              {/* STAFF */}
              <div className="sidebar-dropdown-container">
                <button
                  onClick={() => setIsStaffOpen(!isStaffOpen)}
                  className={`sidebar-dropdown-toggle ${
                    isStaffOpen ? "open" : ""
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Users size={18} /> <span>Staff</span>
                  </div>
                  {isStaffOpen ? (
                    <ChevronUp size={16} />
                  ) : (
                    <ChevronDown size={16} />
                  )}
                </button>

                {isStaffOpen && (
                  <div className="sidebar-dropdown-menu">
                    <NavLink to="/owner/add-staff">👤 Add Staff</NavLink>
                    <NavLink to="/owner/manage-staff">🧾 Manage Staff</NavLink>
                  </div>
                )}
              </div>

              <NavLink to="/owner/bookings">
                <CalendarCheck size={18} /> <span>Bookings</span>
              </NavLink>

              <NavLink to="/owner/subscription">
                <CreditCard size={18} /> <span>Subscription</span>
              </NavLink>

              <NavLink to="/owner/notifications">
                <Bell size={18} /> <span>Notifications</span>
              </NavLink>

              <NavLink to="/owner/feedback">
                <MessageCircle size={18} /> <span>Feedback</span>
              </NavLink>
            </>
          )}

          {/* ADMIN MENUS */}
          {userRole === "admin" && (
            <>
              <NavLink to="/admin/users">
                <Users size={18} /> <span>Users</span>
              </NavLink>

              <NavLink to="/admin/salons">
                <Scissors size={18} /> <span>Salons</span>
              </NavLink>

              <NavLink to="/admin/bookings">
                <CalendarCheck size={18} /> <span>Bookings</span>
              </NavLink>

              <NavLink to="/admin/transactions">
                <CreditCard size={18} /> <span>Transactions</span>
              </NavLink>

              <NavLink to="/admin/complaints">
                <Bell size={18} /> <span>Complaints</span>
              </NavLink>
            </>
          )}

          <div className="logout-section">
            <NavLink to={`/${userRole}/settings`}>
              <Settings size={18} /> <span>Settings</span>
            </NavLink>

            <button className="logout-btn" onClick={handleLogout}>
              <LogOut size={18} /> <span>Logout</span>
            </button>
          </div>
        </nav>
      </aside>

      {/* ===== OVERLAY (click outside to close) ===== */}
      {isSidebarOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setIsSidebarOpen(false)}
        ></div>
      )}
    </>
  );
}
