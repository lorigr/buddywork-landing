"use client";

import {
  fetchCompany,
  saveCompany,
  modifyCompanyDB,
} from "@/fetch/companyFetch";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import CompaniesTable from "@/components/sysytem/CompaniesTable";
import CompanyAddModal from "@/components/sysytem/CompanyAddModal";

export default function SystemUsers() {
  const [companies, setCompanies] = useState<Company[]>([]);

  useEffect(() => {
    fetchCompany().then((cpns) => {
      if (cpns.length === 0) {
        return <div>No companies found</div>;
      } else {
        setCompanies(cpns);
      }
    });
  }, []);

  const [showModal, setShowModal] = useState(false);
  const [modifyCompany, setModifyCompany] = useState<Company | undefined>(
    undefined,
  );

  async function addCompany(comp: Company) {
    if (modifyCompany) {
      const updatedCompanies = companies.map((c) =>
        c._id === modifyCompany._id ? comp : c,
      );
      const test = await modifyCompanyDB(comp);
      if (test) {
        setCompanies(updatedCompanies);
        toast.success("Azienda modificata con successo");
      } else {
        toast.error("Errore nella modifica dell'azienda");
      }
    } else {
      comp.activeUsers = 0;
      const updatedCompanies = [...companies, comp];
      const test = await saveCompany(comp);
      if (test) {
        setCompanies(updatedCompanies);
        toast.success("Azienda salvata con successo");
        window.location.reload();
      } else {
        toast.error("Errore nel salvataggio dell'azienda");
      }
    }
    setShowModal(false);
  }

  function openModalModify(c: Company) {
    setModifyCompany(c);
    setShowModal(true);
  }

  return (
    <div className="px-4 py-5 sm:px-6 lg:px-8">
      <div className="sm:flex sm:items-center">
        <div className="sm:flex-auto">
          <h1 className="font-2xl font-semibold leading-6 text-primary">
            Aziende
          </h1>
          <p className="mt-2 text-sm text-base-content/[0.8]">
            Qui puoi visualizzare tutte le aziende registrate nel sistema
          </p>
        </div>
        <div className="mt-4 sm:ml-16 sm:mt-0 sm:flex-none">
          <button
            type="button"
            onClick={() => setShowModal(true)}
            className="block rounded-md bg-primary px-3 py-2 text-center text-sm font-semibold text-white shadow-sm hover:bg-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            Aggiungi Azienda
          </button>
        </div>
      </div>
      <CompaniesTable companies={companies} openModifyModal={openModalModify} />
      <CompanyAddModal
        show={showModal}
        onClose={() => setShowModal(false)}
        onAdd={(cpny: Company) => addCompany(cpny)}
        modifyCompany={modifyCompany}
        company_id={modifyCompany?._id}
      />
    </div>
  );
}
