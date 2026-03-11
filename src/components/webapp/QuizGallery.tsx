import React, { useContext } from "react";
import { Card, CardContent, CardTitle } from "@/components/ui/card";
import { CARD_COLORS } from "./ScrollableCards";
import { motion } from "framer-motion";
import { FADE_DOWN_ANIMATION_VARIANTS } from "@/lib/framer_motion_animations";
import { toast } from "sonner";
import ShinyButton from "../ui/shiny-button";
import { LanguageContext } from "../language-provider";

export function showQuizName(quiz_name: string): string {
  if (quiz_name && quiz_name.match(/^\((en|it|fr|es)\)/)) {
    return quiz_name.substring(4);
  }
  return quiz_name;
}

export default function QuizGallery({
  quizzes,
}: Readonly<{ quizzes: Quiz[] }>) {
  const { translations } = useContext(LanguageContext);
  const startQuiz = (quiz_name: string) => {
    if (!quiz_name) {
      toast.error("Errore durante l'inizio del quiz");
      return;
    }
    window.location.href = `/client/quiz/${quiz_name}`;
  };

  return (
    <div className="mx-auto mb-20 w-full max-w-4xl">
      <motion.div
        initial="hidden"
        animate="show"
        viewport={{ once: true }}
        variants={{
          hidden: {},
          show: {
            transition: {
              staggerChildren: 0.15,
            },
          },
        }}
        className="grid w-full grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-2"
      >
        {quizzes != undefined && quizzes.length > 0 && (
          <>
            {quizzes.map((quiz, index) => (
              <motion.div
                key={quiz._id}
                variants={FADE_DOWN_ANIMATION_VARIANTS}
              >
                <Card
                  className={`w-full cursor-pointer select-none rounded-3xl border-none bg-gradient-to-tr pt-3 shadow-lg ${
                    quiz.visible ? "bg-gradient-to-tr" : "bg-gray-500"
                  }
                 ${CARD_COLORS[index % CARD_COLORS.length].background} text-${
                   CARD_COLORS[index % CARD_COLORS.length].color
                 }   
                `}
                >
                  <div className="flex h-full flex-col items-center justify-center p-3 text-center">
                    <CardContent className="flex flex-col items-center justify-center space-y-4">
                      <CardTitle
                        className={`cursor-pointer font-black hover:opacity-80 ${
                          quiz.title.length > 14
                            ? "text-xl lg:text-2xl"
                            : quiz.title.length > 7
                              ? "text-2xl lg:text-3xl"
                              : "text-4xl lg:text-5xl"
                        }`}
                      >
                        {showQuizName(quiz.title)}
                      </CardTitle>

                      <div className="w-full">
                        <ul className="mx-auto flex w-auto flex-col justify-center space-y-0.5 text-center">
                          {quiz.constructs && quiz.constructs.length > 0 ? (
                            <>
                              {quiz.constructs.slice(0, 1).map((construct) => (
                                <li
                                  key={construct}
                                  className="text-base-color border-base-color mx-auto w-fit items-center justify-center whitespace-nowrap rounded-full border border-base-content px-4 text-lg lg:text-xl"
                                >
                                  {construct}
                                </li>
                              ))}
                              {quiz.constructs.length > 1 && (
                                <li className="text-sm text-base-content/[0.8] lg:text-lg">
                                  {translations.and_others}{" "}
                                  {quiz.constructs.length - 1}
                                </li>
                              )}
                            </>
                          ) : null}
                        </ul>
                      </div>
                      <div className="text-base-content/80">
                        {quiz.description.length > 50
                          ? `${quiz.description.slice(0, 50)}...`
                          : quiz.description}
                      </div>

                      <ShinyButton
                        className="shadow-2xl "
                        onClick={() => startQuiz(quiz.title)}
                      >
                        {translations.start}
                      </ShinyButton>
                    </CardContent>
                  </div>
                </Card>
              </motion.div>
            ))}
          </>
        )}
      </motion.div>
      {quizzes != undefined && quizzes.length === 0 && (
        <div className="flex h-full w-full justify-center pt-10">
          <h2 className="mx-auto w-full max-w-2xl text-2xl font-medium text-secondary">
            {translations.no_quizzes}
          </h2>
        </div>
      )}
    </div>
  );
}
