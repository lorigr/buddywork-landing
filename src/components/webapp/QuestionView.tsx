import React, { useContext, useEffect, useState } from "react";
import { Fade } from "react-awesome-reveal";
import { toast } from "sonner";
import { LanguageContext } from "../language-provider";

export default function QuestionView({
  question,
  onScoreChange,
  onQuestionAnswer,
  selectedScores,
}: Readonly<{
  question: Question;
  onScoreChange: (
    question: Question,
    scoreValue: number,
    answer?: Answer,
  ) => void;
  onQuestionAnswer: () => void;
  selectedScores: UserResponse[];
}>) {
  const { translations } = useContext(LanguageContext);
  const [mountTimestamp, setMountTimestamp] = useState<number>(Date.now());

  useEffect(() => {
    setMountTimestamp(Date.now());
    const handleKeyPress = (event: KeyboardEvent) => {
      const key = parseInt(event.key);
      if (key >= 1 && key <= (question.answers?.length ?? 0)) {
        const answer = question.answers![key - 1];
        handleScoreChange(answer.value ?? 0, answer, question)();
      }
    };

    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  }, [question]);

  function handleScoreChange(
    scoreValue: number,
    answer: Answer,
    question: Question,
  ) {
    return () => {
      const currentTime = Date.now();
      let wait_time = 1500;
      if (question.text.length < 50) {
        wait_time = 1000;
      } else if (question.text.length > 120) {
        wait_time = 2500;
      }
      if (currentTime - mountTimestamp < wait_time) {
        toast.warning(translations.too_fast_warning);
        return;
      }
      onScoreChange(question, scoreValue, answer);
      onQuestionAnswer();
    };
  }

  function checkSelected(answer: Answer) {
    let response = selectedScores.find(
      (response) => response.question_text === question.text,
    );
    if (response) {
      let userAnswer = response.userAnswers.find(
        (userAnswer) => userAnswer.answer_text === answer.text,
      );
      if (userAnswer) {
        return true;
      }
    }
    return false;
  }

  return (
    <div className="mx-auto mb-20 flex w-full max-w-4xl flex-col items-center justify-center pt-2">
      <div className="w-full px-4">
        <Fade cascade direction="up" triggerOnce damping={0.3}>
          <h1 className="text-left text-3xl font-black leading-none text-primary first-letter:uppercase md:text-4xl lg:text-[3.5rem] lg:leading-none">
            {question.text}
          </h1>
          <p className="pt-4 text-lg font-light text-base-content/[0.8] lg:text-xl">
            {question.note}
          </p>
        </Fade>
        {question.answerType == "single" && (
          <Fade cascade direction="up" triggerOnce damping={0.05} delay={500}>
            <fieldset className="mt-2 w-full pb-10">
              <div className=" mx-auto mt-8 flex max-w-2xl flex-col">
                {question.answers?.map((answer, index) => (
                  <Fade
                    cascade
                    direction="up"
                    triggerOnce
                    damping={0.1}
                    key={answer.text}
                    className={`my-1 flex w-full rounded-xl align-middle shadow-sm ${
                      checkSelected(answer)
                        ? "bg-primary text-white"
                        : "odd:bg-card/[0.7] even:bg-card/[0.4]"
                    }`}
                  >
                    <button
                      key={answer.text}
                      className="float-left mt-3 flex w-full items-center px-3 "
                      onClick={handleScoreChange(
                        answer.value ?? 0,
                        answer,
                        question,
                      )}
                    >
                      <input
                        type="radio"
                        id={`score-${question._id}-${answer.text}`}
                        name={`score-${question._id}-${answer.text}`}
                        value={answer.value}
                        onChange={handleScoreChange(
                          answer.value ?? 0,
                          answer,
                          question,
                        )}
                        checked={checkSelected(answer)}
                        className="mb-4 mr-4 hidden h-4 w-4 border-base-content bg-base-200 pt-2 text-primary focus:ring-2 focus:ring-secondary"
                      />
                      <label
                        htmlFor={`score-${question._id}-${answer.text}`}
                        className="mb-4 p-0.5 text-xl font-medium first-letter:uppercase lg:px-4 lg:py-2 lg:text-[1.7rem]"
                      >
                        <span className="mr-2 text-base-content/50">
                          {index + 1}.
                        </span>
                        {answer.text}
                      </label>
                    </button>
                  </Fade>
                ))}
              </div>
            </fieldset>
          </Fade>
        )}
      </div>
    </div>
  );
}
