"use client";

import { useState, useEffect } from "react";

function SaveToNotionButton({ summary }: { summary: string }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    fetch("/api/notion/auth-status")
      .then((res) => res.json())
      .then((data) => {
        setIsAuthenticated(data.isAuthenticated);
        console.log(`User is authenticated: ${data.isAuthenticated}`);
      });
  }, []);

  const handleSave = async () => {
    if (!isAuthenticated) {
      window.location.href = "/api/notion/auth";
      return;
    }

    await fetch("/api/notion/create-page", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ content: summary }),
    });

    // API call to create Notion page
  };

  return (
    <button className="btn btn-secondary" onClick={handleSave}>
      Save To Notion
    </button>
  );
}

export default SaveToNotionButton;
