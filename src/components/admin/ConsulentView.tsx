"use client";

import { deleteConsulentDB, fetchConsultants } from "@/fetch/admin/consulting";
import React, { useContext, useEffect, useState } from "react";
import { AiFillDelete } from "react-icons/ai";
import { toast } from "sonner";
import { LanguageContext } from "../language-provider";

interface Consulent {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
}

export default function ConsulentView({ companyId }: { companyId: string }) {
  const { translations } = useContext(LanguageContext);
  const [consulents, setConsulents] = useState<Consulent[]>([]);

  useEffect(() => {
    fetchConsultants(companyId).then((res) => {
      if (res?.status === 200) {
        res.json().then((data) => {
          setConsulents(data);
        });
      } else {
        toast.error(translations.error);
      }
    });
  }, []);

  function deleteUser(consulent_id: string) {
    toast.warning(translations.are_you_sure, {
      action: {
        label: translations.delete,
        onClick: () => {
          deleteConsulentDB(companyId, consulent_id).then((res) => {
            if (res?.status === 200) {
              setConsulents((prev) =>
                prev.filter((item) => item._id !== consulent_id),
              );
              toast.success(translations.done);
            } else {
              toast.error(translations.error);
            }
          });
        },
      },
    });
  }

  return (
    <div className="space-y-6 pt-10">
      {consulents.length > 0 && (
        <div className="overflow-x-auto">
          <div className="inline-block min-w-full align-middle">
            <div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5 sm:rounded-lg">
              <table className="min-w-full divide-y divide-white/10">
                <thead className="bg-primary">
                  <tr>
                    <th
                      scope="col"
                      className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-white sm:pl-6"
                    >
                      {translations.name}
                    </th>
                    <th
                      scope="col"
                      className="px-3 py-3.5 text-left text-sm font-semibold text-white"
                    >
                      Email
                    </th>
                    <th
                      scope="col"
                      className="relative py-3.5 pl-3 pr-4 sm:pr-6"
                    >
                      <span className="sr-only">{translations.actions}</span>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10 bg-card/[0.4]">
                  {consulents.map((item) => (
                    <tr key={item._id} className="hover:bg-gray-700/50">
                      <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm sm:pl-6">
                        <div className="flex items-center gap-x-4">
                          <div className="h-8 w-8 rounded-full bg-gray-700" />
                          <div className="font-medium text-white">
                            {item.firstName}&nbsp;{item.lastName}
                          </div>
                        </div>
                      </td>
                      <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-300">
                        <div className="font-mono">{item.email}</div>
                      </td>
                      <td className="relative whitespace-nowrap py-4 pl-3 pr-4 text-right text-sm sm:pr-6">
                        <button
                          type="button"
                          onClick={() => deleteUser(item._id)}
                          className="group rounded p-1 hover:bg-red-500/10"
                        >
                          <AiFillDelete className="h-5 w-5 text-red-500 group-hover:text-red-400" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {consulents.length === 0 && (
        <div className="flex h-96 items-center justify-center rounded-lg border border-dashed border-white/10 bg-gray-800/50">
          <div className="text-center">
            <h3 className="mt-2 px-4 text-2xl font-semibold text-primary">
              {translations.no_consultants}
            </h3>
          </div>
        </div>
      )}
    </div>
  );
}
