"use client";
import React, { useContext, useEffect } from "react";
import { FetchQuizzes } from "@/fetch/quizFetch";
import { ScrollableCards } from "./ScrollableCards";
import { LanguageContext } from "../language-provider";

export function QuizSuggestion({
  activeQuiz,
}: Readonly<{ activeQuiz: string }>) {
  const { translations } = useContext(LanguageContext);
  const { q, loading } = FetchQuizzes();
  const [randomQuiz, setRandomQuiz] = React.useState<Quiz[]>([]);
  const RANDOM_QUIZ_NUMBER = 6;
  const [loaded, setLoaded] = React.useState(false);

  useEffect(() => {
    if (!q || q.length === 0) {
      return;
    }
    const selectedQuizzes = q.filter((quiz) => quiz.title !== activeQuiz);
    const shuffled = [...selectedQuizzes].sort(() => 0.5 - Math.random());
    const randomQuizzes = shuffled.slice(0, RANDOM_QUIZ_NUMBER);
    setRandomQuiz(randomQuizzes);
    setLoaded(true);
  }, [q, activeQuiz]);

  return (
    <>
      {loaded && (
        <div className="motion-preset-fade-lg h-full w-full py-10">
          <h3 className="ml-2 text-left text-3xl font-bold text-secondary md:text-4xl lg:text-5xl">
            {translations.quizzes}
          </h3>
          <ScrollableCards quizzes={randomQuiz} />
        </div>
      )}
    </>
  );
}
