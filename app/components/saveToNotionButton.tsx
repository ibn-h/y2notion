"use client";

import { stringify } from "querystring";
import { useState, useEffect } from "react";

function SaveToNotionButton({ summary }: { summary: string }) {
  const [locations, setLocations] = useState([]);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const init = async () => {
      const data = await fetch("/api/notion/auth-status").then((res) =>
        res.json(),
      );

      setIsAuthenticated(data.isAuthenticated);

      if (data.isAuthenticated) {
        const { pages, databases } = await fetch("/api/notion/locations").then(
          (res) => res.json(),
        );

        console.log(
          "Received locations: " +
            JSON.stringify(pages) +
            JSON.stringify(databases),
        );

        setLocations(databases);
      }
    };

    init();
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
  };

  return (
    <div>
      {locations.length > 0 && (
        <select className="input" id="">
          <option value="">Choose a location...</option>
          {locations.map((location: any) => (
            <option key={location.id} value={location.id}>
              {location.properties?.title?.title?.[0]?.plain_text ?? "Untitled"}
            </option>
          ))}
        </select>
      )}
      <button
        className="btn btn-accent"
        onClick={handleSave}
        disabled={!locations}
      >
        Save To Notion
      </button>
    </div>
  );
}

export default SaveToNotionButton;
