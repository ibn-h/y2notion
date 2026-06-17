"use client";

import { useState } from "react";

function URLForm() {
  const [url, setUrl] = useState("https://www.youtube.com/watch?v=DHjqpvDnNGE");

  const handleSubmit = async (e: React.MouseEvent) => {
    e.preventDefault();

    console.log("Doing POST request with url: " + url);

    const response = await fetch(
      "http://localhost:3000/api/youtube-to-markdown",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ url }),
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
