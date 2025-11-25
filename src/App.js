import React, { useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

// Components
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Profile from "./components/Profile";

// Login System
import Login from "./components/Login";
import ForgotPassword from "./components/ForgotPassword";

// Admin Pages
import AdminDashboard from "./pages/admin/Dashboard";
import Users from "./pages/admin/Users";
import Salons from "./pages/admin/Salons";
import BookingsAdmin from "./pages/admin/Bookings";
import Complaints from "./pages/admin/Complaints";
import Transactions from "./pages/admin/PaymentManagement";
import Settings from "./pages/admin/Settings";

import "./App.css";
import "./Dashboard.css";

function AppRoutes() {
  // 🔥 SIDEBAR STATE ADDED HERE
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <Routes>

      {/* ================= LOGIN SYSTEM ROUTES ================= */}
      <Route path="/admin-login" element={<Login />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />

      {/* ================= ADMIN PANEL LAYOUT ================= */}
      <Route
        path="/*"
        element={
          <div className="app-container">

            {/* 🔥 SIDEBAR RECEIVES TOGGLE PROPS */}
            <Sidebar
              userRole="admin"
              isSidebarOpen={isSidebarOpen}
              setIsSidebarOpen={setIsSidebarOpen}
            />

            <div className="main-content">

              {/* 🔥 NAVBAR RECEIVES SAME TOGGLE PROPS */}
              <Navbar
                userRole="admin"
                isSidebarOpen={isSidebarOpen}
                setIsSidebarOpen={setIsSidebarOpen}
              />

              <div className="page-content">
                <Routes>
                  <Route path="/admin/dashboard" element={<AdminDashboard />} />
                  <Route path="/admin/users" element={<Users />} />
                  <Route path="/admin/salons" element={<Salons />} />
                  <Route path="/admin/bookings" element={<BookingsAdmin />} />
                  <Route path="/admin/complaints" element={<Complaints />} />
                  <Route path="/admin/transactions" element={<Transactions />} />

                  {/* ADMIN PROFILE PAGE */}
                  <Route path="/admin/profile" element={<Profile />} />

                  {/* ADMIN SETTINGS PAGE */}
                  <Route path="/admin/settings" element={<Settings />} />

                  {/* DEFAULT ROUTE */}
                  <Route
                    path="/"
                    element={<Navigate to="/admin/dashboard" replace />}
                  />
                </Routes>
              </div>

              <Footer />
            </div>
          </div>
        }
      />
    </Routes>
  );
}

export default function App() {
  return (
    <Router>
      <AppRoutes />
    </Router>
  );
}
