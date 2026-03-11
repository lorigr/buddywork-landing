"use client";
import React, { useContext, useEffect, useState } from "react";
import {
  CredenzaContent,
  CredenzaHeader,
  CredenzaTitle,
  CredenzaDescription,
  CredenzaBody,
  CredenzaFooter,
  CredenzaClose,
} from "../webapp/Credenza";
import { LanguageContext } from "../language-provider";
import { FetchConstruct } from "@/fetch/constructFetch";
import { set } from "mongoose";
import { el } from "date-fns/locale";

interface ReadDataCredenzaProps {
  const_name: string;
  oldValues: undefined | globalConstructAverages;
  newValues: undefined | globalConstructAverages;
}

// TODO: FUTURE tradurre i testi in inglese
export default function ReadDataCredenza({
  const_name,
  oldValues,
  newValues,
}: ReadDataCredenzaProps) {
  const { language, translations } = useContext(LanguageContext);
  const { constructs, loading } = FetchConstruct();
  const [constructInfo, setConstructInfo] = useState<Construct | null>(null);

  useEffect(() => {
    let found_el = null;
    if (constructs && constructs.length > 0) {
      for (const el of constructs) {
        const names = el.construct;
        for (const name of names) {
          if (name.name === const_name) {
            found_el = el;
          }
        }
      }
    }
    console.log("found_el", found_el);
    setConstructInfo(found_el);
  }, [loading, const_name]);

  console.log("oldValues", oldValues);
  console.log("newValues", newValues);

  return (
    <>
      {!loading && (
        <CredenzaContent className="max-w-4xl rounded-t-2xl border-none bg-card">
          <CredenzaHeader>
            <CredenzaTitle className="text-left text-3xl text-primary lg:text-4xl">
              Come è cambiato il livello per {const_name}?
            </CredenzaTitle>
            <CredenzaDescription className="lg:text-xl">
              {constructInfo !== null && constructInfo.inverted && (
                <p>
                  Per questo costrutto una crescita è negativa, mentre una
                  diminuzione è positiva
                </p>
              )}
              {constructInfo !== null && !constructInfo.inverted && (
                <p>
                  Per questo costrutto una crescita è positiva, mentre una
                  diminuzione è negativa
                </p>
              )}
            </CredenzaDescription>
          </CredenzaHeader>
          <CredenzaBody className="font-medium lg:text-xl">
            {!oldValues ||
            !newValues ||
            oldValues.constructs.length === 0 ||
            newValues.constructs.length === 0 ? (
              <p>
                Non ci sono dati aggiornati per il costrutto{" "}
                {const_name.toLowerCase()} nell&apos;ultimo mese. Cerca sempre
                di invitare le persone a compilare il questionario per avere
                dati più precisi.
              </p>
            ) : (
              <div className="motion-preset-focus flex flex-col space-y-6 motion-duration-2000 motion-delay-200">
                <p>
                  Nel complesso il livello di {const_name} è passato da{" "}
                  <span className="font-black">
                    {Math.round(
                      oldValues.values.reduce((a, b) => a + b, 0) /
                        oldValues.values.length,
                    )}{" "}
                  </span>
                  negli ultimi 90 giorni a{" "}
                  <span className="font-black">
                    {Math.round(
                      newValues.values.reduce((a, b) => a + b, 0) /
                        newValues.values.length,
                    )}{" "}
                  </span>
                  nell&apos;ultimo mese, questo rappresenta un cambiamento del{" "}
                  <span className="font-black">
                    {Math.round(
                      newValues.values.reduce((a, b) => a + b, 0) /
                        newValues.values.length -
                        oldValues.values.reduce((a, b) => a + b, 0) /
                          oldValues.values.length,
                    )}
                  </span>
                  %.
                </p>
                {oldValues && oldValues.constructs.length > 0 && (
                  <p>
                    In particolare, se si osserva ciascun dipartimento, si può
                    notare che:
                    <ul className="mt-2 pl-2">
                      {oldValues.constructs.map((c, i) => (
                        <>
                          {/* {c === newValues.constructs[i] && (
                            <li key={i} className="pb-3 leading-tight">
                              <span className="font-black">{c}</span> è passato
                              da{" "}
                              <span className="font-black">
                                {Math.round(oldValues.values[i])}
                              </span>{" "}
                              negli ultimi 90 giorni a{" "}
                              <span className="font-black">
                                {Math.round(newValues.values[i])}
                              </span>{" "}
                              nell&apos;ultimo mese, questo rappresenta un
                              cambiamento del{" "}
                              <span className="font-black">
                                {Math.round(
                                  newValues.values[i] - oldValues.values[i],
                                )}
                              </span>
                              %.
                            </li>
                          )} */}
                          {newValues.constructs.indexOf(c) !== -1 && (
                            <li key={i} className="pb-3 leading-tight">
                              <span className="font-black">{c}</span> è passato
                              da{" "}
                              <span className="font-black">
                                {Math.round(oldValues.values[i])}
                              </span>{" "}
                              negli ultimi 90 giorni a{" "}
                              <span className="font-black">
                                {Math.round(
                                  newValues.values[
                                    newValues.constructs.indexOf(c)
                                  ],
                                )}
                              </span>{" "}
                              nell&apos;ultimo mese, questo rappresenta un
                              cambiamento del{" "}
                              <span className="font-black">
                                {Math.round(
                                  newValues.values[
                                    newValues.constructs.indexOf(c)
                                  ] - oldValues.values[i],
                                )}
                              </span>
                              %.
                            </li>
                          )}
                        </>
                      ))}
                    </ul>
                  </p>
                )}
              </div>
            )}
          </CredenzaBody>
          <CredenzaFooter className="py-5">
            <CredenzaClose asChild>
              <button className="underline lg:text-lg">
                {translations.close}
              </button>
            </CredenzaClose>
          </CredenzaFooter>
        </CredenzaContent>
      )}
    </>
  );
}
