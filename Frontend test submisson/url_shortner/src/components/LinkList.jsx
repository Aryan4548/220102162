import React from "react";

export default function LinkList({ links }) {
  if (!links.length) return <p style={{ textAlign: "center" }}>No links yet 🚀</p>;

  return (
    <div>
      {links.map((link) => (
        <div key={link.code} className="link-card">
          <div>
            <strong>{window.location.origin}/{link.code}</strong>
            <br />
            <small style={{ color: "#444" }}>{link.url}</small>
          </div>
          <a
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              color: "#2575fc",
              fontWeight: "bold",
              textDecoration: "none",
            }}
          >
            Visit
          </a>
        </div>
      ))}
    </div>
  );
}
