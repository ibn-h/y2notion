"use client";

import { useState } from "react";

function URLForm() {
  const [url, setUrl] = useState("");

  const handleSubmit = async (e: React.MouseEvent) => {
    e.preventDefault();

    const response = await fetch(
      "http://localhost:3000/api/youtube-to-markdown",
      {
        method: "POST",
        headers: {
          "Content-Type": "Application/json",
        },
        body: JSON.stringify({ URL: url }),
      },
    );

    const data = await response.json();
  };

  return (
    <div>
      <form action="submit" className="card p-6">
        <div className="mb-3">
          <input
            type="text"
            placeholder="YouTube video URL..."
            className="form-control text-xs"
            onChange={(e) => setUrl(e.target.value)}
            value={"https://www.youtube.com/watch?v=ba_vrnfalYE"}
          />
        </div>

        <button
          type="submit"
          className="btn btn-primary"
          onClick={(e) => handleSubmit(e)}
        >
          Submit
        </button>
      </form>
    </div>
  );
}

export default URLForm;
