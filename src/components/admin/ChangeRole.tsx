"use client";
import { modifyRole } from "@/fetch/admin/company";
import React, { useState } from "react";
import { toast } from "sonner";

export default function ChangeRole({
  user,
  usersTypes,
  setUserRole,
}: Readonly<{
  user: User;
  usersTypes: UserRoleDescription[];
  setUserRole: any;
}>) {
  async function changeUserRole(e: React.ChangeEvent<HTMLSelectElement>) {
    const newRole = e.target.value.toString();
    const test = await modifyRole(user._id, newRole);
    if (test) {
      setUserRole(user, newRole);
      toast.success("Dipartimento modificato con successo!");
    } else {
      toast.error("Errore nella modifica del dipartimento");
    }
  }

  return (
    <select
      value={user.role}
      className="rounded-md border border-secondary bg-base-100 px-8 py-1"
      onChange={changeUserRole}
    >
      {usersTypes.map((type) => (
        <option
          key={type.role}
          value={type.role}
          className="text-base-color"
          defaultValue={user.role}
        >
          {type.description}
        </option>
      ))}
    </select>
  );
}
