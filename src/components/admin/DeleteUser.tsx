import { AiOutlineClose, AiOutlineCheck, AiFillDelete } from "react-icons/ai";
import React, { useState } from "react";
import { toast } from "sonner";

export default function DeleteUser({
  user,
  triggerDeleteUser,
}: {
  user: User;
  triggerDeleteUser: (id: string) => void;
}) {
  const [deleteIcon, setDeleteIcon] = useState(false);

  const changeIcon = () => {
    toast.warning("Sei sicuro di voler eliminare questo utente?");
    setDeleteIcon(!deleteIcon);
  };

  const deleteUser = () => {
    triggerDeleteUser(user._id);
  };

  return (
    <div className="font-xl float-left mx-auto">
      {!deleteIcon && (
        <button type="button" className="text-primary" onClick={changeIcon}>
          <AiFillDelete className="text-red" />
        </button>
      )}
      {deleteIcon && (
        <div className="flex flex-row gap-1">
          <button type="button" className="text-primary" onClick={deleteUser}>
            <AiOutlineCheck />
          </button>
          <button type="button" className="text-primary" onClick={changeIcon}>
            <AiOutlineClose />
          </button>
        </div>
      )}
    </div>
  );
}
