"use client";

import Link from "next/link";
import { SignedIn, SignedOut, UserButton } from "@clerk/nextjs";

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-6 py-4 bg-white shadow-sm dark:bg-gray-900">
      <Link href="/" className="text-2xl font-bold text-blue-600 dark:text-blue-400">
        MindMate
      </Link>

      <div className="flex items-center space-x-4">
        {/* Show when user is not signed in */}
        <SignedOut>
          <Link
            href="/sign-in"
            className="text-gray-700 hover:text-blue-600 dark:text-gray-200 dark:hover:text-blue-400"
          >
            Sign In
          </Link>
          <Link
            href="/sign-up"
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
          >
          Get Started
          </Link>
        </SignedOut>

        {/* Show when user is signed in */}
        <SignedIn>
          <UserButton afterSignOutUrl="/" />
        </SignedIn>
      </div>
    </nav>
  );
}
