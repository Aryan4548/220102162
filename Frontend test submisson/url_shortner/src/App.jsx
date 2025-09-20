import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Container, Typography } from "@mui/material";
import ShortenForm from "./components/ShortenForm";
import LinkList from "./components/LinkList";
import RedirectHandler from "./components/RedirectHandler";

export default function App() {
  const [links, setLinks] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("links") || "{}");
    const all = Object.entries(stored).map(([code, data]) => ({ code, ...data }));
    setLinks(all);
  }, []);

  function handleCreate(newLink) {
    setLinks((prev) => [newLink, ...prev]);
  }

  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={
            <Container maxWidth="md" sx={{ mt: 4 }}>
              <Typography variant="h4" gutterBottom>
                Simple URL Shortener
              </Typography>
              <ShortenForm onCreate={handleCreate} />
              <LinkList links={links} />
            </Container>
          }
        />
        <Route path="/:code" element={<RedirectHandler />} />
      </Routes>
    </Router>
  );
}
