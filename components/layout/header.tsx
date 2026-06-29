"use client";

import Link from "next/link";
import { SignInButton, SignUpButton, UserButton, Show } from "@clerk/nextjs";

function Header() {
  return (
    <header className="flex items-center px-4 sm:px-6 py-4 h-16 bg-surface border-b border-app">
      <div className="grid grid-cols-3 items-center w-full">
        <div className="flex items-center gap-3">
            <Show when="signed-in">
            <Link href="/dashboard" className="text-sm sm:text-base truncate">
              Dashboard
            </Link>
          </Show>
        </div>

        <Link
          href="/"
          className="flex justify-center text-center text-sm sm:text-[22px] leading-tight whitespace-nowrap font-medium"
          aria-label="Y2Notion home"
        >
          Y2Notion
        </Link>

        <div className="flex justify-end gap-3 sm:gap-4">
          <Show when="signed-out">
            <SignInButton>
              <button className="btn btn-ghost text-sm">Sign In</button>
            </SignInButton>
            <SignUpButton>
              <button className="btn btn-accent text-sm">Sign Up</button>
            </SignUpButton>
          </Show>
          <Show when="signed-in">
            <UserButton />
          </Show>
        </div>
      </div>
    </header>
  );
}

export default Header;
