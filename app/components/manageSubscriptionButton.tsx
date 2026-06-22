"use client";

import { toast } from "sonner";

export function ManageSubscriptionButton() {
  const handleManage = async () => {
    try {
      const response = await fetch("/api/stripe/portal", {
        method: "POST",
      });

      const data = await response.json();

      if (!response.ok) throw new Error("Failed to to create portal session");

      window.location.href = data.url;
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong while trying to open stripe portal.");
    }
  };

  return (
    <button className="btn-ghost" onClick={handleManage}>
      Manage subscription
    </button>
  );
}
