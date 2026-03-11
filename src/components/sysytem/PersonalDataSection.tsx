"use client";
import {
  addCompanyPersonalData,
  fetchCompanyPersonalData,
} from "@/fetch/system";
import React, { use, useEffect, useState } from "react";
import { toast } from "sonner";
import { Button } from "../ui/button";

export default function PersonalDataSection({
  company,
}: Readonly<{ company: string }>) {
  /**
   * Represents the personal data of a company.
   */
  const [companyPersonalData, setCompanyPersonalData] = useState<
    CompanyPersonalData[]
  >([]);

  useEffect(() => {
    fetchCompanyPersonalData(company).then((res) => {
      if (res!.status === 200) {
        res!.json().then((data) => {
          setCompanyPersonalData(data.companyPersonalData);
        });
      }
    });
  }, []);

  const handleSubmit = () => {
    addCompanyPersonalData(company, companyPersonalData).then((res) => {
      if (res!.status === 200) {
        toast.success("Informazioni aggiornate");
      }
    });
  };

  const addElement = () => {
    setCompanyPersonalData([
      ...companyPersonalData,
      { label: "", type: "string" },
    ]);
  };

  return (
    <div className="mx-auto w-full text-center">
      <div className="flex flex-col items-center justify-center p-4">
        <div className="w-full text-center">
          <h1 className="text-3xl font-bold text-primary">
            Informazioni anagrafiche
          </h1>
          <div>
            {companyPersonalData.map((data, key) => (
              <div
                className="my-4 flex  flex-col rounded-xl bg-base-200/[0.4] p-4"
                key={key}
              >
                <div className="my-2 mt-5 flex flex-row space-x-3">
                  <input
                    type="text"
                    id="tags"
                    placeholder="Nome campo"
                    value={data.label}
                    onChange={(e) =>
                      setCompanyPersonalData(
                        companyPersonalData.map((item, index) =>
                          index === key
                            ? { ...item, label: e.target.value }
                            : item,
                        ),
                      )
                    }
                    className="mt-1 w-full rounded-md border bg-base-200 p-2 placeholder-base-content/[0.7] focus:ring-primary"
                  />

                  <select
                    id="tipo"
                    value={data.type}
                    onChange={(e) =>
                      setCompanyPersonalData(
                        companyPersonalData.map((item, index) =>
                          index === key
                            ? { ...item, type: e.target.value }
                            : item,
                        ),
                      )
                    }
                    className="mt-1 w-full rounded-md border bg-base-200 p-2 placeholder-base-content/[0.7] focus:ring-primary"
                    required
                  >
                    <option value="">Seleziona un tipo</option>
                    <option value="string">Testo</option>
                    <option value="number">Numero</option>
                    <option value="date">Data</option>
                    <option value="select">Selezione</option>
                  </select>
                  <Button
                    variant={"destructive"}
                    onClick={() =>
                      setCompanyPersonalData(
                        companyPersonalData.filter(
                          (item, index) => index !== key,
                        ),
                      )
                    }
                  >
                    Elimina
                  </Button>
                </div>
                {data.type === "select" && (
                  <div className="flex flex-col space-x-3">
                    <div>
                      {data.options?.map((option, index) => {
                        return (
                          <div key={index} className="flex flex-row space-x-2">
                            <input
                              type="text"
                              value={option.label}
                              placeholder="Etichetta opzione"
                              onChange={(e) =>
                                setCompanyPersonalData(
                                  companyPersonalData.map((item, i) =>
                                    i === key
                                      ? {
                                          ...item,
                                          options: item.options?.map((o, j) =>
                                            j === index
                                              ? { ...o, label: e.target.value }
                                              : o,
                                          ),
                                        }
                                      : item,
                                  ),
                                )
                              }
                              className="mt-1 w-full rounded-md border bg-base-200 p-2 placeholder-base-content/[0.7] focus:ring-primary"
                            />
                            <input
                              type="text"
                              value={option.value}
                              placeholder="Valore opzione"
                              onChange={(e) =>
                                setCompanyPersonalData(
                                  companyPersonalData.map((item, i) =>
                                    i === key
                                      ? {
                                          ...item,
                                          options: item.options?.map((o, j) =>
                                            j === index
                                              ? { ...o, value: e.target.value }
                                              : o,
                                          ),
                                        }
                                      : item,
                                  ),
                                )
                              }
                              className="mt-1 w-full rounded-md border bg-base-200 p-2 placeholder-base-content/[0.7] focus:ring-primary"
                            />

                            <Button
                              variant={"destructive"}
                              onClick={() =>
                                setCompanyPersonalData(
                                  companyPersonalData.map((item, i) =>
                                    i === key
                                      ? {
                                          ...item,
                                          options: item.options?.filter(
                                            (o, j) => j !== index,
                                          ),
                                        }
                                      : item,
                                  ),
                                )
                              }
                            >
                              Elimina
                            </Button>
                          </div>
                        );
                      })}
                    </div>
                    <Button
                      onClick={() =>
                        setCompanyPersonalData(
                          companyPersonalData.map((item, i) =>
                            i === key
                              ? {
                                  ...item,
                                  options: [
                                    ...(item.options ?? []),
                                    { label: "", value: "" },
                                  ],
                                }
                              : item,
                          ),
                        )
                      }
                      className=" mt-2"
                    >
                      Aggiungi opzione
                    </Button>
                  </div>
                )}
              </div>
            ))}
          </div>
          <div className="mt-5">
            <div className="flex items-center justify-center space-x-3">
              <div>
                <Button onClick={addElement}>Aggiungi campo</Button>
              </div>
            </div>
            <div className="mx-auto mt-10 flex w-full flex-row justify-center space-x-2">
              <Button variant={"outline"}>Annulla</Button>
              <Button onClick={handleSubmit}>Modifica</Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
