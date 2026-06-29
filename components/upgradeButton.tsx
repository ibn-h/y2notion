// components/UpgradeButton.tsx
"use client";

export function UpgradeButton() {
  const handleUpgrade = async () => {
    const response = await fetch("/api/stripe/checkout", { method: "POST" });
    if (!response.ok) throw new Error("Failed to create checkout session");

    const { url } = await response.json();
    window.location.href = url;
  };

  return (
    <button className="btn-accent" onClick={handleUpgrade}>
      Upgrade to Pro
    </button>
  );
}
