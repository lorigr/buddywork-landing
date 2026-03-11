"use client";

import * as React from "react";
import { useTheme } from "next-themes";

export default function ModeToggle() {
  const { theme, setTheme } = useTheme();

  return (
    <select
      value={theme}
      onChange={(e) => setTheme(e.target.value)}
      className="rounded-md bg-gray-200 p-2 dark:bg-gray-800"
    >
      <option value="light">Chiaro</option>
      <option value="dark">Scuro</option>
    </select>
  );
}
