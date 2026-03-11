"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import ConstructsTable from "./ConstructsTable";
import ConstructAddModal from "./ConstructAddModal";
import { fetchConstructs } from "@/fetch/system";

export default function SystemUsers() {
  const [constructs, setConstructs] = useState<ConstructDB[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [modifyModal, setModifyModal] = useState<ConstructDB | undefined>();
  const [modify, setModify] = useState(false);

  useEffect(() => {
    fetchConstructs().then((res) => {
      if (res?.status === 200) {
        res.json().then((data) => {
          console.log(data);
          setConstructs(data);
        });
      }
    });
  }, []);

  function openModalWithConstruct(c: ConstructDB, modify: boolean = true) {
    setModifyModal(c);
    setModify(modify);
    setShowModal(true);
  }

  function updateConstructs(updatedConstructs: ConstructDB[]) {
    setConstructs(updatedConstructs);
  }

  return (
    <div className="px-4 py-5 sm:px-6 lg:px-8">
      <div className="sm:flex sm:items-center">
        <div className="sm:flex-auto">
          <h1 className="font-2xl font-semibold leading-6 text-primary">
            Costrutti
          </h1>
          <p className="mt-2 text-sm text-base-content/[0.8]">
            Qui puoi visualizzare tutte i costrutti presenti nel sistema
          </p>
        </div>
        <div className="mt-4 sm:ml-16 sm:mt-0 sm:flex-none">
          <button
            type="button"
            onClick={() => setShowModal(true)}
            className="block rounded-md bg-primary px-3 py-2 text-center text-sm font-semibold text-white shadow-sm hover:bg-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            Aggiungi Costrutto
          </button>
        </div>
      </div>
      <ConstructsTable
        constructs={constructs}
        setConstructs={updateConstructs}
        openModal={openModalWithConstruct}
      />
      <ConstructAddModal
        show={showModal}
        onClose={() => setShowModal(false)}
        onAdd={() => {
          toast.success("Costrutto aggiunto");
          setShowModal(false);
          fetchConstructs().then((res) => {
            if (res?.status === 200) {
              res.json().then((data) => {
                setConstructs(data);
              });
            }
          });
        }}
        modifyConstruct={modifyModal}
      />
    </div>
  );
}
