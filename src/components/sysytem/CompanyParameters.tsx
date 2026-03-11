"use client";
import { fetchCompanyParams, modifyCompanyParams } from "@/fetch/system";
import React, { use } from "react";
import { useEffect, useState } from "react";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { toast } from "sonner";

export default function CompanyParameters({
  company,
}: Readonly<{ company: string }>) {
  const [companyParameters, setCompanyParameters] = useState<CompanyParameters>(
    { deptPercentage: 0, minimunAnswers: 0 },
  );

  useEffect(() => {
    fetchCompanyParams(company).then((res) => {
      if (res!.status === 200) {
        res!.json().then((data) => {
          setCompanyParameters(data);
        });
      }
    });
  }, []);

  const sendParams = () => {
    console.log("companyParameters", companyParameters);
    modifyCompanyParams(company, companyParameters).then((res) => {
      if (res!.status === 200) {
        res!.json().then((data) => {
          toast.success("Dati modificati con successo");
        });
      }
    });
  };

  return (
    <div className="mx-auto flex w-full flex-col items-center p-4 text-center">
      <div className="flex flex-col items-center justify-center p-4 ">
        <div className="w-full text-center">
          <h1 className="text-3xl font-bold text-primary">
            Parametri aziendali
          </h1>
        </div>
      </div>
      <div className="flex w-full flex-col items-center  space-y-4 rounded-md bg-base-200/[0.4] p-4">
        <div className="w-full max-w-3xl">
          <label className="mb-2 block text-xl font-medium text-base-content">
            Percentuali dipartimenti (num di dipartimenti / num dipendenti &lt;
            percentuale)
          </label>
          <label className="mb-2 block pb-1 text-sm font-normal text-base-content">
            100% un dipartimento per persona, 0% un dipartimento per tutti
          </label>
          <Input
            type="number"
            className="mx-auto w-full max-w-xs bg-card"
            placeholder="Inserisci percentuale"
            min={0}
            max={100}
            step={0.1}
            value={companyParameters.deptPercentage * 100}
            onChange={(e) =>
              setCompanyParameters((prev) => ({
                ...prev,
                deptPercentage: Math.max(
                  0,
                  Math.min(1, parseFloat(e.target.value) / 100),
                ),
              }))
            }
          />
        </div>
        <div className="w-full max-w-3xl">
          <label className="mb-2 block text-xl font-medium text-base-content">
            Numero minimo di utenti per ogni dipartimento
          </label>
          <label className="mb-2 block pb-1 text-sm font-normal text-base-content">
            Per ogni dipartimento, il numero minimo di utenti che devono
            rispondere al questionario per essere considerato valido.
          </label>
          <Input
            type="number"
            className="mx-auto w-full max-w-xs bg-card"
            placeholder="Inserisci numero"
            min={0}
            step={1}
            value={companyParameters.minimunAnswers}
            onChange={(e) =>
              setCompanyParameters((prev) => ({
                ...prev,
                minimunAnswers: Math.max(0, parseInt(e.target.value)),
              }))
            }
          />
        </div>
        <Button onClick={() => sendParams()}>Salva</Button>
      </div>
    </div>
  );
}
