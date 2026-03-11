"use client";

import React from "react";

export default function FilterUsers({
  usersTypes,
}: Readonly<{ usersTypes: string[] }>) {
  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Utenti</h1>
        <div>
          {/* <select className="rounded-md border border-secondary bg-base-100 px-12 py-2">
            {usersTypes.map((type) => (
              <option key={type} value={type} className="text-base-color">
                {type}
              </option>
            ))}
          </select> */}
        </div>
      </div>
      <div className="mt-4">
        <input
          type="text"
          placeholder="Cerca utente"
          className="w-full rounded-md border border-gray-300 p-2"
        />
      </div>
    </div>
  );
}
