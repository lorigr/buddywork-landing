"use client";
import { modifyDept } from "@/fetch/admin/company";
import React, { useEffect, useState } from "react";
import { toast } from "sonner";

export default function ChangeRole({
  user,
  userDept,
  setUserDept,
}: Readonly<{ user: User; userDept: string[]; setUserDept: any }>) {
  const [selectedRole, setSelectedRole] = useState(user.dept);

  const changeUserRole = async (
    event: React.ChangeEvent<HTMLSelectElement>,
  ) => {
    const newDept = event.target.value.toString();
    const test = await modifyDept(user._id, newDept);
    if (test) {
      toast.success("Dipartimento modificato con successo!");
      setUserDept(user, newDept);
    } else {
      toast.error("Errore nella modifica del dipartimento");
    }
  };

  useEffect(() => {
    setSelectedRole(user.dept);
  }, [user]);

  return (
    <select
      value={selectedRole}
      className="rounded-md border border-secondary bg-base-100 px-4 py-1"
      onChange={changeUserRole}
    >
      <option value="">Seleziona un dipartimento</option>
      {userDept.map((dept) => (
        <option key={dept} value={dept} className="text-base-content">
          {dept}
        </option>
      ))}
    </select>
  );
}
