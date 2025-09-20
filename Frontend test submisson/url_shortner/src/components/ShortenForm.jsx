import React, { useState } from "react";
import { TextField, Button, Box } from "@mui/material";

export default function ShortenForm({ onCreate }) {
  const [url, setUrl] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!url) return;

    const code = Math.random().toString(36).substring(7);
    const newLink = { code, url };

    const stored = JSON.parse(localStorage.getItem("links") || "{}");
    stored[code] = { url };
    localStorage.setItem("links", JSON.stringify(stored));

    onCreate(newLink);
    setUrl("");
  }

  return (
    <Box
      component="form"
      onSubmit={handleSubmit}
      sx={{
        display: "flex",
        gap: 2,
        mb: 3,
        flexDirection: { xs: "column", sm: "row" },
      }}
    >
      <TextField
        label="Paste your long URL"
        variant="outlined"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        fullWidth
        required
      />
      <Button
        type="submit"
        variant="contained"
        sx={{
          background: "linear-gradient(135deg, #6a11cb, #2575fc)",
          fontWeight: "bold",
          px: 3,
        }}
      >
        Shorten
      </Button>
    </Box>
  );
}
