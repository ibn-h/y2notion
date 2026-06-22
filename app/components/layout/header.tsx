// components/header.tsx
"use client";

import Link from "next/link";
import { SignInButton, SignUpButton, UserButton, Show } from "@clerk/nextjs";

function Header() {
  return (
    <header className="flex justify-end items-center px-6 py-4 gap-4 h-16 bg-surface border-b border-app">
      <Show when="signed-out">
        <SignInButton>
          <button className="btn btn-ghost">Sign In</button>
        </SignInButton>
        <SignUpButton>
          <button className="btn btn-accent">Sign Up</button>
        </SignUpButton>
      </Show>
      <Show when="signed-in">
        <div className="grid grid-cols-3 items-center w-full">
          <div className="flex items-center gap-3">
            <Link href="/dashboard">Dashboard</Link>
          </div>

          <Link href="/">
            <h2 className="text-center">YouTubeToNotion.com</h2>
          </Link>

          <div className="flex justify-end">
            <UserButton />
          </div>
        </div>
      </Show>
    </header>
  );
}

export default Header;
