import React from 'react';
import { Table } from 'react-bootstrap';

export default function MonitorBooking() {
  return (
    <div>
      <h2>Monitor Booking & Transactions</h2>
      <Table striped bordered hover className="mt-3">
        <thead>
          <tr>
            <th>#</th>
            <th>Booking ID</th>
            <th>User</th>
            <th>Salon</th>
            <th>Status</th>
            <th>Amount</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>1</td>
            <td>BKG123</td>
            <td>John Doe</td>
            <td>Salon A</td>
            <td>Completed</td>
            <td>$50</td>
          </tr>
          <tr>
            <td>2</td>
            <td>BKG124</td>
            <td>Jane Smith</td>
            <td>Salon B</td>
            <td>Pending</td>
            <td>$30</td>
          </tr>
        </tbody>
      </Table>
    </div>
  );
}
