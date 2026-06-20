"use client";

export function ManageSubscriptionButton() {
  const handleManage = async () => {
    const { url } = await fetch("/api/stripe/portal", { method: "POST" }).then(
      (r) => r.json(),
    );
    window.location.href = url;
  };

  return (
    <button className="btn-ghost" onClick={handleManage}>
      Manage subscription
    </button>
  );
}
