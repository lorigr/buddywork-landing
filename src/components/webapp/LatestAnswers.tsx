import Link from "next/link";
import React, { useState, useEffect, useContext } from "react";
import { LanguageContext } from "../language-provider";

export default function LatestAnswers({ answers }: { answers: UserQuiz[] }) {
  const { translations } = useContext(LanguageContext);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [show, setShow] = useState(true);
  const lastAnswer = answers.filter((a) => a.status === "c")[0];

  useEffect(() => {
    if (!lastAnswer?.scores?.length || lastAnswer.scores.length <= 1) return;

    const interval = setInterval(() => {
      setShow(false);
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % lastAnswer.scores.length);
        setShow(true);
      }, 300);
    }, 5000);

    return () => clearInterval(interval);
  }, [lastAnswer]);

  return (
    <Link
      href="/client/profile"
      className="row-span-1 flex h-full cursor-pointer flex-col items-center justify-between gap-1 rounded-2xl border-2 border-primary bg-card/[0.7] px-4 py-4 shadow-lg backdrop-blur-xl lg:rounded-3xl lg:px-8 lg:py-6"
    >
      <h2 className="pb-5 text-left text-lg font-bold leading-tight text-primary md:text-center md:text-2xl lg:text-center lg:text-3xl">
        {translations.last_evaluation}
      </h2>
      {lastAnswer && lastAnswer?.scores?.length > 0 && (
        <div className="relative h-12 w-full">
          <div
            className={`absolute left-0 right-0 flex w-full justify-between ${
              lastAnswer.scores.length > 1
                ? `transition-all duration-300 ${show ? "opacity-100" : "opacity-0"}`
                : ""
            }`}
          >
            <p
              className={`word-break text-md font-bold leading-tight text-base-content md:text-xl lg:text-4xl ${
                lastAnswer.scores[currentIndex].construct.length > 8
                  ? "text-xs md:text-base lg:text-xl"
                  : ""
              }`}
            >
              {lastAnswer.scores[currentIndex].translated_construct ??
                lastAnswer.scores[currentIndex].construct}
            </p>
            <p className="text-3xl font-black leading-tight text-primary md:text-4xl lg:text-5xl">
              {lastAnswer.scores[currentIndex].value}
              <span className="text-[0.6rem] font-light">%</span>
            </p>
          </div>
        </div>
      )}
    </Link>
  );
}
