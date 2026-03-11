import { getBarColor, getPercentageColorClass } from "@/utils/color_mapping";
import React from "react";

export default function FeedbackCard({
  score,
  constructs,
  language,
}: Readonly<{
  score: Score;
  constructs: ConstructDB[];
  language: string;
}>) {
  function getTranslation(construct_to_translate: string) {
    const construct = constructs.find(
      (c) => c.name_id === construct_to_translate,
    );
    const translation = construct?.construct.find(
      (c) => c.language === language,
    );
    return translation?.name;
  }

  function getConstructInverted(constructId: string): boolean {
    return constructs.find((c) => c.name_id === constructId)?.inverted || false;
  }

  const isInverted = getConstructInverted(score.construct);

  console.log("constructs", constructs);
  console.log("constructId", score.construct);
  console.log("score", score);
  return (
    <div
      key={score.construct}
      className={`flex w-full max-w-2xl flex-col items-center justify-center rounded-xl bg-opacity-20 px-6 py-4 text-center ${getBarColor(
        {
          percentage: score.value,
          inverted: isInverted,
        },
      )}`}
    >
      <h1 className="pt-0 text-5xl font-black text-base-content">
        {getTranslation(score.construct)}
      </h1>
      <p
        className={`pt-3 text-4xl font-black md:text-5xl lg:text-6xl ${getPercentageColorClass(
          {
            percentage: score.value,
            inverted: isInverted,
          },
        )}`}
      >
        {score.value}
        <span className="text-lg">%</span>
      </p>
      {/* Slider mapped in percentage */}
      <div className="mt-4 w-full">
        <input
          type="range"
          min="0"
          max="100"
          value={score.value}
          className={"slider text-primary accent-primary "}
          style={{ width: "100%" }}
          disabled
        />
      </div>
      <h4 className="text-3xl font-bold first-letter:uppercase">
        <span
          className={`${getPercentageColorClass({
            percentage: score.value,
            inverted: isInverted,
          })}`}
        >
          {score.label}
        </span>
      </h4>
    </div>
  );
}
