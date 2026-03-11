"use client";
import { processDateToShow } from "@/app/client/detail/[id]/utils";
import React, { useContext } from "react";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Progress } from "../ui/progress";
import { showQuizName } from "./QuizGallery";
import { getBarColor, getPercentageColorClass } from "@/utils/color_mapping";
import { Button } from "@/components/ui/button";
import { LanguageContext } from "../language-provider";
import Link from "next/link";
import { ArrowDownIcon, ArrowRightIcon, ArrowUpIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

export interface PastAnswerDetailCardProps {
  answer: UserQuiz;
  constructs: ConstructDB[];
  handleDelete?: (id: string | undefined) => void;
}

export default function PastAnswerDetailCard({
  answer,
  constructs,
  handleDelete,
}: PastAnswerDetailCardProps) {
  const { translations } = useContext(LanguageContext);

  // Mock function to determine trend (would be replaced with actual trend data)
  const getTrendIcon = (score: number) => {
    if (score > 70) return <ArrowUpIcon className="h-4 w-4 text-green-500" />;
    if (score < 40) return <ArrowDownIcon className="h-4 w-4 text-red-500" />;
    return <ArrowRightIcon className="h-4 w-4 text-yellow-500" />;
  };

  return (
    <Card className="w-full rounded-lg border bg-card p-4 shadow-md transition-all hover:shadow-lg">
      <Collapsible className="w-full">
        <div className="flex w-full flex-col lg:px-6">
          <div className="flex flex-row items-center justify-between">
            <div className="flex items-center gap-2">
              {answer.quiz_name ? (
                <span
                  className={`cursor-pointer font-black text-primary hover:opacity-80 ${
                    showQuizName(answer.quiz_name).length > 14
                      ? "text-xl lg:text-2xl"
                      : showQuizName(answer.quiz_name).length > 7
                        ? "text-2xl lg:text-5xl"
                        : "text-4xl lg:text-6xl"
                  }`}
                >
                  {showQuizName(answer.quiz_name)}
                </span>
              ) : (
                <span className="cursor-pointer text-2xl font-black text-primary hover:opacity-80 lg:text-5xl ">
                  AI Report
                </span>
              )}
            </div>
            <div className="flex flex-row items-center space-x-3">
              <Badge variant="outline" className="font-normal">
                {processDateToShow(answer.date)}
              </Badge>
            </div>
          </div>
          <div className="pt-5 lg:px-2">
            {answer.status === "i" ? (
              <div className="flex items-center justify-center pb-10">
                <p className="rounded-md bg-orange-400/10 px-6 py-3 text-lg font-medium text-orange-400 lg:text-xl">
                  {translations.incomplete_quiz}
                </p>
              </div>
            ) : (
              <>
                {answer.scores.map((score: Score) => {
                  const isInverted =
                    constructs.find((c) => c.name_id === score.construct)
                      ?.inverted ?? false;

                  return (
                    <div
                      className="mb-8 rounded-lg bg-base-100/5 p-4 transition-colors hover:bg-base-100/10"
                      key={score.construct}
                    >
                      <div className="mb-2 flex items-center justify-between text-base">
                        <div className="flex items-center gap-2">
                          <span className="text-left font-bold leading-snug lg:text-3xl">
                            {score.translated_construct ?? score.construct}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <p
                            className={`${getPercentageColorClass({
                              percentage: score.value,
                              inverted: isInverted,
                            })} text-2xl font-black lg:text-4xl`}
                          >
                            {score.value}
                            <span className="text-xs font-light">%</span>
                          </p>
                        </div>
                      </div>
                      <div className="relative">
                        <Progress
                          value={score.value}
                          className="mt-2 h-3 w-full bg-gray-600/30"
                          indicatorColor={getBarColor({
                            percentage: score.value,
                            inverted: isInverted,
                          })}
                        />
                        <div className="mt-1 flex justify-between text-xs text-gray-400">
                          <span>0%</span>
                          <span>{score.label}</span>
                          <span>100%</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </>
            )}
          </div>
          {!answer.quiz_name && (
            <div className="flex items-center justify-center pb-10 text-left">
              <p className="rounded-md px-6 py-3 text-lg font-medium italic text-base-content/[0.8] lg:text-2xl">
                &quot;{answer.comment}&quot;
              </p>
            </div>
          )}
          {answer.quiz_name && (
            <>
              <div className="mt-4 flex flex-row justify-center space-x-3">
                {handleDelete && answer.status === "i" && (
                  <Button
                    variant={"destructive"}
                    onClick={() => handleDelete(answer._id)}
                  >
                    {translations.delete}
                  </Button>
                )}
                <Link href={`/client/quiz/${answer.quiz_name}`}>
                  <Button variant={"default"} className="uppercase">
                    {answer.status === "i"
                      ? translations.continue
                      : translations.recompile}
                  </Button>
                </Link>
              </div>
              <CollapsibleTrigger className="w-full">
                <p className="flex cursor-pointer items-center justify-center gap-2 py-4 font-medium text-primary/80 transition-colors hover:text-primary">
                  {translations.show_responses}
                  <ArrowDownIcon className="h-4 w-4" />
                </p>
              </CollapsibleTrigger>
            </>
          )}
        </div>

        <CollapsibleContent className="mt-6 border-t pt-6">
          {answer.responses.map((a: UserResponse, index) => (
            <div
              key={index}
              className="3 flex flex-col rounded-lg bg-base-100/5 p-4 transition-colors hover:bg-base-100/10 lg:px-6"
            >
              <h4 className="text-left text-lg font-bold leading-none text-primary lg:text-xl">
                {a.question_text}
              </h4>
              <span className="pt-3 text-base font-medium lg:text-lg">
                {a.userAnswers.length > 0 ? (
                  <>
                    {a.userAnswers.map((answer: UserAnswer, index) => (
                      <p key={index} className="text-left">
                        {answer.answer_text}
                      </p>
                    ))}
                  </>
                ) : (
                  <span className="text-base text-red-400">
                    {translations.no_responses}
                  </span>
                )}
              </span>
            </div>
          ))}
        </CollapsibleContent>
      </Collapsible>
    </Card>
  );
}
