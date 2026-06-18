"use client";

import { ParentLocation } from "../lib/notion";
import { useState, useEffect } from "react";

function SaveToNotionButton({ summary }: { summary: string }) {
  const [pages, setPages] = useState([]);
  const [datasource, setDataSources] = useState([]);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState<ParentLocation>();

  useEffect(() => {
    const init = async () => {
      const data = await fetch("/api/notion/auth-status").then((res) =>
        res.json(),
      );

      setIsAuthenticated(data.isAuthenticated);

      if (data.isAuthenticated) {
        const { pages, data_sources } = await fetch(
          "/api/notion/locations",
        ).then((res) => res.json());

        console.log(
          "Received locations: " +
            JSON.stringify(pages) +
            JSON.stringify(data_sources),
        );

        setPages(pages);
        setDataSources(data_sources);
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
      body: JSON.stringify({ content: summary, location: selectedLocation }),
    });
  };

  const handleSelect = (e: React.ChangeEvent) => {
    const [type, id] = e.target.value.split(":");

    setSelectedLocation({ type, id });
  };

  return (
    <div>
      {isAuthenticated && (
        <select
          className="input"
          onChange={(e) =>
            setSelectedLocation({
              type: "data_source_id",
              data_source_id: e.target.value,
            })
          }
        >
          <option value="">Choose a location...</option>
          <optgroup label="Pages">
            {pages.map((page: any) => (
              <option key={page.id} value={`page_id:${page.id}`}>
                {page.properties?.title?.title?.[0]?.plain_text || "Untitled"}
              </option>
            ))}
          </optgroup>
          <optgroup label="Data Sources">
            {datasource.map((ds: any) => (
              <option key={ds.id} value={`data_source_id:${ds.id}`}>
                {ds.title?.[0]?.plain_text ?? "Untitled"}
              </option>
            ))}
          </optgroup>
        </select>
      )}
      <button className="btn btn-accent" onClick={handleSave} disabled={!pages}>
        Save To Notion
      </button>
    </div>
  );
}

export default SaveToNotionButton;
