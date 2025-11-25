import React from 'react';
import { Button } from 'react-bootstrap';

export default function Reports() {
  return (
    <div>
      <h2>Generate Reports</h2>
      <div className="mt-3">
        <Button variant="primary" className="me-2">Export CSV</Button>
        <Button variant="success">Export PDF</Button>
      </div>
    </div>
  );
}
