"use client";

import { NotionPage, NotionDataSource } from "../lib/notion";
import { useState, useEffect } from "react";

function SaveToNotionButton({ summary }: { summary: string }) {
  const [pages, setPages] = useState<NotionPage[]>([]);
  const [dataSources, setDataSources] = useState<NotionDataSource[]>([]);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState<
    NotionPage | NotionDataSource
  >();

  useEffect(() => {
    const init = async () => {
      const data = await fetch("/api/notion/auth-status").then((res) =>
        res.json(),
      );

      setIsAuthenticated(data.isAuthenticated);

      if (data.isAuthenticated) {
        const { pages, dataSources } = await fetch(
          "/api/notion/locations",
        ).then((res) => res.json());

        console.log(
          "Received locations: " +
            JSON.stringify(pages) +
            JSON.stringify(dataSources),
        );

        setPages(pages);
        setDataSources(dataSources);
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

  const handleSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const [type, id] = e.target.value.split(":");

    const location =
      type == "p"
        ? pages.find((p) => p.id == id)
        : dataSources.find((ds) => ds.id == id);

    setSelectedLocation(location);
  };

  return (
    <div>
      {isAuthenticated && (
        <select className="input" onChange={handleSelect}>
          <option value="">Choose a location...</option>
          <optgroup label="Pages">
            {pages.map((page) => (
              <option key={page.id} value={"p:" + page.id}>
                {page.id}
              </option>
            ))}
          </optgroup>
          <optgroup label="Data Sources">
            {dataSources.map((ds) => (
              <option key={ds.id} value={"ds" + ds.id}>
                {ds.title}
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
