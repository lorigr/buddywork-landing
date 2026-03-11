"use client";

import { CircleX } from "lucide-react";
import posthog from "posthog-js";
import React, { ChangeEvent, useEffect, useRef, useState } from "react";

interface SearchProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  text: string;
}

export default function SearchBar({
  searchTerm,
  onSearchChange,
  text,
}: SearchProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [placeholder, setPlaceholder] = useState(text);

  const handleSearchChange = (event: ChangeEvent<HTMLInputElement>) => {
    onSearchChange(event.target.value);
  };

  const sendEvent = () => {
    posthog.capture("search_bar_clicked");
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key === "k") {
        event.preventDefault();
        inputRef.current?.focus();
        scroll(0, 0);
        posthog.capture("search_bar_shortcut");
      } else if (event.key === "Escape") {
        onSearchChange("");
        inputRef.current?.blur();
      }
    };

    const os = navigator.platform.toLowerCase();
    const isDesktop = window.matchMedia("(min-width: 768px)").matches; // Adjust the breakpoint as needed

    if (isDesktop) {
      const keySuggestion = os.includes("mac") ? "⌘K" : "Ctrl+K";
      setPlaceholder(`${text} (${keySuggestion})`);
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const clearInput = () => {
    onSearchChange("");
    inputRef.current?.focus
      ? inputRef.current.focus()
      : inputRef.current?.blur();
  };

  return (
    <div className="mx-auto px-2 pt-5">
      <div className="relative">
        <input
          ref={inputRef}
          type="text"
          value={searchTerm}
          onChange={handleSearchChange}
          placeholder={placeholder}
          maxLength={40}
          className="mx-auto mb-2 w-full max-w-4xl rounded-sm border border-primary bg-card/[0.6] p-2 pe-9 placeholder-base-content/[0.6] backdrop-blur-lg focus:ring-primary"
          onClick={sendEvent}
        />
        {searchTerm && (
          <button
            className="absolute inset-y-0 end-0 flex h-full w-9 items-center justify-center rounded-e-lg border border-transparent pb-2 text-muted-foreground/80 ring-offset-background transition-shadow animate-in fade-in zoom-in-75 hover:text-foreground focus-visible:border-ring focus-visible:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/30 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:hidden lg:hidden"
            aria-label="Clear input"
            onClick={clearInput}
          >
            <CircleX size={16} strokeWidth={2} aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  );
}
