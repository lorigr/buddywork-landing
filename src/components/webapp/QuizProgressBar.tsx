import React, { useContext } from "react";
import { LanguageContext } from "../language-provider";

interface ProgressBarProps {
  totalQuestions: number;
  currentPage: number;
}

const ProgressBar: React.FC<ProgressBarProps> = ({
  totalQuestions,
  currentPage,
}) => {
  const { translations } = useContext(LanguageContext);
  const position = currentPage + 1;
  const remainingQuestions = totalQuestions - position;
  const progressPercentage = (position / totalQuestions) * 100;

  return (
    <div className="w-full">
      <div className="mb-2 flex justify-between">
        <span className="text-base-content">
          {remainingQuestions}{" "}
          {remainingQuestions === 1
            ? translations.remain
            : translations.remains}
        </span>
        <span className="font-medium text-base-content">
          {Math.round(progressPercentage)}
          <span className="text-xs">%</span>
        </span>
      </div>
      <div className="relative h-4 w-full rounded bg-card/[0.5]">
        <div
          className="animate-gradient gradient-animate absolute h-full rounded bg-gradient-to-r from-secondary to-primary"
          style={{ width: `${progressPercentage}%` }}
        />
      </div>
    </div>
  );
};

export default ProgressBar;
