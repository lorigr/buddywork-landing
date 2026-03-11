import React, { useContext, useState } from "react";
import { BiEditAlt } from "react-icons/bi";
import { MdOutlineDeleteOutline } from "react-icons/md";
import { Tooltip } from "react-tooltip";
import { toast } from "sonner";
import AddDeptModal from "./AddDeptModal";
import { deleteDept } from "@/fetch/admin/company";
import { AiFillNotification } from "react-icons/ai";
import SendNotifyPopUp from "./SendNotifyPopUp";
import { LanguageContext } from "../language-provider";

export default function CompanyDeptTable({
  depts,
  company,
}: {
  depts: string[];
  company: string;
}) {
  const { translations } = useContext(LanguageContext);
  const [showEditModal, setShowEditModal] = useState(false);
  const [detpModifying, setDeptModifying] = useState("");
  const [notifyPopUp, setNotifyPopUp] = useState(false);
  const [deptToNotify, setDeptToNotify] = useState("");

  function editName(dept: string) {
    setDeptModifying(dept);
    setShowEditModal(true);
  }

  function deleteName(q: string) {
    toast.warning(translations.are_you_sure, {
      action: {
        label: translations.delete,
        onClick: () =>
          deleteDept(company, q).then((res) => {
            if (res?.status === 200) {
              toast.success(translations.done);
              window.location.reload();
            }
            if (res?.status === 400) {
              toast.error(translations.error);
            }
          }),
      },
    });
  }

  function togglePopup(dept?: string) {
    return () => {
      setDeptToNotify(dept!);
      setNotifyPopUp(!notifyPopUp);
    };
  }

  return (
    <div className="mt-8 space-y-6">
      <div className="overflow-hidden rounded-lg shadow ring-1 ring-black ring-opacity-5">
        <div className="overflow-x-auto">
          <div className="inline-block min-w-full align-middle">
            <table className="min-w-full divide-y divide-gray-300">
              <thead className="bg-primary">
                <tr>
                  <th
                    scope="col"
                    className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-base-content sm:pl-6"
                  >
                    {translations.dept_name}
                  </th>
                  <th
                    scope="col"
                    className="relative py-3.5 pl-3 pr-4 text-base-content sm:pr-6"
                  >
                    <span className="sr-only">Azioni</span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 bg-card/[0.4]">
                {depts.flat().map((q) => (
                  <tr key={q} className="transition-colors">
                    <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-base-content sm:pl-6">
                      {q}
                    </td>
                    <td className="whitespace-nowrap py-4 pl-3 pr-4 text-right text-sm sm:pr-6">
                      <div className="flex items-center justify-end gap-3">
                        <button
                          onClick={() => editName(q)}
                          className="inline-flex items-center rounded-md p-2 text-primary transition-colors hover:bg-primary/10"
                          data-tooltip-id="tooltip"
                          data-tooltip-content={translations.edit}
                        >
                          <BiEditAlt className="h-5 w-5" />
                          <span className="sr-only">Modifica</span>
                        </button>
                        <button
                          onClick={() => deleteName(q)}
                          className="inline-flex items-center rounded-md p-2 text-red-500 transition-colors hover:bg-red-500/10"
                          data-tooltip-id="tooltip"
                          data-tooltip-content={translations.delete}
                        >
                          <MdOutlineDeleteOutline className="h-5 w-5" />
                          <span className="sr-only">Elimina</span>
                        </button>
                        {/* <button
                          type="button"
                          onClick={togglePopup(q)}
                          className="text-slate-500 hover:text-slate-400"
                          data-tooltip-id="tooltip"
                          data-tooltip-content={translations.send_notification}
                        >
                          <AiFillNotification className="h-5 w-5" />
                        </button> */}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {depts.length === 0 && (
              <div className="flex items-center justify-center py-12 text-sm text-gray-500 dark:text-gray-400">
                {translations.no_dept_registered}
              </div>
            )}
          </div>
        </div>
      </div>

      <Tooltip id="tooltip" />
      {notifyPopUp && (
        <SendNotifyPopUp
          closePopup={togglePopup()}
          company={company}
          dept={deptToNotify}
        />
      )}
      <AddDeptModal
        company={company}
        isOpen={showEditModal}
        onClose={() => setShowEditModal(false)}
        dept={detpModifying}
      />
    </div>
  );
}
