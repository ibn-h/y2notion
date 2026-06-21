// app/dashboard/page.tsx
import { auth, clerkClient } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { ManageSubscriptionButton } from "../components/manageSubscriptionButton";
import { UpgradeButton } from "../components/upgradeButton";

export default async function DashboardPage() {
  const { userId } = await auth();
  if (!userId) redirect("/sign-in");

  const client = await clerkClient();
  const user = await client.users.getUser(userId);
  const isPro = !!user.privateMetadata.isPro;

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="card max-w-md mx-auto mt-8 p-4 w-fit">
        <h1>Account</h1>

        <div className="mt-4">
          <p className="text-label">Email</p>
          <p>{user.emailAddresses[0]?.emailAddress}</p>
        </div>

        <div className="mt-4">
          <p className="text-label">Plan</p>
          {isPro ? (
            <span className="badge-success">Pro</span>
          ) : (
            <span className="badge-neutral">Free</span>
          )}
        </div>

        <div className="mt-6">
          {isPro ? <ManageSubscriptionButton /> : <UpgradeButton />}
        </div>
      </div>
    </div>
  );
}
