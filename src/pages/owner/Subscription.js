import React from "react";

export default function Subscription() {
  return (
    <div className="page">
      <h2>Subscription</h2>
      <div style={{ display: "flex", gap: "20px" }}>
        <div className="plan">
          <h4>Monthly</h4>
          <p>₹999 / month</p>
          <button className="btn-primary">Subscribe</button>
        </div>
        <div className="plan">
          <h4>Commission</h4>
          <p>2.5% / booking</p>
          <button className="btn-outline">Select</button>
        </div>
      </div>
    </div>
  );
}
