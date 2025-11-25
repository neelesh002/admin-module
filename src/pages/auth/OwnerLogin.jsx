import React, { useState } from "react";

export default function OwnerLogin({ onOwnerLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please enter email and password!");
      return;
    }

    onOwnerLogin({ email, password });
  };

  return (
    <div className="login-container">
      <h2>Owner Login</h2>

      <form onSubmit={handleSubmit} className="login-form">
        <input
          type="email"
          placeholder="Owner Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Owner Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit">Login</button>

        <p style={{ marginTop: "10px" }}>
          New Owner? <a href="/register">Register here</a>
        </p>
      </form>
    </div>
  );
}
