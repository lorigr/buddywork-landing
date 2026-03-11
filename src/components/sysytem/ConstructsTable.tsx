import { deleteConstructDB } from "@/fetch/system";
import Link from "next/link";
import React from "react";
import { AiFillDelete } from "react-icons/ai";
import { BiEditAlt } from "react-icons/bi";

export default function QuizTable({
  constructs,
  setConstructs,
  openModal,
}: {
  constructs: ConstructDB[];
  setConstructs: (updatedConstructs: ConstructDB[]) => void; // Callback function type
  openModal: (activeConstruct: ConstructDB, modify: boolean) => void;
}) {
  const deleteConstruct = async (construct: ConstructDB) => {
    deleteConstructDB(construct).then((res) => {
      if (res?.status === 200) {
        const updatedConstructs = constructs.filter(
          (c) => c.name_id !== construct.name_id,
        );
        setConstructs(updatedConstructs);
      }
    });
    // cambia setConstructs con la nuova lista
    console.log(construct);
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
                  Nome inglese
                </th>

                <th
                  scope="col"
                  className="px-3 py-3.5 text-left text-sm font-semibold text-primary"
                >
                  Inverito
                </th>
                <th scope="col" className="relative py-3.5 pl-3 pr-4 sm:pr-0">
                  <span className="sr-only">Edit</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {constructs.map((c) => (
                <tr key={c.name_id.toString()}>
                  <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-primary sm:pl-0">
                    {c.name_id}
                  </td>

                  <td className="whitespace-nowrap px-3 py-4 text-sm text-base-content">
                    {c.inverted ? "Si" : "No"}
                  </td>
                  <td className="relative whitespace-nowrap py-4 pl-3 pr-4 text-right text-sm font-medium text-primary sm:pr-0">
                    <button
                      onClick={() => openModal(c, true)}
                      className="cursor-pointer text-primary hover:text-secondary"
                      data-tooltip-id="tooltip"
                      data-tooltip-content="Modifica costrutto"
                    >
                      <BiEditAlt />
                    </button>
                  </td>
                  <td className="relative whitespace-nowrap py-4 pl-3 pr-4 text-right text-sm font-medium text-primary sm:pr-0">
                    <button
                      onClick={() => deleteConstruct(c)}
                      className="cursor-pointer text-primary hover:text-secondary"
                      data-tooltip-id="tooltip"
                      data-tooltip-content="Elimina costrutto"
                    >
                      <AiFillDelete />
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
