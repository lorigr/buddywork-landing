import React, { use, useEffect, useState } from "react";
import { toast } from "sonner";
import { modifyQuestionDB, addAnswer } from "@/fetch/quizFetch";
import { fetchConstructs } from "@/fetch/system";
import { useSession } from "next-auth/react";
import { cp } from "fs";

interface selectedConstruct {
  name_id: string;
  displayed_name: string;
}

export default function QuestionAddModal({
  show,
  quiz_id,
  onClose,
  onAdd,
  modifyQuestion,
  questionIsModify,
  noPoints,
  quiz_type,
}: Readonly<{
  show: boolean;
  quiz_id?: string;
  onClose: any;
  onAdd: any;
  modifyQuestion: Question | undefined;
  questionIsModify: boolean;
  noPoints: boolean;
  quiz_type: string | undefined;
}>) {
  const { data: session, status } = useSession();
  const [userLanguage, setUserLanguage] = useState<string | undefined | null>(
    null,
  );

  const [questionData, setQuestionData] = useState<Question>({
    text: "",
    note: "",
    answerType: "single",
    constructWeight: 1,
    constructName: "nessuno",
    answers: [],
    tags: [],
  });
  const [constructsDB, setConstructsDB] = useState<selectedConstruct[]>([]);

  useEffect(() => {
    if (session) {
      const lang = (session.user as { language?: string })?.language;
      setUserLanguage(lang);
      fetchConstructs().then((res) => {
        if (res?.status === 200) {
          res?.json().then((data) => {
            const filteredConstructsDB: selectedConstruct[] = data.flatMap(
              (db: any) =>
                db.construct
                  .filter((construct: any) => construct.language === lang)
                  .map((construct: any) => ({
                    name_id: db.name_id, // Assuming 'name_id' is at the 'db' level
                    displayed_name: construct.name, // Assuming 'name' is the displayed name
                  })),
            );
            console.log("filteredConstructsDB", filteredConstructsDB);
            setConstructsDB(filteredConstructsDB);
          });
        }
      });
      setQuestionData({
        text: modifyQuestion?.text ?? "",
        note: modifyQuestion?.note ?? "",
        answerType: modifyQuestion?.answerType ?? "single",
        constructName: modifyQuestion?.constructName ?? "nessuno",
        constructWeight: modifyQuestion?.constructWeight ?? 1,
        _id: modifyQuestion?._id ?? undefined,
        answers: modifyQuestion?.answers ?? [],
        tags: modifyQuestion?.tags ?? [],
      });
    }
  }, [modifyQuestion, quiz_type, session]);

  const handleSubmit = (e: { preventDefault: () => void }) => {
    e.preventDefault();
    console.log("questionData", questionData);

    if (!questionData.answers) {
      toast.error("Inserire tutte le risposte");
      return;
    } else {
      for (const element of questionData.answers) {
        if (
          element.text === "" ||
          (element.value && element.value < 0) ||
          element.value === undefined
        ) {
          toast.error("I valori devono essere >= 0");
          return;
        }
      }
    }

    onAdd(questionData);
    if (questionIsModify) {
      const modifyQuestionServer = async () => {
        modifyQuestionDB(quiz_id!, questionData)
          .then((res) => {
            if (res.status === 400) {
              toast.error("Non ci sono risposte da mostrare");
            }
            if (res.status === 200) {
              toast.success("Risposte modificate con successo");
              window.location.reload();
            }
          })
          .catch((error) => {
            toast.error("Problemi con il recupero delle risposte");
            console.error("Problemi con il recupero delle risposte", error);
          });
      };
      modifyQuestionServer();
    } else {
      const serverAnswer = async () => {
        addAnswer(quiz_id!, questionData)
          .then((res) => {
            if (res?.status === 400) {
              toast.error("Non ci sono risposte da mostrare");
            }
            if (res?.status === 200) {
              toast.success("Risposte modificate con successo");
              window.location.reload();
            }
          })
          .catch((error) => {
            toast.error("Problemi con il recupero delle risposte");
            console.error("Problemi con il recupero delle risposte", error);
          });
      };
      serverAnswer();
    }

    setQuestionData({
      text: "",
      note: "",
      answerType: "single",
      constructWeight: 1,
      constructName: "nessuno",
      answers: [],
      tags: [],
    });
    onClose();
  };

  const AnswerType = ["single"];

  return (
    <div
      className={`${
        show ? "" : "hidden"
      } inset-0 z-50 my-4 flex h-full w-full items-center justify-center overflow-y-scroll py-5`}
    >
      <div className="fixed inset-0 transition-opacity" aria-hidden="true">
        <div className="absolute inset-0 bg-black opacity-75"></div>
      </div>
      <div className="w-full transform overflow-hidden rounded-lg bg-card shadow-xl transition-all sm:max-w-4xl">
        <form onSubmit={handleSubmit} className="p-4">
          <h1 className="mb-2 text-lg font-semibold">Aggiungi Domanda</h1>
          <label htmlFor="title" className="mb-2 block">
            Nome:
            <input
              type="text"
              id="text"
              value={questionData.text}
              onChange={(e) =>
                setQuestionData({ ...questionData, text: e.target.value })
              }
              className="mt-1 w-full rounded-md border-primary bg-base-200 text-base-content"
              required
            />
          </label>
          <label htmlFor="description" className="mb-4 block">
            Note:
            <textarea
              id="note"
              value={questionData.note}
              onChange={(e) =>
                setQuestionData({ ...questionData, note: e.target.value })
              }
              className="mt-1 w-full rounded-md border-primary bg-base-200 text-base-content"
              rows={2}
            />
          </label>
          <label htmlFor="tipo" className="mb-2 block">
            Tipo:
            <select
              id="tipo"
              value={questionData.answerType}
              onChange={(e) =>
                setQuestionData({
                  ...questionData,
                  answerType: e.target.value as AnswerType,
                })
              }
              className="mt-1 w-full rounded-md border-primary bg-base-200 text-base-content"
              required
            >
              {AnswerType.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </label>
          {noPoints ? null : (
            <>
              <label htmlFor="construct" className="mb-2 block">
                Costrutto:
                <select
                  id="tipo"
                  value={questionData.constructName}
                  onChange={(e) =>
                    setQuestionData({
                      ...questionData,
                      constructName: e.target.value,
                    })
                  }
                  className="mt-1 w-full rounded-md border-primary bg-base-200 text-base-content"
                  required
                >
                  <option value="" selected>
                    Seleziona un costrutto
                  </option>
                  {constructsDB.map((construct) => (
                    <option key={construct.name_id} value={construct.name_id}>
                      {construct.displayed_name}
                    </option>
                  ))}
                </select>
              </label>
              <label htmlFor="consntruct weight" className="mb-4 block">
                Peso Costrutto:
                <input
                  id="note"
                  type="number"
                  step="0.01"
                  value={questionData.constructWeight.toString()} // Convert the value to a string
                  onChange={
                    (e) =>
                      setQuestionData({
                        ...questionData,
                        constructWeight: parseFloat(e.target.value),
                      }) // Convert the value to a number
                  }
                  className="mt-1 w-full rounded-md border-primary bg-base-200 text-base-content"
                  required
                />
              </label>

              <div className="mb-10 flex flex-col">
                <h3 className="mb-2 text-lg font-semibold">
                  Sottocostrutti (tags)
                </h3>
                {questionData.tags?.map((tag, index) => (
                  <div className="flex flex-row" key={index}>
                    <div className="flex flex-row" key={index}>
                      <label htmlFor="tags" className="mb-4 block w-full">
                        Tag {index + 1}:
                        <input
                          type="text"
                          id="tag"
                          value={tag}
                          onChange={(e) =>
                            setQuestionData({
                              ...questionData,
                              tags:
                                questionData.tags?.map((s, i) =>
                                  i === index ? e.target.value : s,
                                ) ?? [],
                            })
                          }
                          className="mt-1 w-full rounded-md border-primary bg-base-200 text-base-content"
                          required
                        />
                      </label>
                      <button
                        type="button"
                        onClick={() =>
                          setQuestionData({
                            ...questionData,
                            tags:
                              questionData.tags?.filter(
                                (_, i) => i !== index,
                              ) ?? [],
                          })
                        }
                        className="rounded-md bg-base-100 px-4 py-2 text-base-content"
                      >
                        Rimuovi
                      </button>
                    </div>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() =>
                    setQuestionData({
                      ...questionData,
                      tags: [...(questionData.tags ?? []), ""],
                    })
                  }
                  className="rounded-md bg-primary px-4 py-2 text-base-content"
                >
                  Aggiungi
                </button>
              </div>
            </>
          )}
          <div className="mb-10 flex flex-col">
            <h3 className="mb-2 text-lg font-semibold">Risposta</h3>
            {questionData.answers?.map((answer, index) => (
              <div className="flex flex-row" key={answer.id}>
                <div className="flex flex-row" key={answer.id}>
                  <label htmlFor="scale value" className="mb-4 block w-full">
                    Risposta:
                    <input
                      type="text"
                      id="note"
                      value={answer.text} // Convert the value to a string
                      onChange={
                        (e) =>
                          setQuestionData({
                            ...questionData,
                            answers:
                              questionData.answers?.map((s, i) =>
                                i === index
                                  ? { ...s, text: e.target.value }
                                  : s,
                              ) ?? [],
                          }) // Convert the value to a number
                      }
                      className="mt-1 w-full rounded-md border-primary bg-base-200 text-base-content"
                      required
                    />
                  </label>
                  <label htmlFor="scale value" className="mb-4 block w-32">
                    Valore:
                    <input
                      type="number"
                      step="1"
                      id="note"
                      value={answer.value?.toString() ?? -1}
                      onChange={
                        (e) =>
                          setQuestionData({
                            ...questionData,
                            answers:
                              questionData.answers?.map((s, i) =>
                                i === index
                                  ? {
                                      ...s,
                                      value: parseFloat(e.target.value),
                                    }
                                  : s,
                              ) ?? [],
                          }) // Convert the value to a number
                      }
                      className="mt-1 w-full rounded-md border-primary bg-base-200 text-base-content"
                      required
                    />
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      setQuestionData({
                        ...questionData,
                        answers:
                          questionData.answers?.filter((_, i) => i !== index) ??
                          [],
                      })
                    }
                    className="rounded-md bg-base-100 px-4 py-2 text-base-content"
                  >
                    Rimuovi
                  </button>
                </div>
              </div>
            ))}
            <button
              type="button"
              onClick={() =>
                setQuestionData({
                  ...questionData,
                  answers: [...(questionData.answers ?? []), { text: "" }],
                })
              }
              className="rounded-md bg-primary px-4 py-2 text-base-content"
            >
              Aggiungi
            </button>
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={onClose}
              className="mr-2 rounded-md bg-base-100 px-4 py-2"
            >
              Annulla
            </button>
            <button
              type="submit"
              className="rounded-md bg-primary px-4 py-2 text-base-content"
            >
              Aggiungi
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
