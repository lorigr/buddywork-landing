import Link from "next/link";
import React from "react";
import { format } from "date-fns";
import { toast } from "sonner";

export default function CompaniesTable({
  companies,
  openModifyModal,
}: {
  companies: Company[];
  openModifyModal: (c: Company) => void;
}) {
  const modifyQuestion = (c: Company) => () => {
    openModifyModal(c);
  };
  const shareLink = (c: Company) => () => {
    const inviteUrl =
      process.env.NEXT_PUBLIC_SHARE_URL + "/client/signup?company=" + c._id;
    navigator.clipboard.writeText(inviteUrl);
    toast.success("Link copiato, incollalo per condividere!");
  };

  return (
    <div className="mt-8 flow-root">
      <div className="-mx-4 -my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
        <div className="inline-block min-w-full py-2 align-middle sm:px-6 lg:px-8">
          <table className="min-w-full divide-y divide-gray-300">
            <thead>
              <tr>
                <th
                  scope="col"
                  className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-primary sm:pl-0"
                >
                  Nome
                </th>
                <th
                  scope="col"
                  className="px-3 py-3.5 text-left text-sm font-semibold text-primary"
                >
                  Questionari visibili
                </th>
                <th
                  scope="col"
                  className="px-3 py-3.5 text-left text-sm font-semibold text-primary"
                >
                  # questionari 30 gg
                </th>
                <th
                  scope="col"
                  className="px-3 py-3.5 text-left text-sm font-semibold text-primary"
                >
                  # utenti unici 30 gg
                </th>
                <th
                  scope="col"
                  className="px-3 py-3.5 text-left text-sm font-semibold text-primary"
                >
                  Utenti Registrati
                </th>
                <th
                  scope="col"
                  className="px-3 py-3.5 text-left text-sm font-semibold text-primary"
                >
                  Utenti Massimi
                </th>
                <th
                  scope="col"
                  className="px-3 py-3.5 text-left text-sm font-semibold text-primary"
                >
                  Data scadenza
                </th>
                <th
                  scope="col"
                  className="px-3 py-3.5 text-left text-sm font-semibold text-primary"
                >
                  Link invito
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {companies.map((c) => (
                <tr key={c._id}>
                  <Link href={`/client/system/${c.name}`}>
                    <td className="whitespace-nowrap py-4 pl-4 pr-3 text-lg font-black text-primary underline sm:pl-0">
                      {c.name}
                    </td>
                  </Link>
                  <td className="whitespace-nowrap px-3 py-4 text-sm text-base-content">
                    {c.quizzes.length}
                  </td>
                  <td className="whitespace-nowrap px-3 py-4 text-sm text-base-content">
                    {c.number_of_last_responses}
                  </td>
                  <td className="whitespace-nowrap px-3 py-4 text-sm text-base-content">
                    {c.unique_users}
                  </td>
                  <td className="whitespace-nowrap px-3 py-4 text-sm text-base-content">
                    {c.activeUsers}
                  </td>
                  <td className="whitespace-nowrap px-3 py-4 text-sm text-base-content">
                    {c.numberOfUsers}
                  </td>
                  <td className="whitespace-nowrap px-3 py-4 text-sm text-base-content">
                    {format(c.expiredDate, "dd/MM/yyyy")}
                  </td>
                  <td className="whitespace-nowrap px-3 py-4 text-sm font-medium text-primary">
                    <button
                      className="cursor-pointer text-primary"
                      onClick={shareLink(c)}
                    >
                      Copia
                    </button>
                  </td>
                  <td className="whitespace-nowrap px-3 py-4 text-sm font-medium text-primary">
                    <button
                      className="cursor-pointer text-primary"
                      onClick={modifyQuestion(c)}
                    >
                      Modifica
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
