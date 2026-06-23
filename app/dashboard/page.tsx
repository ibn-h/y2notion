import { auth, clerkClient } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { ManageSubscriptionButton } from "../components/manageSubscriptionButton";
import { UpgradeButton } from "../components/upgradeButton";
import { STRIPE_ENABLED } from "../lib/constants";

function formatDate(date: Date, locale: string) {
  return new Intl.DateTimeFormat(locale, {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(date);
}

export default async function DashboardPage() {
  console.log("DashboardPage");

  const { userId } = await auth();
  if (!userId) redirect("/sign-in");

  const client = await clerkClient();
  const user = await client.users.getUser(userId);
  const isPro = !!user.privateMetadata.isPro;

  const authResponse = await fetch(
    "http://localhost:3000/api/notion/auth-status",
  );
  if (!authResponse.ok) throw new Error("Failed to load notion auth status");

  const body = await authResponse.json();

  console.log(body);

  const { notionIsConnected } = body;

  return (
    <div className="min-h-screen bg-app p-4 sm:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-medium text-text">Account settings</h1>
          <p className="text-muted mt-1">
            Manage your profile and subscription
          </p>
        </div>

        {/* Account Card */}
        <div className="card mb-6">
          <div className="border-border">
            <h3 className="text-lg font-medium text-text mb-4">Profile</h3>
            <div className="space-y-4">
              <div>
                <label className="text-sm text-muted block mb-2">
                  Email address
                </label>
                <p className="text-text">
                  {user.emailAddresses[0]?.emailAddress}
                </p>
              </div>
              <div>
                <label className="text-sm text-muted block mb-2">
                  Creation date
                </label>
                <p className="text-text">
                  {formatDate(new Date(user.createdAt), navigator.language)}
                </p>
              </div>
              <div>
                <label className="text-sm text-muted block mb-2">
                  Notion workspace
                </label>

                {notionIsConnected ? (
                  <span className="badge-success">Connected</span>
                ) : (
                  <span className="badge-neutral">Not connected</span>
                )}
              </div>
            </div>
          </div>

          {STRIPE_ENABLED && (
            <>
              {/* Plan Section */}
              <div className="border-b border-border pb-6 mb-6">
                <h3 className="text-lg font-medium text-text mb-4">
                  Current plan
                </h3>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-text font-medium">
                      {isPro ? "Pro" : "Free"} plan
                    </p>
                    <p className="text-sm text-muted mt-1">
                      {isPro
                        ? "You have full access to all features"
                        : "Limited to basic features"}
                    </p>
                  </div>
                  {isPro ? (
                    <span className="badge-success">Active</span>
                  ) : (
                    <span className="badge-neutral">Standard</span>
                  )}
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3">
                {isPro ? <ManageSubscriptionButton /> : <UpgradeButton />}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
