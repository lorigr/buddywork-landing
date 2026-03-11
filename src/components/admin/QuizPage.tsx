"use client";
import React, { useEffect, useState } from "react";
import {
  getSectionIdFromQuestionId,
  getEvaluationMethodOutputFromId,
  getEvaluationLabelFromId,
} from "@/static/evaluation_quiz";
import {
  checkCompletition,
  fetchAnswers,
  updateEvaluation,
} from "@/fetch/admin/evaluation";
import { toast } from "sonner";
import LoadingPage from "../webapp/LoadingPage";
import PartecipantLists from "./PartecipantLists";
import { Button } from "../ui/button";

interface QuizPageProps {
  quiz: EvaluationQuiz;
  id: string;
}

export default function QuizPage({ quiz, id }: QuizPageProps) {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [sectionScores, setSectionScores] =
    useState<Record<string, { value: number; label: string }>>();
  const [areaScores, setAreaScores] =
    useState<Record<string, { value: number; label: string; color: string }>>();
  const [finalScore, setFinalScore] = useState<{
    value: number;
    label: string;
  }>();
  const [loading, setLoading] = useState(true);
  const [selectedArea, setSelectedArea] = useState<string | null>(null);
  const [partecipantNumber, setPartecipantNumber] = useState<number>(0);

  const refreshInterval = 5000;

  useEffect(() => {
    console.log("Area scores", areaScores);
  }, [areaScores]);

  useEffect(() => {
    if (!id || id === "") return;

    const fetchAndSetAnswers = () => {
      fetchAnswers(id).then((res) => {
        if (res?.status === 200) {
          res.json().then((data) => {
            const newAnswers = data.reduce(
              (acc: Record<string, number>, curr: any) => {
                acc[curr.question_id] = curr.answer_value;
                return acc;
              },
              {},
            );
            setAnswers(newAnswers);
            setLoading(false);
          });
        }
      });
    };

    fetchAndSetAnswers(); // Initial fetch

    const intervalId = setInterval(fetchAndSetAnswers, refreshInterval); // Fetch every 5 seconds

    return () => clearInterval(intervalId); // Cleanup interval on component unmount
  }, [id]);

  const handleAnswerChange = (questionId: string, value: number) => {
    // create a const to store the previous state of answers plus the new answer
    const updatedAnswers = { ...answers, [questionId]: value };
    updateEvaluation(updatedAnswers, id);
    setAnswers(updatedAnswers);
  };

  const handleSubmit = () => {
    if (partecipantNumber === 0) {
      toast.error("Inserire almeno un partecipante");
      return;
    }
    checkCompletition(id).then((res) => {
      if (res?.status === 200) {
        toast.success("Valutazione inviata con successo");
        window.location.href = "/client/admin/valutazione";
      } else {
        toast.error("Controlla che tutte le domande siano state risposte");
      }
    });
  };

  const handleExit = () => {
    window.location.href = "/client/admin/valutazione";
  };

  const handleAreaSelect = (areaId: string) => {
    // Logic to handle area selection
    // For example, you might want to set the selected area in state
    setSelectedArea(areaId);
  };

  useEffect(() => {
    computeSectionScores();
    computeAreaScores();
    computeFinalScore();
  }, [answers]);

  function getTailwindColor(color: string) {
    switch (color) {
      case "red":
        return "bg-red-500";
      case "yellow":
        return "bg-yellow-500";
      case "green":
        return "bg-green-500";
      case "blue":
        return "bg-blue-500";
      case "purple":
        return "bg-purple-500";
      case "pink":
        return "bg-pink-500";
      case "orange":
        return "bg-orange-500";
      default:
        return "bg-primary";
    }
  }

  function getRemainingAreaQuestions(areaId: string) {
    const area = quiz.areas.find((a) => a.area_id === areaId);
    if (!area) return;
    const answeredQuestions = area.sections
      .map((s) => s.questions)
      .flat()
      .filter((q) => answers[q.question_id] !== undefined).length;
    const totalQuestions = area.sections.map((s) => s.questions).flat().length;
    return `${answeredQuestions}/${totalQuestions}`;
  }

  function completedAreaQuestions(areaId: string) {
    const area = quiz.areas.find((a) => a.area_id === areaId);
    if (!area) return;
    const answeredQuestions = area.sections
      .map((s) => s.questions)
      .flat()
      .filter((q) => answers[q.question_id] !== undefined).length;
    const totalQuestions = area.sections.map((s) => s.questions).flat().length;
    return answeredQuestions === totalQuestions;
  }

  function getAllReamingQuestionsNumber() {
    const totalQuestions = quiz.areas
      .map((a) => a.sections.map((s) => s.questions).flat())
      .flat().length;
    const answeredQuestions = Object.keys(answers).length;
    return totalQuestions - answeredQuestions;
  }

  // Function to compute the score of each section
  function computeSectionScores() {
    const sectionAnswerMap: Record<string, number[]> = {};
    for (const a in answers) {
      const section = getSectionIdFromQuestionId(quiz, a);
      if (sectionAnswerMap[section]) {
        sectionAnswerMap[section].push(answers[a]);
      } else {
        sectionAnswerMap[section] = [answers[a]];
      }
    }
    for (const s in sectionAnswerMap) {
      const id = s;
      const score = getEvaluationMethodOutputFromId(
        id,
        "section",
        sectionAnswerMap[s],
      );
      const [label, color] = getEvaluationLabelFromId(id, "section", score);
      //
      setSectionScores((prev) => ({
        ...prev,
        [id]: { value: score, label: label?.toString() || "" },
      }));
    }
  }

  // Function to compute the score of each area

  function computeAreaScores() {
    // for every area. get the sections and compute the mean of the sections
    const areaAnswerMap: Record<string, number[]> = {};
    for (const s in sectionScores) {
      const area = quiz.areas.find((a) =>
        a.sections.some((sec) => sec.section_id === s),
      )?.area_id;
      if (area !== undefined && areaAnswerMap[area]) {
        areaAnswerMap[area].push(sectionScores[s].value);
      } else if (area !== undefined) {
        areaAnswerMap[area] = [sectionScores[s].value];
      }
    }
    for (const a in areaAnswerMap) {
      const id = a;
      const score = getEvaluationMethodOutputFromId(
        id,
        "area",
        areaAnswerMap[a],
      );
      const [label, color] = getEvaluationLabelFromId(id, "area", score);
      setAreaScores((prev) => ({
        ...prev,
        [id]: { value: score, label: label?.toString(), color: color ?? "" },
      }));
    }
  }

  // Function to compute the final score
  const computeFinalScore = () => {
    if (!areaScores) return;
    const scores = Object.values(areaScores).map((s) => s.value);
    const finalScore = getEvaluationMethodOutputFromId(
      "final",
      "final",
      scores,
    );
    const [label, color] = getEvaluationLabelFromId(
      "final",
      "final",
      finalScore,
    );
    //
    setFinalScore({ value: finalScore, label: label?.toString() ?? "" });
  };

  return (
    <>
      {loading && <LoadingPage />}
      {!loading && (
        <div className="container mx-auto px-2 lg:px-4 lg:py-2">
          <div className="mb-6 bg-base-100 p-4 text-center">
            <h1 className="text-center text-4xl font-bold text-primary">
              {quiz.title}
            </h1>
            <p className="text-center text-lg text-base-content">
              {quiz.description}
            </p>
          </div>
          <nav className="mb-6">
            <ul className="flex justify-center space-x-0">
              {quiz.areas.map((area, index) => (
                <li key={area.area_id} className="mx-0 px-0">
                  <button
                    className={`mx-0 px-6 py-2 text-base-100 ${
                      selectedArea === area.area_id
                        ? "bg-primary"
                        : "bg-card/[0.5]"
                    } hover:bg-primary/80 ${
                      index === 0 ? "rounded-l-full" : ""
                    } ${index === quiz.areas.length - 1 ? "rounded-r-full" : ""}
                      
                    `}
                    onClick={() => handleAreaSelect(area.area_id)}
                  >
                    {area.area_text}{" "}
                    {completedAreaQuestions(area.area_id) ? "✅" : "📝"}{" "}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
          {quiz.areas.map((area) => (
            <div
              key={area.area_id}
              className={`mb-8 rounded-xl ${
                selectedArea !== area.area_id ? "hidden" : ""
              } ${
                areaScores?.[area.area_id]?.color
                  ? getTailwindColor(areaScores[area.area_id].color)
                  : "bg-primary"
              }`}
            >
              <h2 className="rounded-t-xl pb-2 pt-4 text-center text-2xl font-bold uppercase">
                {area.area_text}
                <br />
                {areaScores?.[area.area_id] && (
                  <>
                    {" "}
                    {areaScores?.[area.area_id].value !== undefined &&
                      areaScores?.[area.area_id].value !== null && (
                        <span className="ml-7 text-xl text-base-content">
                          {areaScores?.[area.area_id].value !== 0
                            ? areaScores?.[area.area_id].value.toFixed(0)
                            : "0"}{" "}
                          - {areaScores?.[area.area_id].label}
                        </span>
                      )}
                    {areaScores?.[area.area_id].value &&
                      areaScores?.[area.area_id].value < 0 && (
                        <span className="ml-7 text-lg lowercase text-base-content">
                          Non ancora valutabile, completa tutte le risposte
                          dell&apos;area
                        </span>
                      )}
                    <br />
                  </>
                )}

                <span className="text-lg font-light lowercase">
                  {getRemainingAreaQuestions(area.area_id)} completate
                </span>
              </h2>
              {area.area_description && (
                <p className="bg-primary pb-4 text-center text-lg font-light">
                  {area.area_description}
                </p>
              )}
              <div className="mb-6 rounded-b-xl bg-card/[0.8] px-4 py-5 lg:px-10">
                {area.sections.map((section) => (
                  <div key={section.section_id} className="mb-20">
                    <h3 className="mb-2 text-3xl font-bold ">
                      {section.section_text}
                      {sectionScores?.[section.section_id] && (
                        <span className="ml-7 text-lg text-primary">
                          {sectionScores?.[section.section_id].value.toFixed(
                            0,
                          ) ?? ""}{" "}
                          - {sectionScores?.[section.section_id].label ?? ""}
                        </span>
                      )}
                    </h3>
                    {section.section_description && (
                      <p className="text-md mb-6 px-2 text-base-content/[0.8]">
                        {section.section_description}
                      </p>
                    )}
                    {section.questions.map((question) => (
                      <div
                        key={question.question_id}
                        className="mb-4 pb-4 pl-5"
                      >
                        <h4 className="text-xl font-semibold">
                          {question.question_text}
                        </h4>
                        {question.description && (
                          <p className="text-md mb-4 text-base-content/[0.8]">
                            {question.description}
                          </p>
                        )}
                        <div className="mx-auto flex max-w-2xl flex-wrap justify-center gap-4 space-x-4 lg:space-x-10">
                          {question.answers.map((answer) => (
                            <label
                              key={answer.answer_text}
                              className="flex flex-row items-center space-x-2 text-center md:flex-col md:space-x-0 lg:flex-col-reverse lg:space-x-0"
                              onClick={() =>
                                handleAnswerChange(
                                  question.question_id,
                                  answer.answer_value,
                                )
                              }
                            >
                              <input
                                type="radio"
                                name={question.question_id}
                                value={answer.answer_value}
                                checked={
                                  answers[question.question_id] ===
                                  answer.answer_value
                                }
                                className="h-4 w-4 border-gray-300 bg-gray-100 text-primary focus:ring-primary"
                              />
                              <span className="text-bold pb-1 text-lg">
                                {answer.answer_text}
                              </span>
                            </label>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          ))}
          {selectedArea === null && (
            <div className="mb-8 rounded-xl bg-card/[0.5] px-4 py-10 text-center">
              <h2 className=" text-2xl font-bold uppercase">
                VALUTAZIONE INAIL
              </h2>
              <p className="mx-auto max-w-xl pb-4 text-center text-lg font-light">
                Scegli la sezione sulla quale vuoi lavorare, prima di inviare la
                valutazione ricordati di controllare i partecipanti qua sotto
              </p>
            </div>
          )}
          <div className="mb-8">
            <h2 className="rounded-t-xl bg-primary pb-1 pt-4 text-center text-2xl font-bold uppercase">
              Partecipanti
            </h2>

            <p className="bg-primary pb-4 text-center text-lg font-light">
              Elenco delle persone che hanno compilato il questionario
            </p>

            <PartecipantLists
              quiz_id={id}
              setPartecipantNumber={setPartecipantNumber}
            />
          </div>

          {getAllReamingQuestionsNumber() === 0 && (
            <div className="mb-10 flex w-full flex-col justify-center space-x-2 text-center">
              <h1>Punteggio Finale</h1>
              <h3>
                {finalScore?.value.toFixed(0)} - {finalScore?.label}
              </h3>
            </div>
          )}
          {getAllReamingQuestionsNumber() !== 0 && (
            <div className="mb-10 flex w-full flex-col justify-center space-x-2 text-center">
              <h1>Domande rimanenti</h1>
              <h3>
                {getAllReamingQuestionsNumber()} <br /> Completale per vedere il
                punteggio finale
              </h3>
            </div>
          )}
          <div className="flex w-full flex-row justify-center space-x-2">
            <Button variant={"outline"} onClick={handleExit}>
              ESCI
            </Button>
            <Button onClick={handleSubmit}>INVIA</Button>
          </div>
        </div>
      )}
    </>
  );
}
