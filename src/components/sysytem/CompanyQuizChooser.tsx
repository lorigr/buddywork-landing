"use client";
import React, { use } from "react";
import { fetchQuizDB } from "@/fetch/quizFetch";
import { toast } from "sonner";
import Select from "react-select";
import { useEffect, useState } from "react";
import { setCompanyQuiz, fetchCompanyQuiz } from "@/fetch/companyFetch";
import { Button } from "../ui/button";

export default function CompanyQuizChooser({
  company,
}: Readonly<{ company: string }>) {
  const [quiz, setQuiz] = useState<Quiz[]>([]);
  const [selectedQuiz, setSelectedQuiz] = useState<any[]>([]);

  useEffect(() => {
    fetchQuizzes();
    fetchCompanyQuizzes();
  }, []);

  const fetchCompanyQuizzes = async () => {
    fetchCompanyQuiz(company)
      .then((res) => {
        if (res?.status === 200) {
          res.json().then((quiz) => {
            // set setSelectQuiz as quiz._id is value and quiz.title is label
            setSelectedQuiz(
              quiz.map((q: Quiz) => ({
                value: q._id,
                label: q.title,
                language: q.language,
              })),
            );
          });
        }
      })
      .catch((error) => {
        toast.error("Problemi con il recupero dei quiz");
        throw new Error("Problemi con il recupero dei quiz");
      });
  };

  const fetchQuizzes = async () => {
    fetchQuizDB()
      .then((res) => {
        if (res?.status === 200) {
          res.json().then((quiz) => {
            setQuiz(quiz);
          });
        }
      })
      .catch((error) => {
        toast.error("Problemi con il recupero dei quiz");
        throw new Error("Problemi con il recupero dei quiz");
      });
  };

  const customStyles = {
    option: (provided: any, state: any) => ({
      ...provided,
      color: "black",
    }),
  };

  const handleChange = (selectedOption: any) => {
    setSelectedQuiz(selectedOption);
  };

  const handleSubmit = async () => {
    const test = await setCompanyQuiz(company, selectedQuiz);
    if (test) {
      toast.success("Questionari impostati");
      // redirect to the company page /client/system/
      window.location.href = "/client/system";
    } else {
      toast.error("Problemi con l'inserimento dei quiz");
      throw new Error("Problemi con l'invio dei quiz");
    }
  };

  return (
    <div className="flex  flex-col items-center justify-center">
      <div className="mb-2 text-center">
        <h1 className="text-3xl font-bold text-primary">
          Questionari visibili
        </h1>
        <h3>
          🇮🇹 Italiani: {selectedQuiz.filter((q) => q.language === "it").length}
        </h3>
        <h3>
          🇬🇧 Inglese: {selectedQuiz.filter((q) => q.language === "en").length}
        </h3>
      </div>
      <div className="w-full max-w-3xl rounded-lg bg-base-200 p-8 shadow-lg">
        <Select
          options={quiz.map((q) => ({
            value: q._id,
            label: q.title,
          }))}
          isMulti
          styles={customStyles}
          onChange={handleChange}
          value={selectedQuiz}
        />
        <Button type="button" onClick={handleSubmit} className=" mt-4 w-full">
          Invia
        </Button>
      </div>
    </div>
  );
}
