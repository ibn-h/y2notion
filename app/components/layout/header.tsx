"use client";

import Link from "next/link";
import { SignInButton, SignUpButton, UserButton, Show } from "@clerk/nextjs";

function Header() {
  return (
    <header className="flex justify-end items-center px-4 sm:px-6 py-4 gap-3 sm:gap-4 h-16 bg-surface border-b border-app">
      <Show when="signed-out">
        <SignInButton>
          <button className="btn btn-ghost text-sm">Sign In</button>
        </SignInButton>
        <SignUpButton>
          <button className="btn btn-accent text-sm">Sign Up</button>
        </SignUpButton>
      </Show>

      <Show when="signed-in">
        <div className="grid grid-cols-3 items-center w-full">
          <div className="flex items-center gap-3">
            <Link href="/dashboard" className="text-sm sm:text-base truncate">
              Dashboard
            </Link>
          </div>

          <Link href="/" className="flex justify-center">
            <h2 className="text-center text-sm sm:text-[22px] leading-tight whitespace-nowrap">
              <span className="hidden sm:inline">YouTubeToNotion.com</span>
              <span className="sm:hidden">Y2Notion</span>
            </h2>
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
