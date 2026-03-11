"use client";
import React from "react";
import { fetchQuizDB } from "@/fetch/quizFetch";
import { toast } from "sonner";
import Select from "react-select";
import { useEffect, useState } from "react";
import {
  setCompanyQuiz,
  fetchCompanyQuiz,
  setStartingQuiz,
  fetchStartQuizCompany,
} from "@/fetch/companyFetch";
import { Button } from "../ui/button";

export default function CompanyQuizChooser({
  company,
}: Readonly<{ company: string }>) {
  const [quizzes, setQuizzes] = useState<{ value: string; label: string }[]>(
    [],
  );
  const [selectedQuiz, setSelectedQuiz] = useState<
    { value: string; label: string }[]
  >([]);

  useEffect(() => {
    fetchCompanyQuizzes();
  }, []);

  const fetchCompanyQuizzes = async () => {
    try {
      const res = await fetchCompanyQuiz(company);
      if (res?.status === 200) {
        const quiz = await res.json();
        const formattedQuizzes = quiz.map((q: Quiz) => ({
          value: q._id,
          label: q.title,
        }));
        setQuizzes(formattedQuizzes);

        // After setting the quizzes, fetch the starting quiz
        fetchStartQuizCompany(company).then((startRes) => {
          if (startRes?.status === 200) {
            startRes.json().then((found_quiz) => {
              const startingQuizzes = formattedQuizzes.filter((q: any) =>
                found_quiz.includes(q.value),
              );
              if (startingQuizzes.length > 0) {
                setSelectedQuiz(startingQuizzes);
              }
            });
          }
        });
      }
    } catch (error) {
      toast.error("Problemi con il recupero dei quiz");
      throw new Error("Problemi con il recupero dei quiz");
    }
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

  const handleSubmit = () => {
    if (selectedQuiz) {
      setStartingQuiz(selectedQuiz, company).then((res) => {
        if (res?.status === 200) {
          toast.success("Questionario di partenza impostato con successo");
        } else {
          toast.error("Errore nell'impostazione del questionario di partenza");
        }
      });
    }
  };

  return (
    <div className="flex flex-col items-center justify-center">
      <div className="mb-2 text-center">
        <h1 className="text-3xl font-bold text-primary">
          Questionario di partenza
        </h1>
        <h3>Selezionarne almeno uno in inglese e uno in italiano!!!!</h3>
      </div>
      <div className="w-full max-w-3xl rounded-lg bg-base-200 p-8 shadow-lg">
        <Select
          isMulti
          styles={customStyles}
          onChange={handleChange}
          value={selectedQuiz}
          options={quizzes}
        />
        <Button type="button" onClick={handleSubmit} className=" mt-4 w-full">
          Invia
        </Button>
      </div>
    </div>
  );
}
