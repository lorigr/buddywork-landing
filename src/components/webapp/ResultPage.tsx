"use client";
import React, { useContext } from "react";
import ExitNavbar from "./ExitNavbar";
import { getBarColor, getPercentageColorClass } from "@/utils/color_mapping";
import { cleanLocalStorage } from "@/utils/localDB";
import { QuizSuggestion } from "./QuizSuggestion";
import { Button } from "../ui/button";
import UserQuizFeedback from "./UserQuizFeedback";
import FeedbackCard from "./FeedbackCard";
import { LanguageContext } from "../language-provider";
import OpenQuizFeedback from "./OpenQuizFeedback";

export default function ResultPage({
  userQuiz,
  noPoints,
  constructs,
  language,
}: Readonly<{
  userQuiz: UserQuiz;
  noPoints: boolean;
  constructs: ConstructDB[];
  language: string;
}>) {
  const { translations } = useContext(LanguageContext);
  cleanLocalStorage();

  function goToHome() {
    window.location.href = "/client";
  }

  return (
    <>
      {noPoints ? (
        <>
          <ExitNavbar
            title={translations.result_title}
            link="/client"
            msg={translations.result_description}
          />
          <div className="mx-auto flex h-screen w-full max-w-2xl flex-col p-4">
            <div className=" flex w-full flex-col items-center justify-center">
              <div className="flex w-full flex-col items-center justify-center px-4">
                <h1 className="text-5xl font-bold text-primary">
                  {translations.thanks_quiz_completed}
                </h1>
              </div>
            </div>
          </div>
        </>
      ) : (
        <>
          <ExitNavbar
            title={translations.result_title}
            link="/client"
            msg={translations.result_description}
          />
          <div className="mx-auto flex h-screen w-full max-w-4xl flex-col overflow-x-hidden px-4 py-4">
            <div className=" flex w-full flex-col items-center justify-center space-y-4 px-2">
              {userQuiz.scores.map((score: Score) => (
                <FeedbackCard
                  score={score}
                  constructs={constructs}
                  language={language}
                  key={score.construct}
                />
              ))}
              <OpenQuizFeedback userQuiz={userQuiz} />
              <UserQuizFeedback userQuiz={userQuiz} />
            </div>
            <div className="flex max-w-full flex-col space-y-5">
              <QuizSuggestion activeQuiz={userQuiz._id ?? ""} />
              <div className="motion-preset-fade-lg pb-5 motion-delay-500">
                <Button
                  className="border-1 rounded-xl border-primary bg-transparent px-6 py-2 text-lg font-light text-primary hover:bg-primary hover:text-white"
                  onClick={goToHome}
                >
                  {translations.back_to_home}
                </Button>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}
