import React from "react";

function SaveToNotionButton() {
  const handleSave = async () => {
    window.location.href = "/api/notion/auth";
  };

  return (
    <button className="btn btn-secondary" onClick={handleSave}>
      Save To Notion
    </button>
  );
}

export default SaveToNotionButton;
