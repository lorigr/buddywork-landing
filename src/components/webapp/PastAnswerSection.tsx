"use client";

import React, { useRef, useContext } from "react";
import { Disclosure } from "@headlessui/react";
import Link from "next/link";
import {
  deleteUserQuizIncompleted,
  FetchUserPastAnswer,
} from "@/fetch/userFetch";
import { toast } from "sonner";
import { Button } from "../ui/button";
import { LanguageContext } from "../language-provider";
import PastAnswerDetailCard from "./PastAnswerDetailCard";
import { FetchConstruct } from "@/fetch/constructFetch";
import InteractiveCompleteSection from "./InteractiveCompleteSection";

export default function PastAnswerSection() {
  const { constructs, loading: loadedConstructs } = FetchConstruct();
  const { language, translations } = useContext(LanguageContext);
  const { pastAnswers, isLoading, isError, mutate } = FetchUserPastAnswer();

  const firstQuizRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const handleDelete = async (id: string | undefined) => {
    if (!id) return;
    deleteUserQuizIncompleted(id).then((res) => {
      if (res?.status === 200) {
        toast.success(translations.quiz_deleted);
        mutate();
      } else {
        toast.error("Errore nell'eliminazione del quiz");
      }
    });
  };

  const groupedQuizzes = pastAnswers?.reduce(
    (acc, quiz) => {
      const month = new Date(quiz.date).toLocaleString(language, {
        month: "long",
        year: "numeric",
      });
      if (!acc[month]) {
        acc[month] = [];
      }
      acc[month].push(quiz);
      return acc;
    },
    {} as Record<string, UserQuiz[]>,
  );

  const scrollToFirstQuiz = (month: string) => {
    if (firstQuizRefs.current[month]) {
      firstQuizRefs.current[month]?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="mx-auto flex w-full flex-col items-center justify-center">
      {isLoading && (
        <div className="mt-10 flex h-full w-full justify-center">
          <span className="loading loading-ball loading-lg text-primary"></span>
        </div>
      )}
      {!pastAnswers ||
        (pastAnswers.length === 0 && (
          <InteractiveCompleteSection
            title={translations.no_data_show}
            subtitle={`${translations.start_by_compiling}`}
            image_path={"/various/quiz.svg"}
            button_text={translations.start_now.toUpperCase()}
            button_link={"/client"}
          />
        ))}
      {groupedQuizzes && Object.entries(groupedQuizzes).length > 0 && (
        <>
          {Object.entries(groupedQuizzes).map(([month, pastAnswers]) => (
            <Disclosure
              key={month}
              as="div"
              className="my-4 w-full"
              defaultOpen
            >
              {({ open }) => (
                <>
                  <Disclosure.Button
                    className="flex w-full justify-between rounded-lg px-4 py-2 text-base-content"
                    onClick={() => {
                      if (!open) {
                        scrollToFirstQuiz(month);
                      }
                    }}
                  >
                    <span className="float-left w-full text-left text-2xl font-semibold first-letter:uppercase">
                      {month}
                    </span>
                    <span className="ml-2 cursor-pointer pt-1 font-black text-primary underline">
                      {open ? (
                        <p className="font-bold text-primary underline">
                          {translations.hide}
                        </p>
                      ) : (
                        <p className="font-bold text-primary underline">
                          {translations.show}
                        </p>
                      )}
                    </span>
                  </Disclosure.Button>

                  <Disclosure.Panel>
                    <div className="flex flex-col space-y-3 px-2">
                      {pastAnswers.map((answer) => (
                        <PastAnswerDetailCard
                          key={`${answer.date}-${answer.quiz_id}`}
                          answer={answer}
                          constructs={constructs}
                          handleDelete={handleDelete}
                        />
                      ))}
                    </div>
                  </Disclosure.Panel>
                </>
              )}
            </Disclosure>
          ))}
        </>
      )}
    </div>
  );
}
