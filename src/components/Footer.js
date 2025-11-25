import React from "react";

export default function Footer({ sidebarOpen }) {
  return (
    <footer
      className="footer-container"
      style={{
        backgroundColor: "#0E716A",
        color: "#ffffff",
        padding: "10px 30px",
        position: "fixed",
        bottom: 0,
        left: 0,
        width: "100%",
        zIndex: 5,
        fontSize: "14px",
        boxSizing: "border-box",
      }}
    >
      <div
        className={`footer-content footer-inner`}
        style={{
          marginLeft: sidebarOpen ? "240px" : "0px",
          paddingLeft: "190px", // desktop only
          textAlign: "center",
          transition: "0.3s ease",
        }}
      >
        <div>
          Copyright© {new Date().getFullYear()} by{" "}
          <span style={{ color: "#ffffff", fontWeight: "500" }}>
            Kavya Infoweb
          </span>
          . All right Reserved
        </div>

        <div>
          <a
            href="https://kavyainfoweb.com/"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              color: "#ff4500",
              fontWeight: "500",
              textDecoration: "none",
            }}
          >
            Design & Developed by Kavya Infoweb Pvt. Ltd
          </a>
        </div>
      </div>

      {/* MOBILE RESPONSIVE CSS */}
      <style>
        {`
          @media (max-width: 768px) {
            .footer-inner {
              margin-left: 0 !important;
              padding-left: 0 !important;
              text-align: center !important;
            }
          }

          @media (max-width: 480px) {
            .footer-inner {
              font-size: 12px !important;
              padding: 10px !important;
            }
          }
        `}
      </style>
    </footer>
  );
}

