"use client";

import React, { useContext, useState, useEffect } from "react";
import ChangeRole from "./ChangeRole";
import { toast } from "sonner";
import ChangeDept from "./ChangeDept";
import { deleteUserDB } from "@/fetch/admin/company";
import { AiFillDelete, AiFillNotification } from "react-icons/ai";
import { sendNotificationById } from "@/fetch/notifications";
import { Tooltip } from "react-tooltip";
import { LanguageContext } from "../language-provider";
import { Button } from "@/components/ui/button";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";

export default function UsersView({
  users,
  setUsers,
  query,
  usersTypes,
  usersDept,
}: Readonly<{
  users: User[];
  setUsers: any;
  query: string;
  usersTypes: UserRoleDescription[];
  usersDept: string[];
}>) {
  const { translations } = useContext(LanguageContext);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(50);

  // Reset to first page whenever search query changes
  useEffect(() => {
    setCurrentPage(1);
  }, [query]);

  function deleteUser(id: string) {
    toast.warning(translations.are_you_sure, {
      action: {
        label: translations.delete,
        onClick: () => {
          deleteUserDB(id).then((res) => {
            if (res) {
              toast.success(translations.done);
              const tmp = users.filter((user) => user._id !== id);
              setUsers(tmp);
            } else {
              toast.error(translations.error);
            }
          });
        },
      },
    });
  }

  function changeUserDept() {
    return (user: User, dept: string) => {
      const tmp = users.map((item) => {
        if (item._id === user._id) {
          return { ...item, dept };
        }
        return item;
      });
      setUsers(tmp);
    };
  }

  function changeUserRole(user: User, role: UserRole) {
    const tmp = users.map((item) => {
      if (item._id === user._id) {
        return { ...item, role };
      }
      return item;
    });
    setUsers(tmp);
  }

  function notifyUser(id: string) {
    sendNotificationById(id);
  }

  // Filter users based on search query
  const filteredUsers = users.filter(
    (item) =>
      item?.firstName?.toLowerCase().includes(query.toLowerCase()) ||
      item?.lastName?.toLowerCase().includes(query.toLowerCase()) ||
      item.email.toLowerCase().includes(query.toLowerCase()),
  );

  // Calculate pagination
  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);
  const indexOfLastUser = currentPage * itemsPerPage;
  const indexOfFirstUser = indexOfLastUser - itemsPerPage;
  const currentUsers = filteredUsers.slice(indexOfFirstUser, indexOfLastUser);

  // Pagination handlers
  const nextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const prevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const firstPage = () => {
    setCurrentPage(1);
  };

  const lastPage = () => {
    setCurrentPage(totalPages);
  };

  return (
    <div className="mb-20 pt-4">
      {users.length > 0 && (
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
                      className="px-3 py-3.5 text-left text-sm font-semibold text-white"
                    >
                      {translations.department}
                    </th>
                    <th
                      scope="col"
                      className="px-3 py-3.5 text-left text-sm font-semibold text-white"
                    >
                      {translations.role}
                    </th>
                    <th
                      scope="col"
                      className="px-3 py-3.5 text-left text-sm font-semibold text-white"
                    >
                      {translations.actions}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10 bg-card/[0.4]">
                  {currentUsers.map((item) => (
                    <tr key={item._id}>
                      <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm sm:pl-6">
                        <div className="flex items-center gap-x-4">
                          <div className="h-8 w-8 rounded-full bg-gray-700" />
                          <div className="font-medium text-white">
                            {item.firstName}&nbsp;{item.lastName}
                          </div>
                        </div>
                      </td>
                      <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-300">
                        {item.email}
                      </td>
                      <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-300">
                        <ChangeDept
                          user={item}
                          userDept={usersDept}
                          setUserDept={changeUserDept()}
                        />
                      </td>
                      <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-300">
                        <ChangeRole
                          user={item}
                          usersTypes={usersTypes}
                          setUserRole={changeUserRole}
                        />
                      </td>
                      <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-300">
                        <div className="flex items-center gap-4">
                          {/* <button
                            type="button"
                            onClick={() => notifyUser(item._id)}
                            className="text-slate-500 hover:text-slate-400"
                            data-tooltip-id="tooltip"
                            data-tooltip-content={
                              translations.send_notification
                            }
                          >
                            <AiFillNotification className="h-5 w-5" />
                          </button> */}
                          <button
                            type="button"
                            onClick={() => deleteUser(item._id)}
                            className="text-red-500 hover:text-red-400"
                            data-tooltip-id="tooltip"
                            data-tooltip-content={translations.delete}
                          >
                            <AiFillDelete className="h-5 w-5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <Tooltip id="tooltip" />

          {/* Pagination Controls */}
          <div className="mt-4 flex items-center justify-between">
            <div className="text-sm text-base-content">
              {translations.showing} {indexOfFirstUser + 1}-
              {Math.min(indexOfLastUser, filteredUsers.length)}{" "}
              {translations.of} {filteredUsers.length}{" "}
              {translations.users ?? "users"}
            </div>

            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                disabled={currentPage === 1}
                onClick={prevPage}
              >
                <ChevronLeftIcon className="h-4 w-4" />
              </Button>
              <span className="mx-2 text-sm text-base-content">
                {currentPage} / {totalPages}
              </span>
              <Button
                variant="outline"
                size="sm"
                disabled={currentPage === totalPages || totalPages === 0}
                onClick={nextPage}
              >
                <ChevronRightIcon className="h-4 w-4" />
              </Button>
            </div>

            <div className="flex items-center space-x-2">
              <div>{translations.results_page}</div>
              <select
                className="h-8 rounded-md border border-input bg-transparent px-3 py-1 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring"
                value={itemsPerPage}
                onChange={(e) => {
                  setItemsPerPage(Number(e.target.value));
                  setCurrentPage(1);
                }}
              >
                <option value={10}>20</option>
                <option value={50}>50</option>
                <option value={100}>100</option>
                <option value={200}>200</option>
                <option value={500}>500</option>
              </select>
            </div>
          </div>
        </div>
      )}
      {users.length === 0 && (
        <div className="flex h-96 items-center justify-center text-2xl text-base-content">
          {translations.no_users_found}
        </div>
      )}
    </div>
  );
}
