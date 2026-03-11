"use client";

import QuizAddModal from "@/components/sysytem/QuizAddModal";
import QuizTable from "@/components/sysytem/QuizTable";
import { addQuizDB, fetchQuizDB } from "@/fetch/quizFetch";
import { useEffect, useState } from "react";
import { toast } from "sonner";

export default function QuizView() {
  const [quizzes, setQuizzes] = useState<Quiz[]>([]);

  useEffect(() => {
    fetchQuizzes();
  }, []);

  const fetchQuizzes = async () => {
    const all = true;
    fetchQuizDB()
      .then((res) => {
        if (res?.status === 400) {
          toast.error("Non ci sono questionari da mostrare");
        }
        if (res?.status === 200) {
          res.json().then((quiz) => {
            const updatedQuizzes = [...quizzes, ...quiz];
            setQuizzes(updatedQuizzes);
          });
        }
      })
      .catch((error) => {
        toast.error("Problemi con il recupero dei quiz");
        throw new Error("Problemi con il recupero dei quiz");
      });
  };

  const [showModal, setShowModal] = useState(false);

  function addQuiz(quiz: Quiz) {
    const serverQuiz = async () => {
      addQuizDB(quiz)
        .then((res) => {
          if (res?.status === 200) {
            toast.success("Questionario aggiunto con successo");
            setQuizzes([...quizzes, quiz]);
          }
          if (res?.status === 400) {
            toast.error("Questionario già presente");
          }
        })
        .catch((error) => {
          console.error("Problemi con l'aggiunta del quiz", error);
        });
    };
    serverQuiz();
  }

  return (
    <div className="px-4 py-5 sm:px-6 lg:px-8">
      <div className="sm:flex sm:items-center">
        <div className="sm:flex-auto">
          <h1 className="font-2xl font-semibold leading-6 text-primary">
            Questionari
          </h1>
          <p className="text-base-content-[70] mt-2 text-sm text-base-content/[0.8]">
            Una lista di questionari disponibili, fare clic su Modifica per
            modificare
          </p>
        </div>
        <div className="mt-4 sm:ml-16 sm:mt-0 sm:flex-none">
          <button
            type="button"
            onClick={() => setShowModal(true)}
            className="block rounded-md bg-primary px-3 py-2 text-center text-sm font-semibold text-white shadow-sm hover:bg-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            Nuovo Questionario
          </button>
        </div>
      </div>
      <QuizTable
        quizzes={quizzes.sort((a, b) => a.title.localeCompare(b.title))}
      />
      <QuizAddModal
        show={showModal}
        onClose={() => setShowModal(false)}
        onAdd={(quiz: Quiz) => addQuiz(quiz)}
        modifyQuiz={undefined}
      />
    </div>
  );
}
