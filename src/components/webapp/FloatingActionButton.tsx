import Link from "next/link";
import posthog from "posthog-js";
import React from "react";

export default function FloatingActionButton({
  constructId,
}: Readonly<{
  constructId: string;
}>) {
  return (
    <Link
      href={{
        pathname: "/client/quiz",
        query: { construct: constructId },
      }}
      className="fixed bottom-5 right-5"
    >
      <button
        className="rounded-full bg-primary p-3 shadow-lg"
        onClick={() =>
          posthog.capture("floating_action_button_clicked", {
            construct: constructId,
          })
        }
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6 text-white"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 6v6m0 0v6m0-6h6m-6 0H6"
          />
        </svg>
      </button>
    </Link>
  );
}
