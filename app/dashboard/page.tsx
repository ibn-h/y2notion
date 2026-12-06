import { auth, clerkClient } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

function formatDate(date: Date, locale: string) {
  return new Intl.DateTimeFormat(locale, {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(date);
}

export default async function DashboardPage() {
  const { userId } = await auth();
  if (!userId) redirect("/sign-in");

  const client = await clerkClient();
  const user = await client.users.getUser(userId);

  const isNotionConnected = !!user.privateMetadata.notionAccessToken;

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

                {isNotionConnected ? (
                  <span className="badge-success">Connected</span>
                ) : (
                  <span className="badge-neutral">Not connected</span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
