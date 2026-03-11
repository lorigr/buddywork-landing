import React, { useContext } from "react";
import { Button } from "../ui/button";
import { LanguageContext } from "../language-provider";

interface QuizRestartProps {
  loadPastAnswers: () => void;
  initNewQuiz: () => void;
}

export default function QuizRestart({
  loadPastAnswers,
  initNewQuiz,
}: QuizRestartProps) {
  const { translations } = useContext(LanguageContext);
  return (
    <div className="flex h-screen items-center justify-center bg-background">
      <div className="flex flex-col items-center p-5">
        <h1 className="mb-10 text-3xl text-primary md:text-4xl lg:text-5xl">
          {translations.restart_quiz}
        </h1>
        <div className="flex flex-row space-x-3">
          <Button variant={"outline"} onClick={loadPastAnswers}>
            {translations.restart}
          </Button>
          <Button onClick={initNewQuiz}>{translations.new}</Button>
        </div>
      </div>
    </div>
  );
}
