"use client";
import React, { useContext, useEffect, useState } from "react";
import { useSession, signOut } from "next-auth/react";
import { sendUserData } from "@/fetch/userSend";
import { toast } from "sonner";
import { fetchUserInfo } from "@/fetch/userFetch";
import { fetchCompanyPersonalData } from "@/fetch/system";
import { Button } from "../ui/button";
import SendNotification from "@/components/webapp/SendNotification";
import { LanguageContext } from "../language-provider";
import LanguageSwitch from "../sysytem/LanguageSwitch";
import IntegrationSection from "./IntegrationSection";

export default function UserOptions() {
  const { translations } = useContext(LanguageContext);
  const [companyPersonalData, setCompanyPersonalData] = useState<
    CompanyPersonalData[]
  >([]);

  const [userPersonalData, setUserPersonalData] = useState<PersonalInfo[]>([]);
  const { data: session } = useSession();

  const [formData, setFormData] = useState({
    name: "",
    surname: "",
    language: "it",
    email_notification: false,
  });

  const [loading, setLoading] = useState(true);

  const handleChange = (e: { target: { name: any; value: any } }) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const changeCheckbox = (name: string) => {
    return (e: { target: { checked: any } }) => {
      const { checked } = e.target;
      setFormData((prevData) => ({
        ...prevData,
        [name]: checked,
      }));
    };
  };

  const handleSubmit = async (e: { preventDefault: () => void }) => {
    e.preventDefault();
    if (formData.name === "" || formData.surname === "") {
      toast.error("Compila tutti i campi");
      return;
    }
    // console.log("userPersonalData", userPersonalData);
    // console.log("formData", formData);
    const insertData = await sendUserData(formData, userPersonalData);
    if (insertData) {
      toast.success("Dati inviati con successo");
      setTimeout(() => {
        //window.location.href = "/client";
      }, 1000);
    } else {
      toast.error("Errore nell'invio dei dati");
    }
    //console.log(userPersonalData);
  };

  const handleSignOut = () => {
    signOut({ callbackUrl: "/client/login" });

    // setTimeout(() => {
    //   window.location.href = "/client/login";
    // }, 3000);
  };

  const goBack = () => {
    toast.info("Modifiche annullate!");
    window.location.href = "/client";
  };

  useEffect(() => {
    if (
      session != undefined &&
      session.user != undefined &&
      session.user.email
    ) {
      fetchUserInfo().then((data) => {
        setFormData({
          name: data.firstName,
          surname: data.lastName,
          language: data.language,
          email_notification: data.email_notification,
        });
        if (data.personalInfo) {
          setUserPersonalData(data.personalInfo);
        }
      });
      if (session.user) {
        fetchCompanyPersonalData(session.user.email, true).then((res) => {
          if (res!.status === 200) {
            res!.json().then((data) => {
              setCompanyPersonalData(data.companyPersonalData);
              console.log(data);
              setLoading(false);
            });
          }
        });
      }
    }
  }, [session]);

  function getValueForLabel(label: string) {
    const data = userPersonalData.find((item) => item.label === label);
    if (data) {
      if (data.type === "date" && data.value) {
        // Converti la data da dd-mm-yyyy a yyyy-mm-dd
        const [day, month, year] = data.value.split("-");
        return `${year}-${month}-${day}`;
      }

      return data.value;
    }
    return "";
  }

  function changePersonalInfoValue(label: string, type: string) {
    return (e: { target: { value: any } }) => {
      let { value } = e.target;

      if (type === "date" && value) {
        // Converti la data da yyyy-mm-dd a dd-mm-yyyy
        const [year, month, day] = value.split("-");
        value = `${day}-${month}-${year}`;
      }

      if (userPersonalData.find((item) => item.label === label)) {
        setUserPersonalData((prevData) =>
          prevData.map((item) =>
            item.label === label ? { ...item, value } : item,
          ),
        );
      } else {
        setUserPersonalData((prevData) => [
          ...prevData,
          { label, type, value },
        ]);
      }
    };
  }

  return (
    <div className="mx-auto max-w-md">
      {loading && (
        <div className="mt-10 flex h-full w-full justify-center">
          <span className="loading loading-ball loading-lg text-primary"></span>
        </div>
      )}
      {!loading && (
        <>
          <form onSubmit={handleSubmit} className="space-y-4 px-5">
            <div>
              <label
                htmlFor="name"
                className="text-md float-left font-bold text-primary "
              >
                {translations.name}:
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                maxLength={80}
                onChange={handleChange}
                className="mt-1 w-full rounded-md border bg-card p-2 placeholder-base-content/[0.7] focus:ring-primary"
              />
            </div>
            <div>
              <label
                htmlFor="surname"
                className="text-md float-left font-bold text-primary "
              >
                {translations.surname}:
              </label>
              <input
                type="text"
                id="surname"
                name="surname"
                maxLength={80}
                value={formData.surname}
                onChange={handleChange}
                className="mt-1 w-full rounded-md border bg-card p-2 placeholder-base-content/[0.7] focus:ring-primary"
              />
            </div>

            {companyPersonalData &&
              companyPersonalData?.map((data, key) => (
                <div key="key">
                  {data != undefined &&
                    (data.type === "string" || data.type === "number") && (
                      <div>
                        <label
                          htmlFor={data.label}
                          className="text-md float-left font-bold text-primary first-letter:capitalize"
                        >
                          {data.label}
                        </label>
                        <div>
                          <input
                            type={data.type === "number" ? "number" : "text"}
                            id={data.label}
                            name={data.label}
                            value={getValueForLabel(data.label)}
                            onChange={changePersonalInfoValue(
                              data.label,
                              data.type,
                            )}
                            className="mt-1 w-full rounded-md border bg-card p-2 placeholder-base-content/[0.7] focus:ring-primary"
                          />
                        </div>
                      </div>
                    )}
                  {data.type === "date" && (
                    <div>
                      <label
                        htmlFor={data.label}
                        className="text-md float-left font-bold text-primary first-letter:capitalize"
                      >
                        {data.label}
                      </label>
                      <input
                        type="date"
                        id={data.label}
                        name={data.label}
                        value={getValueForLabel(data.label)}
                        onChange={changePersonalInfoValue(
                          data.label,
                          data.type,
                        )}
                        className="mt-1 w-full rounded-md border bg-card p-2 placeholder-base-content/[0.7] focus:ring-primary"
                      />
                    </div>
                  )}
                  {data.type === "select" && (
                    <div>
                      <label
                        htmlFor={data.label}
                        className="text-md float-left font-bold text-primary first-letter:capitalize"
                      >
                        {data.label}
                      </label>
                      <select
                        id={data.label}
                        name={data.label}
                        value={getValueForLabel(data.label)}
                        onChange={changePersonalInfoValue(
                          data.label,
                          data.type,
                        )}
                        className="mt-1 w-full rounded-md border bg-card p-2 placeholder-base-content/[0.7] focus:ring-primary"
                      >
                        <option value="" disabled selected>
                          Seleziona
                        </option>
                        {data.options?.map((option, index) => {
                          return (
                            <option
                              key={index}
                              value={option.value}
                              className=""
                            >
                              {option.label}
                            </option>
                          );
                        })}
                      </select>
                    </div>
                  )}
                </div>
              ))}

            <div className="flex flex-col">
              <label
                htmlFor="lang"
                className="text-md float-left text-left font-bold text-primary"
              >
                {translations.language}:
              </label>
              <div className="mt-1">
                <LanguageSwitch />
              </div>
            </div>

            <div className="flex flex-col text-left">
              <label
                htmlFor="notification"
                className="text-md float-left font-bold text-primary "
              >
                {translations.notifications}:
              </label>
              <div className="ml-6 mt-3">
                <div className="justify-left flex">
                  <label
                    htmlFor="mail_notification"
                    className="float-left mr-5 text-lg font-bold text-primary"
                  >
                    Mail
                  </label>
                  <input
                    type="checkbox"
                    id="email_notification"
                    name="email_notification"
                    className="mt-1 h-6 w-6 rounded border border-primary p-1 text-primary"
                    checked={formData.email_notification}
                    onChange={changeCheckbox("email_notification")}
                  />
                </div>
                <SendNotification />
              </div>
            </div>
            {/* <div className="flex flex-col text-left">
              <label
                htmlFor="notification"
                className="text-md float-left font-bold text-primary "
              >
                Tema:
              </label>

              <div className=" pl-5 pt-2">
                <ModeToggle />
              </div>
            </div> */}
            {session?.user.company_ai && (
              <div className="pt-5">
                <IntegrationSection />
              </div>
            )}
            <div className="flex flex-row justify-center space-x-2 pt-10">
              <Button onClick={goBack} variant="outline">
                {translations.cancel}
              </Button>
              <Button type="submit" variant="default">
                {translations.save}
              </Button>
            </div>
          </form>
          <div className="mx-auto mb-10 mt-3 flex flex-col justify-center space-y-3">
            <button
              className="pt-5 text-lg font-bold text-primary underline"
              onClick={handleSignOut}
            >
              Logout
            </button>
          </div>
        </>
      )}
    </div>
  );
}
