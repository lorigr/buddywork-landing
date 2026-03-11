import React, { use, useEffect } from "react";
import VerticalBentoBox from "@/components/webapp/VerticalBentoBox";
import BlurFade from "../magicui/blur-fade";
import QuizHomeWidget from "./QuizHomeWidget";
import QuickDiaryAddButton from "./QuickDiaryAddButton";
import LatestAnswers from "./LatestAnswers";
import ColorBubble from "./ColorBubble";

export interface LastValue {
  label: string;
  value: number;
  date: string;
}

export default function HomeBentoBoxes({
  constructs,
  pastAnswers,
  lang,
  fetchedQuizzes,
  allAnswers,
}: Readonly<{
  constructs: ConstructDB[];
  pastAnswers: Map<string, LastValue[]>;
  lang: string;
  fetchedQuizzes: Quiz[];
  allAnswers: UserQuiz[];
}>) {
  function getPastAnswers(construct: ConstructDB) {
    if (pastAnswers.size === 0) {
      return [];
    }
    // const constructName =
    //   construct.construct.find((c) => c.language === lang)?.name ?? "";
    const constructName = construct.name_id;
    if (pastAnswers.has(constructName)) {
      return pastAnswers.get(constructName) ?? [];
    }
    return [];
  }

  return (
    <div className="mx-auto mb-24 h-fit w-full max-w-6xl">
      {allAnswers && allAnswers.length > 0 && (
        <>
          <BlurFade delay={0.25} inView>
            <div className="mb-3 grid grid-cols-2 gap-3">
              <QuickDiaryAddButton />
              <LatestAnswers answers={allAnswers} />
              {fetchedQuizzes != undefined && (
                <QuizHomeWidget q={fetchedQuizzes} />
              )}
            </div>
          </BlurFade>
          <div className="grid grid-cols-2 gap-3">
            {constructs.map((construct, index) => (
              <BlurFade key={index} delay={0.4 + index * 0.05} inView>
                {pastAnswers.size > 0 && (
                  <VerticalBentoBox
                    constructs={construct}
                    lastValues={getPastAnswers(construct)}
                    lang={lang}
                  />
                )}
              </BlurFade>
            ))}
          </div>
        </>
      )}
      <ColorBubble
        position="top"
        className="margin-auto -top-10 -z-20 w-full"
      />
    </div>
  );
}
