import React from "react";
import {
  Users,
  Scissors,
  BarChart,
  AlertTriangle,
  Settings,
  DollarSign,
  Tag,
  Activity,
} from "lucide-react";
import {
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  BarChart as BarGraph,
  Bar,
  Legend,
  ResponsiveContainer,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import "./Dashboard.css";

export default function Dashboard() {
  const bookingData = [
    { day: "Mon", bookings: 30 },
    { day: "Tue", bookings: 45 },
    { day: "Wed", bookings: 28 },
    { day: "Thu", bookings: 55 },
    { day: "Fri", bookings: 65 },
    { day: "Sat", bookings: 75 },
    { day: "Sun", bookings: 48 },
  ];

  const revenueData = [
    { month: "Jan", revenue: 42000 },
    { month: "Feb", revenue: 51000 },
    { month: "Mar", revenue: 48000 },
    { month: "Apr", revenue: 60000 },
    { month: "May", revenue: 72000 },
    { month: "Jun", revenue: 81000 },
  ];

  const serviceBookingData = [
    { service: "Haircut", bookings: 120 },
    { service: "Facial", bookings: 90 },
    { service: "Massage", bookings: 75 },
    { service: "Hair Color", bookings: 65 },
    { service: "Manicure", bookings: 55 },
  ];

  const recentActivities = [
    { id: 1, activity: "New user 'Riya' registered", time: "2 mins ago" },
    { id: 2, activity: "Salon 'Glam Studio' approved", time: "10 mins ago" },
    { id: 3, activity: "Booking #1023 completed", time: "25 mins ago" },
    { id: 4, activity: "Offer 'Festive Glow' added", time: "1 hr ago" },
    { id: 5, activity: "Payment ₹1200 received", time: "2 hrs ago" },
    { id: 6, activity: "Salon 'Royal Cuts' rejected", time: "3 hrs ago" },
    { id: 7, activity: "Complaint resolved for user #245", time: "4 hrs ago" },
    { id: 8, activity: "Admin updated commission settings", time: "5 hrs ago" },
    { id: 9, activity: "Salon 'Urban Hair' registered", time: "7 hrs ago" },
    { id: 10, activity: "New offer 'Winter Spark' created", time: "8 hrs ago" },
  ];

  const COLORS = ["#FF6B6B", "#FFD93D", "#6BCB77", "#4D96FF", "#9D4EDD"];

  return (
    <div className="admin-dashboard">
      <div className="dashboard-header">
        <h2>Admin Dashboard</h2>
        <p>Monitor and manage the entire platform from one place</p>
      </div>

      {/* ✅ Stats Cards */}
      <div className="stats-container">
        <div className="stat-card border-blue">
          <Users className="stat-icon" />
          <div>
            <h3>120</h3>
            <p>Total Users</p>
          </div>
        </div>

        <div className="stat-card border-green">
          <Scissors className="stat-icon" />
          <div>
            <h3>45</h3>
            <p>Total Salons</p>
          </div>
        </div>

        <div className="stat-card border-red">
          <BarChart className="stat-icon" />
          <div>
            <h3>₹58,200</h3>
            <p>Today's Revenue</p>
          </div>
        </div>

        <div className="stat-card border-yellow">
          <AlertTriangle className="stat-icon" />
          <div>
            <h3>8</h3>
            <p>Pending Complaints</p>
          </div>
        </div>
      </div>

      {/* ✅ Management Section */}
      <div className="management-section">
        <h3>Management Tools</h3>
        <div className="management-grid">
          <div className="manage-card">
            <Users className="manage-icon" />
            <h4>Manage Users</h4>
            <p>View, block or approve platform users</p>
          </div>

          <div className="manage-card">
            <Scissors className="manage-icon" />
            <h4>Manage Salons</h4>
            <p>Approve or reject new salon registrations</p>
          </div>

          <div className="manage-card">
            <DollarSign className="manage-icon" />
            <h4>Transactions</h4>
            <p>Monitor and verify all platform payments</p>
          </div>

          <div className="manage-card">
            <Tag className="manage-icon" />
            <h4>Offers & Coupons</h4>
            <p>Add or update festival and referral offers</p>
          </div>

          <div className="manage-card">
            <BarChart className="manage-icon" />
            <h4>Reports & Analytics</h4>
            <p>Track usage, revenue, and performance</p>
          </div>

          <div className="manage-card">
            <Settings className="manage-icon" />
            <h4>System Settings</h4>
            <p>Manage commissions and service categories</p>
          </div>
        </div>
      </div>

      {/* ✅ Charts Section */}
      <div className="charts-section">
        <h3>Analytical Overview</h3>
        <div className="charts-grid">
          {/* Weekly Booking Trends */}
          <div className="chart-box">
            <h4>📈 Weekly Booking Trends</h4>
            <ResponsiveContainer width="100%" height={250}>
              <AreaChart data={bookingData}>
                <defs>
                  <linearGradient id="colorBook" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ff4b5c" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#ff4b5c" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="day" />
                <YAxis />
                <CartesianGrid strokeDasharray="3 3" />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="bookings"
                  stroke="#ff4b5c"
                  fillOpacity={1}
                  fill="url(#colorBook)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Monthly Revenue Overview */}
          <div className="chart-box">
            <h4>💰 Monthly Revenue Overview</h4>
            <ResponsiveContainer width="100%" height={250}>
              <BarGraph data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="revenue" fill="#dc3545" radius={10} />
              </BarGraph>
            </ResponsiveContainer>
          </div>

          {/* ✅ Updated: Service Bookings Pie Chart + Recent Activity */}
          <div className="chart-box wide">
            <h4>💇 Weekly Service Bookings </h4>
            <div className="dual-section">
              {/* Pie Chart */}
              <div className="service-chart">
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={serviceBookingData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      outerRadius={120}
                      dataKey="bookings"
                      nameKey="service"
                      label={({ name }) => name}
                    >
                      {serviceBookingData.map((entry, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={COLORS[index % COLORS.length]}
                          stroke="#fff"
                          strokeWidth={2}
                        />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              {/* Recent Activity */}
              <div className="recent-activity scrollable">
                <h5>
                  <Activity size={18} className="me-1" /> Recent Activity
                </h5>
                <ul>
                  {recentActivities.map((act) => (
                    <li key={act.id}>
                      <span className="activity-text">{act.activity}</span>
                      <span className="activity-time">{act.time}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
