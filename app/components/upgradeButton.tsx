// components/UpgradeButton.tsx
"use client";

export function UpgradeButton() {
  const handleUpgrade = async () => {
    const { url } = await fetch("/api/stripe/checkout", {
      method: "POST",
    }).then((r) => r.json());
    window.location.href = url;
  };

  return (
    <button className="btn-accent" onClick={handleUpgrade}>
      Upgrade to Pro
    </button>
  );
}
