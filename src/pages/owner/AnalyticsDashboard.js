import React, { useState } from "react";
import { Card, Row, Col, Table, Pagination } from "react-bootstrap";
import { Line, Bar, Pie } from "react-chartjs-2";
import "../../main.css";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

export default function AnalyticsDashboard() {
  // ----- Daily & Monthly Sales -----
  const salesData = {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    datasets: [
      {
        label: "Daily Sales (₹)",
        data: [8000, 9500, 7000, 11000, 12000, 15000, 13000],
        borderColor: "#0F736B",
        backgroundColor: "#0F736B90",
        fill: true,
        tension: 0.3,
      },
    ],
  };

  const monthlySalesData = {
    labels: [
      "Jan", "Feb", "Mar", "Apr", "May", "Jun",
      "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
    ],
    datasets: [
      {
        label: "Monthly Sales (₹)",
        data: [
          90000, 105000, 98000, 112000, 130000, 125000,
          150000, 142000, 138000, 155000, 160000, 175000,
        ],
        backgroundColor: "#0F736B",
      },
    ],
  };

  // ----- Revenue by Service -----
  const serviceRevenue = {
    labels: ["Haircut", "Facial", "Hair Color", "Spa", "Manicure", "Pedicure"],
    datasets: [
      {
        data: [40000, 25000, 30000, 20000, 15000, 10000],
        backgroundColor: [
          "#0F736B",
          "#17A2B8",
          "#FFC107",
          "#DC3545",
          "#6610F2",
          "#20C997",
        ],
      },
    ],
  };

  // ----- Staff Performance -----
  const staffPerformance = [
    { id: 1, name: "Priya", clients: 42, revenue: 48000 },
    { id: 2, name: "Rahul", clients: 36, revenue: 42000 },
    { id: 3, name: "Neha", clients: 29, revenue: 34000 },
    { id: 4, name: "Amit", clients: 25, revenue: 30000 },
  ];

  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 4;
  const totalPages = Math.ceil(staffPerformance.length / rowsPerPage);

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) setCurrentPage(page);
  };

  const indexOfLastRow = currentPage * rowsPerPage;
  const indexOfFirstRow = indexOfLastRow - rowsPerPage;
  const currentRows = staffPerformance.slice(indexOfFirstRow, indexOfLastRow);

  return (
    <div className="container-fluid p-3">
      {/* Header */}
      <div
        className="d-flex justify-content-between align-items-center mb-4 p-3 rounded"
        style={{ backgroundColor: "#0F736B" }}
      >
        <h3 className="fw-bold text-white m-0">Analytics Dashboard</h3>
      </div>

      {/* Summary Cards */}
      <Row className="mb-4">
        <Col lg={4} md={6} sm={12}>
          <Card
            className="text-white shadow border-0"
            style={{ backgroundColor: "#ebbc6bff" }}
          >
            <Card.Body>
              <h5 className="fw-bold mb-2">Daily Sales Overview</h5>
              <h3>₹12,500</h3>
              <p className="mb-0">Compared to yesterday: +8%</p>
            </Card.Body>
          </Card>
        </Col>

        <Col lg={4} md={6} sm={12}>
          <Card
            className="text-white shadow border-0"
            style={{ backgroundColor: "#ebbc6bff" }}
          >
            <Card.Body>
              <h5 className="fw-bold mb-2">Monthly Sales Trend</h5>
              <h3>₹1,45,000</h3>
              <p className="mb-0">Growth this month: +12%</p>
            </Card.Body>
          </Card>
        </Col>

        <Col lg={4} md={6} sm={12}>
          <Card
            className="text-white shadow border-0"
            style={{ backgroundColor: "#ebbc6bff" }}
          >
            <Card.Body>
              <h5 className="fw-bold mb-2">Revenue by Service</h5>
              <h3>₹2,80,000</h3>
              <p className="mb-0">Top service: Haircut</p>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Graphs and Tables */}
      <Row className="gy-4">
        {/* Daily Sales */}
        <Col lg={6}>
          <Card className="shadow border-0">
            <Card.Header
              className="fw-bold text-white"
              style={{ backgroundColor: "rgba(25, 73, 69, 1)" }}
            >
              Daily Sales Overview
            </Card.Header>
            <Card.Body>
              <Line data={salesData} />
            </Card.Body>
          </Card>
        </Col>

        {/* Monthly Sales */}
        <Col lg={6}>
          <Card className="shadow border-0">
            <Card.Header
              className="fw-bold text-white"
              style={{ backgroundColor: "rgba(25, 73, 69, 1)" }}
            >
              Monthly Sales Trend
            </Card.Header>
            <Card.Body>
              <Bar data={monthlySalesData} />
            </Card.Body>
          </Card>
        </Col>

        {/* Revenue by Service (label below chart) */}
        <Col lg={6}>
          <Card className="shadow border-0 text-center">
            <Card.Header
              className="fw-bold text-white"
              style={{ backgroundColor: "rgba(25, 73, 69, 1)" }}
            >
              Revenue by Service
            </Card.Header>
            <Card.Body>
              <div style={{ height: "300px" }}>
                <Pie
                  data={serviceRevenue}
                  options={{
                    plugins: {
                      legend: {
                        position: "bottom", // 👈 label below chart
                      },
                    },
                  }}
                />
              </div>
            </Card.Body>
          </Card>
        </Col>

        {/* Staff Performance Table with Pagination */}
        <Col lg={6}>
          <Card className="shadow border-0">
            <Card.Header
              className="fw-bold text-white"
              style={{ backgroundColor: "rgba(25, 73, 69, 1)" }}
            >
              Staff Performance & Footfall
            </Card.Header>
            <Card.Body className="p-0">
              <Table striped hover bordered responsive className="mb-0 table-right-border">
                <thead className="table-dark">
                  <tr>
                    <th>#</th>
                    <th>Staff</th>
                    <th>Clients Served</th>
                    <th>Revenue (₹)</th>
                  </tr>
                </thead>
                <tbody>
                  {currentRows.map((s) => (
                    <tr key={s.id}>
                      <td>{s.id}</td>
                      <td>{s.name}</td>
                      <td>{s.clients}</td>
                      <td>{s.revenue.toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </Table>
              {/* Pagination */}
              <div className="d-flex justify-content-between align-items-center p-3">
                <span className="fw-semibold">
                  Page {currentPage} of {totalPages}
                </span>
                <Pagination className="mb-0">
                  <Pagination.Prev onClick={() => handlePageChange(currentPage - 1)} disabled={currentPage === 1} />
                  <Pagination.Item active>{currentPage}</Pagination.Item>
                  <Pagination.Next onClick={() => handlePageChange(currentPage + 1)} disabled={currentPage === totalPages} />
                </Pagination>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  );
}
