import React, { useEffect, useState } from "react";
import { format } from "date-fns";
import { Button } from "../ui/button";

export default function CompanyAddModal({
  show,
  onClose,
  onAdd,
  modifyCompany,
  company_id,
}: Readonly<{
  show: boolean;
  onClose: any;
  onAdd: any;
  modifyCompany: Company | undefined;
  company_id?: string;
}>) {
  const [companyData, setCompanyData] = useState<Company>({
    _id: "", // Add the 'id' property
    name: "",
    anonymus: false,
    iban: "",
    vat: "",
    description: "",
    psychologistDiscount: 0,
    expiredDate: new Date(),
    numberOfUsers: 0,
    quizzes: [],
  });

  useEffect(() => {
    setCompanyData({
      _id: modifyCompany?._id ?? "", // Add the 'id' property
      name: modifyCompany?.name ?? "",
      anonymus: modifyCompany?.anonymus ?? false,
      // iban: modifyCompany?.iban ?? "",
      iban: "",
      vat: modifyCompany?.vat ?? "",
      // psychologistDiscount: modifyCompany?.psychologistDiscount ?? 0,
      psychologistDiscount: 0,
      expiredDate: modifyCompany?.expiredDate || new Date(),
      numberOfUsers: modifyCompany?.numberOfUsers ?? 0,
      quizzes: modifyCompany?.quizzes ?? [],
      description: modifyCompany?.description ?? "",
    });
  }, [modifyCompany]);

  const handleSubmit = (e: { preventDefault: () => void }) => {
    e.preventDefault();
    onAdd(companyData);

    setCompanyData({
      _id: "", // Add the 'id' property
      name: "",
      anonymus: false,
      iban: "",
      vat: "",
      psychologistDiscount: 0,
      expiredDate: new Date(),
      numberOfUsers: 0,
      quizzes: [],
      description: "",
    });
    onClose();
  };

  return (
    <div
      className={`${
        show ? "" : "hidden"
      } fixed inset-0 z-50 flex items-center justify-center overflow-y-auto`}
    >
      <div className="fixed inset-0 transition-opacity" aria-hidden="true">
        <div className="absolute inset-0 bg-black opacity-75"></div>
      </div>
      <div className="w-full transform overflow-hidden rounded-lg bg-card shadow-xl transition-all sm:max-w-lg">
        <form onSubmit={handleSubmit} className="p-4">
          <h1 className="mb-2 text-lg font-semibold">Aggiungi Azienda</h1>
          <label htmlFor="title" className="mb-2 block">
            Nome:
            <input
              type="text"
              id="title"
              value={companyData.name}
              onChange={(e) =>
                setCompanyData({ ...companyData, name: e.target.value })
              }
              className="mt-1 w-full rounded-md border-primary bg-base-200 text-base-content"
              required
            />
          </label>
          <label htmlFor="anonymus" className="mb-2 block">
            Anonima:
            <input
              type="checkbox"
              id="anonymus"
              checked={companyData.anonymus}
              onChange={(e) =>
                setCompanyData({ ...companyData, anonymus: e.target.checked })
              }
              className="mt-1 w-full rounded-md border-primary bg-base-200 text-base-content"
            />
          </label>
          {/* <label htmlFor="iban" className="mb-2 block">
            IBAN:
            <input
              type="text"
              id="iban"
              value={companyData.iban}
              onChange={(e) =>
                setCompanyData({ ...companyData, iban: e.target.value })
              }
              className="mt-1 w-full rounded-md border-primary bg-base-200 text-base-content"
              required
            />
          </label> */}
          <label htmlFor="vat" className="mb-2 block">
            P. IVA:
            <input
              type="text"
              id="vat"
              value={companyData.vat}
              onChange={(e) =>
                setCompanyData({ ...companyData, vat: e.target.value })
              }
              className="mt-1 w-full rounded-md border-primary bg-base-200 text-base-content"
              required
            />
          </label>
          {/* <label htmlFor="psychologistDiscount" className="mb-2 block">
            Sconto Psicologo:
            <input
              type="number"
              id="psychologistDiscount"
              value={companyData.psychologistDiscount}
              onChange={(e) =>
                setCompanyData({
                  ...companyData,
                  psychologistDiscount: parseInt(e.target.value),
                })
              }
              className="mt-1 w-full rounded-md border-primary bg-base-200 text-base-content"
              required
            />
          </label> */}
          <label htmlFor="expiredDate" className="mb-2 block">
            Data scadenza:
            <input
              type="date"
              id="expiredDate"
              value={format(companyData.expiredDate, "yyyy-MM-dd")}
              onChange={(e) =>
                setCompanyData({
                  ...companyData,
                  expiredDate: new Date(e.target.value),
                })
              }
              className="mt-1 w-full rounded-md border-primary bg-base-200 text-base-content"
              required
            />
          </label>
          <label htmlFor="numberOfUsers" className="mb-2 block">
            Numero Utenti:
            <input
              type="number"
              id="numberOfUsers"
              value={companyData.numberOfUsers}
              onChange={(e) =>
                setCompanyData({
                  ...companyData,
                  numberOfUsers: parseInt(e.target.value),
                })
              }
              className="mt-1 w-full rounded-md border-primary bg-base-200 text-base-content"
              required
            />
          </label>
          <label htmlFor="description" className="mb-2 block">
            Descrizione:
            <textarea
              id="description"
              value={companyData.description}
              onChange={(e) =>
                setCompanyData({ ...companyData, description: e.target.value })
              }
              className="mt-1 w-full rounded-md border-primary bg-base-200 text-base-content"
            />
          </label>

          <div className="flex justify-end">
            <Button
              variant={"outline"}
              onClick={onClose}
              className="mr-2 rounded-md bg-base-100 px-4 py-2"
            >
              Annulla
            </Button>
            <Button
              variant={"default"}
              type="submit"
              className="rounded-md bg-primary px-4 py-2 text-base-content"
            >
              Conferma
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
