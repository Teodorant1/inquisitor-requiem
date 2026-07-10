"use client";

import Link from "next/link";
import { useSession } from "next-auth/react";

export function AuthNavbarLink() {
  // status can be "loading", "authenticated", or "unauthenticated"
  const { data: session, status } = useSession();

  if (status === "loading") {
    return (
      <span className="animate-pulse text-sm text-gray-400">
        Checking access...
      </span>
    );
  }

  return (
    <>
      {/* <button
        onClick={() => {
          console.log(session?.user.id, status);
        }}
      >
        PRINT
      </button>{" "} */}
      <Link
        href="/Auth"
        className="rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-700"
      >
        {/* Fallback to email or name if username isn't explicitly augmented in your types */}
        {session?.user
          ? `USER: ${session.user.name ?? session.user.email}`
          : "Sign In / Sign Up"}
      </Link>
    </>
  );
}
