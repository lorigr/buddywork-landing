import { modifyQuizDB } from "@/fetch/quizFetch";
import React, { useEffect, useState } from "react";
import { toast } from "sonner";

export default function QuizAddModal({
  show,
  onClose,
  onAdd,
  modifyQuiz,
  quiz_id,
}: Readonly<{
  show: boolean;
  onClose: any;
  onAdd: any;
  modifyQuiz: Quiz | undefined;
  quiz_id?: string;
}>) {
  const [quizValuationScale, setQuizValuationScale] = useState<
    QuizValuationScaleElement[]
  >([]);

  function removeQuizValuationScale(
    index: number,
    quizValuationScale: QuizValuationScaleElement[],
  ) {
    setQuizValuationScale([
      ...quizValuationScale.slice(0, index),
      ...quizValuationScale.slice(index + 1),
    ]);
  }

  function addQuizValuationScale() {
    return () => {
      setQuizValuationScale([
        ...quizValuationScale,
        {
          construct: "",
          text: "",
          lower: 0,
        },
      ]);
      console.log(quizValuationScale);
    };
  }

  function changeQuizValuationScaleConstruct(
    index: number,
    value: any,
    quizValuationScale: QuizValuationScaleElement[],
    valueToChange: string,
  ) {
    setQuizValuationScale([
      ...quizValuationScale.slice(0, index),
      {
        ...quizValuationScale[index],
        [valueToChange]: value,
      },
      ...quizValuationScale.slice(index + 1),
    ]);
  }

  const [quizData, setQuizData] = useState<Quiz>({
    title: "",
    visible: false,
    description: "",
    tags: [],
    type: "base",
    _id: "",
    language: "it",
    timeRequired: 0,
    questions: [], // Add the 'questions' property
    constructs: [],
    quizValuationScaleElements: [],
    evaluationMethod: "",
    noPoints: false,
  });

  useEffect(() => {
    setQuizData({
      title: modifyQuiz?.title ?? "",
      visible: modifyQuiz?.visible ?? false,
      description: modifyQuiz?.description ?? "",
      tags: modifyQuiz?.tags ?? [],
      type: modifyQuiz?.type ?? "base",
      _id: modifyQuiz?._id ?? "",
      timeRequired: modifyQuiz?.timeRequired ?? 0,
      language: modifyQuiz?.language ?? "it",
      questions: [],
      constructs: modifyQuiz?.constructs ?? [],
      quizValuationScaleElements: modifyQuiz?.quizValuationScaleElements ?? [],
      evaluationMethod: modifyQuiz?.evaluationMethod ?? "",
      noPoints: modifyQuiz?.noPoints ?? false,
    });
    setQuizValuationScale(modifyQuiz?.quizValuationScaleElements ?? []);
  }, [modifyQuiz]);

  const handleSubmit = (e: { preventDefault: () => void }) => {
    e.preventDefault();
    // if quizData.title has a "?" give an error
    if (quizData.title.includes("?")) {
      toast.error("Il titolo non può contenere il carattere '?'");
      return;
    }
    console.log(modifyQuiz);
    console.log(
      modifyQuiz &&
        quizData.visible &&
        (!modifyQuiz.questions || modifyQuiz.questions.length === 0),
    );
    if (
      modifyQuiz &&
      quizData.visible &&
      (!modifyQuiz.questions || modifyQuiz.questions.length === 0)
    ) {
      toast.error(
        "Errore: il questionario non contiene domande, non può essere visibile",
      );
      return;
    }
    quizData.quizValuationScaleElements = quizValuationScale;
    // Rimuoivo gli elementi vuoti
    quizData.quizValuationScaleElements.filter(
      (element) => element.construct != "" && element.text != "",
    );
    // Splitto i tag
    quizData.tags = quizData.tags[0].split(",");
    console.log(quizData);

    onAdd(quizData);
    const modifyQuizServer = async () => {
      modifyQuizDB(quiz_id!, quizData)
        .then((res) => {
          if (res?.status === 200) {
            toast.success("Quiz modificato con successo");
          }
        })
        .catch((error) => {
          console.error("Problemi con la modifica del quiz", error);
        });
    };
    modifyQuizServer();

    setQuizData({
      title: "",
      visible: false,
      description: "",
      tags: [],
      type: "base",
      _id: "",
      language: "it",
      timeRequired: 0,
      questions: [], // Add the 'questions' property
    });
    onClose();
  };

  const parseTags = (tags: any) => {
    return tags.split(" ");
  };

  const QuizType = ["core", "base", "other", "custom"];

  return (
    <div
      className={`${
        show ? "" : "hidden"
      } inset-0 z-50 my-4 flex h-full w-full items-center justify-center overflow-y-scroll py-5`}
    >
      <div className="fixed inset-0 transition-opacity" aria-hidden="true">
        <div className="absolute inset-0 bg-black opacity-75"></div>
      </div>
      <div className="w-full transform overflow-hidden rounded-lg bg-card shadow-xl transition-all sm:max-w-2xl">
        <form onSubmit={handleSubmit} className="p-4">
          <h1 className="mb-2 text-lg font-semibold">Aggiungi questionario</h1>
          <label htmlFor="title" className="mb-2 block">
            Nome:
            <input
              type="text"
              id="title"
              value={quizData.title}
              onChange={(e) =>
                setQuizData({ ...quizData, title: e.target.value })
              }
              className="mt-1 w-full rounded-md border-primary bg-base-200 text-base-content"
              required
            />
          </label>
          <label htmlFor="description" className="mb-4 block">
            Descrizione:
            <textarea
              id="description"
              value={quizData.description}
              onChange={(e) =>
                setQuizData({ ...quizData, description: e.target.value })
              }
              className="mt-1 w-full rounded-md border-primary bg-base-200 text-base-content"
              rows={4}
              required
            />
          </label>
          <label htmlFor="lang" className="mb-2 block">
            Lingua:
            <select
              id="lang"
              value={quizData.language}
              onChange={(e) =>
                setQuizData({
                  ...quizData,
                  language: e.target.value as Language,
                })
              }
              className="mt-1 w-full rounded-md border-primary bg-base-200 text-base-content"
              required
            >
              <option value="">Seleziona una lingua</option>
              <option value="it">Italiano</option>
              <option value="en">Inglese</option>
            </select>
          </label>
          <label htmlFor="tags" className="mb-2 block">
            Tags (inserite tag e dopo lo spazio):
            <input
              type="text"
              id="tags"
              value={quizData.tags}
              onChange={(e) =>
                setQuizData({ ...quizData, tags: parseTags(e.target.value) })
              }
              className="mt-1 w-full rounded-md border-primary bg-base-200 text-base-content"
            />
          </label>
          <label htmlFor="tags" className="mb-2 block">
            Durata
            <input
              type="text"
              id="durata"
              value={quizData.timeRequired.toString()} // Convert the value to a string
              onChange={(e) =>
                setQuizData({
                  ...quizData,
                  timeRequired: parseInt(e.target.value),
                })
              }
              className="mt-1 w-full rounded-md border-primary bg-base-200 text-base-content"
              required
            />
          </label>
          <label htmlFor="tipo" className="mb-2 block">
            Tipo:
            <select
              id="tipo"
              value={quizData.type}
              onChange={(e) =>
                setQuizData({ ...quizData, type: e.target.value as QuizType })
              }
              className="mt-1 w-full rounded-md border-primary bg-base-200 text-base-content"
              required
            >
              {QuizType.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </label>
          <label htmlFor="tags" className="mb-2 block">
            Visibile:
            <input
              type="checkbox"
              id="tags"
              checked={quizData.visible}
              onChange={(e) =>
                setQuizData({ ...quizData, visible: e.target.checked })
              }
              className="mt-1 w-full rounded-md border-primary bg-base-200 text-primary"
            />
          </label>
          <label htmlFor="tags" className="mb-2 block">
            Senza punteggio (se non viene valutato nessun costrutto):
            <input
              type="checkbox"
              id="noPoints"
              checked={quizData.noPoints}
              onChange={(e) =>
                setQuizData({ ...quizData, noPoints: e.target.checked })
              }
              className="mt-1 w-full rounded-md border-primary bg-base-200 text-primary"
            />
          </label>
          <label htmlFor="constructs" className="mb-4 block">
            Costrutti:
            {quizData.constructs?.map((construct, index) => (
              <div key={construct}>
                <p className="text-base-content">{construct}</p>
              </div>
            ))}
          </label>
          <label htmlFor="tipo" className="mb-2 block">
            Metodo di valutazione:
            <select
              id="tipo"
              value={quizData.evaluationMethod}
              onChange={(e) =>
                setQuizData({
                  ...quizData,
                  evaluationMethod: e.target.value as EvaluationMethod,
                })
              }
              className="mt-1 w-full rounded-md border-primary bg-base-200 text-base-content"
              required
            >
              <option value="">Seleziona un metodo</option>
              <option value="sum">Somma</option>
              <option value="avg">Media</option>
            </select>
          </label>
          <label htmlFor="constructs" className="mb-4 flex flex-col">
            Scala di valutazione:
            {quizValuationScale?.map((scale, index) => (
              <div className="flex flex-row" key={index}>
                <label htmlFor="scale value" className="mb-4 block w-full">
                  Costrutto:
                  <select
                    id="construct"
                    value={scale.construct}
                    onChange={(e) =>
                      changeQuizValuationScaleConstruct(
                        index,
                        e.target.value,
                        quizValuationScale,
                        "construct",
                      )
                    }
                    className="mt-1 w-full rounded-md border-primary bg-base-200 text-base-content"
                    required
                  >
                    <option value="">Seleziona un costrutto</option>
                    {quizData.constructs?.map((construct) => (
                      <option key={construct} value={construct}>
                        {construct}
                      </option>
                    ))}
                  </select>
                </label>
                <label htmlFor="scale value" className="mb-4 block w-full">
                  Testo:
                  <input
                    type="text"
                    id="note"
                    value={scale.text} // Convert the value to a string
                    onChange={(e) =>
                      changeQuizValuationScaleConstruct(
                        index,
                        e.target.value,
                        quizValuationScale,
                        "text",
                      )
                    }
                    className="mt-1 w-full rounded-md border-primary bg-base-200 text-base-content"
                    required
                  />
                </label>
                <label htmlFor="scale value" className="mb-4 block w-32">
                  Minimo:
                  <input
                    type="number"
                    step="0,01"
                    id="note"
                    value={scale.lower} // Convert the value to a string
                    onChange={(e) =>
                      changeQuizValuationScaleConstruct(
                        index,
                        parseFloat(e.target.value),
                        quizValuationScale,
                        "lower",
                      )
                    }
                    className="mt-1 w-20 rounded-md border-primary bg-base-200 text-base-content"
                    required
                  />
                </label>
                <button
                  type="button"
                  onClick={() =>
                    removeQuizValuationScale(index, quizValuationScale)
                  }
                  className="rounded-md bg-base-100 px-4 py-2 text-base-content"
                >
                  Rimuovi
                </button>
              </div>
            ))}
            <button
              type="button"
              onClick={addQuizValuationScale()}
              className="rounded-md bg-primary px-4 py-2 text-base-content"
            >
              Aggiungi
            </button>
          </label>
          <div className="flex justify-end">
            <button
              type="button"
              onClick={onClose}
              className="mr-2 rounded-md bg-base-100 px-4 py-2"
            >
              Annulla
            </button>
            <button
              onClick={handleSubmit}
              className="rounded-md bg-primary px-4 py-2 text-base-content"
            >
              Salva
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
