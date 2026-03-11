"use client";
import React, { useContext } from "react";
import { ScrollableCards } from "./ScrollableCards";
import { LanguageContext } from "../language-provider";

export function QuizByConstruct({
  randomQuiz,
}: Readonly<{ randomQuiz: Quiz[] }>) {
  const { translations } = useContext(LanguageContext);

  return (
    <div className="h-full w-full py-10">
      <>
        <h3 className="ml-2 text-left text-3xl font-bold text-secondary md:text-4xl lg:text-5xl">
          {translations.quizzes}
        </h3>
        <div className="px-4">
          <ScrollableCards quizzes={randomQuiz} />
        </div>
      </>
    </div>
  );
}
