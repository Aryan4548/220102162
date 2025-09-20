import React, { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function RedirectHandler() {
  const { code } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const links = JSON.parse(localStorage.getItem("links") || "{}");
    const entry = links[code];

    if (!entry) {
      alert("Invalid short link!");
      navigate("/");
      return;
    }

    if (Date.now() > entry.expiresAt) {
      alert("This link has expired!");
      navigate("/");
      return;
    }

    window.location.href = entry.longUrl;
  }, [code, navigate]);

  return <p>Redirecting...</p>;
}
