"use client";
import React, { useContext, useEffect, useState } from "react";
import Link from "next/link";
import { Fade } from "react-awesome-reveal";
import { Button } from "../ui/button";
import { LanguageContext } from "../language-provider";
import { showQuizName } from "./QuizGallery";
import { ChevronRight } from "lucide-react";

export default function QuizHomeWidget({ q }: Readonly<{ q: Quiz[] }>) {
  const { translations } = useContext(LanguageContext);
  const [randomQuiz, setRandomQuiz] = useState<Quiz | undefined>(undefined);

  useEffect(() => {
    if (q != undefined && q.length != 0) {
      const quizWithConstruct = q.filter((quiz) => quiz.visible === true);
      const randomQuiz =
        quizWithConstruct[Math.floor(Math.random() * quizWithConstruct.length)];
      setRandomQuiz(randomQuiz);
    }
  }, [q]);

  return (
    <div className="size-full animate-gradient col-start-2 row-span-2 row-start-1 flex flex-col items-center justify-center rounded-xl bg-primary object-contain p-3 py-9 lg:rounded-2xl lg:px-4 lg:py-12">
      {randomQuiz && (
        <Fade
          cascade
          direction="up"
          triggerOnce
          damping={0.3}
          className="flex flex-col items-center justify-center text-center"
        >
          <h2
            className={`break-word text-2xl font-bold leading-tight text-white first-letter:uppercase lg:text-5xl  ${
              randomQuiz.title.length > 13
                ? "mt-1.5 text-xl md:text-3xl lg:text-4xl"
                : randomQuiz.title.length > 7
                  ? "mt-1.5 text-2xl md:text-5xl lg:text-6xl"
                  : "text-4xl md:text-6xl lg:text-7xl"
            }`}
          >
            {showQuizName(randomQuiz.title)}
          </h2>
          <p className="mt-2 break-words text-xl text-white/[0.7] md:text-2xl lg:text-3xl">
            {randomQuiz.constructs && randomQuiz.constructs.length > 0 ? (
              <>
                {randomQuiz.constructs[0]}
                {randomQuiz.constructs.length > 1 &&
                  ` + altri ${randomQuiz.constructs.length - 1}`}
              </>
            ) : null}
          </p>
          <p className="mt-2 lg:text-xl">
            {randomQuiz.description && randomQuiz.description.length > 50
              ? randomQuiz.description.substring(0, 50) + "..."
              : (randomQuiz.description ?? "")}
          </p>
          <Button
            variant={"expandIcon"}
            iconPlacement="right"
            Icon={ChevronRight}
            className="mt-4 cursor-pointer rounded-full border-2 border-white bg-white text-xl text-primary hover:bg-transparent hover:text-white"
          >
            <Link
              href={`/client/quiz/${randomQuiz.title}`}
              className="uppercase"
            >
              {translations.start}
            </Link>
          </Button>
        </Fade>
      )}
    </div>
  );
}
