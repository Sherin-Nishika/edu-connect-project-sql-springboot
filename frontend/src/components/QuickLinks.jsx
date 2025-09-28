// src/components/QuickLinks.jsx
import React from "react";
import "./QuickLinks.css";

function QuickLinks({ links }) {
  return (
    <div className="quick-links-container">
      <h3 className="quick-links-title">📌 Quick Links</h3>
      <ul className="quick-links-list">
        {links.map((link, index) => (
          <li key={index}>
            {/* Removed target="_blank" and rel="noreferrer" */}
            <a href={link.url} className="quick-link-button">
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default QuickLinks;
