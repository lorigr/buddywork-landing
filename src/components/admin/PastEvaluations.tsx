import { deleteEvaluation } from "@/fetch/admin/evaluation";
import { QuizEvaluationSaved } from "@/static/evaluation_quiz";
import React, { useState, useMemo } from "react";
import { toast } from "sonner";
import { exportPDF } from "@/utils/exportPDF";
import { DepartmentFilter } from "./DepartmentFilter";
import { Button } from "../ui/button";

export default function PastEvaluations({
  pastQuizzes,
}: {
  pastQuizzes: QuizEvaluationSaved[];
}) {
  const [selectedDepartment, setSelectedDepartment] = useState<string>("all");
  const [downloadingQuizzes, setDownloadingQuizzes] = useState<Set<string>>(
    new Set(),
  );

  const departments = useMemo(() => {
    const depts = new Set(pastQuizzes.map((quiz) => quiz.department_name));
    return ["all", ...Array.from(depts)];
  }, [pastQuizzes]);

  const filteredQuizzes = useMemo(() => {
    if (selectedDepartment === "all") return pastQuizzes;
    return pastQuizzes.filter(
      (quiz) => quiz.department_name === selectedDepartment,
    );
  }, [pastQuizzes, selectedDepartment]);

  const deleteQuiz = (quiz: QuizEvaluationSaved) => () => {
    toast.warning("Sei sicuro di volere eliminare la valutazione?", {
      action: {
        label: "Procedi",
        onClick: () => confirmDelete(quiz),
      },
    });
  };

  const confirmDelete = (quiz: QuizEvaluationSaved) => {
    deleteEvaluation(quiz._id).then((res) => {
      if (res?.status === 200) {
        toast.success("Valutazione eliminata con successo");
        window.location.href = "/client/admin/valutazione";
      } else {
        toast.error("Errore nell'eliminazione della valutazione");
      }
    });
  };

  const resumeQuiz = (quiz: QuizEvaluationSaved) => () => {
    console.log("resume", quiz._id);
    window.location.href = "/client/admin/valutazione/" + quiz._id;
  };

  const downloadReport = (quiz: QuizEvaluationSaved) => async () => {
    const id = quiz._id;
    setDownloadingQuizzes((prev) => new Set(prev).add(id));
    try {
      await exportPDF(id, quiz);
    } catch (error) {
      toast.error("Errore durante il download del report");
    } finally {
      setDownloadingQuizzes((prev) => {
        const newSet = new Set(prev);
        newSet.delete(id);
        return newSet;
      });
    }
  };

  return (
    <>
      <h2>Valutazioni passate</h2>
      <DepartmentFilter
        departments={departments}
        selectedDepartment={selectedDepartment}
        onSelectDepartment={setSelectedDepartment}
      />
      <div className="flex flex-col items-center justify-center px-2">
        {filteredQuizzes.map((quiz, key) => (
          <div
            className="card bg-neutral text-neutral-content my-2 w-full max-w-xl rounded-xl bg-card/[0.4] py-4"
            key={key}
          >
            <div className="card-body items-center text-center">
              <h2 className="card-title -mb-3 text-2xl font-bold text-primary">
                {quiz.department_name} -{" "}
                {new Date(quiz.date).toLocaleDateString("en-GB", {
                  day: "numeric",
                  month: "numeric",
                  year: "numeric",
                })}
              </h2>
              <h3
                className={
                  quiz.status === "I" ? "text-red-500" : "text-green-500"
                }
              >
                {quiz.status === "I" ? "incompleto" : "completato"}
              </h3>
              <div className="pb-10 pt-3">
                {quiz.generalScore && (
                  <div>
                    <h1>{quiz.generalScore.toFixed(0)}</h1>
                    <h3>{quiz.generalLabel}</h3>
                  </div>
                )}
                {!quiz.generalScore && (
                  <h3>
                    Punteggio non ancora disponibile, <br /> completa prima la
                    valutazione
                  </h3>
                )}
              </div>
              <div className="card-actions justify-end space-x-2">
                {quiz.status === "I" && (
                  <>
                    <Button variant={"destructive"} onClick={deleteQuiz(quiz)}>
                      ELIMINA
                    </Button>
                    <Button onClick={resumeQuiz(quiz)}>RIPRENDI</Button>
                  </>
                )}
                {quiz.status === "C" && (
                  <Button
                    onClick={downloadReport(quiz)}
                    className=""
                    variant="outline"
                    disabled={downloadingQuizzes.has(quiz._id)}
                  >
                    {downloadingQuizzes.has(quiz._id)
                      ? "SCARICANDO..."
                      : "SCARICA REPORT"}
                  </Button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
