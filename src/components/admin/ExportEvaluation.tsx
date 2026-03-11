"use client";
import React, { useEffect, useState } from "react";
import {
  checkCompletition,
  fetchAnswers,
  updateEvaluation,
} from "@/fetch/admin/evaluation";
import { toast } from "sonner";

interface QuizPageProps {
  quiz: EvaluationQuiz;
  id: string;
  answers: Record<string, number>;
}

const ExportEvaluation: React.FC<QuizPageProps> = ({ quiz, id, answers }) => {
  return (
    <div className="container mx-auto px-2 lg:px-4 lg:py-2">
      <h1 className="mx-auto mb-4 w-full text-center text-6xl font-bold">
        {quiz.title}
      </h1>
      <p className="mb-14 text-justify text-lg lg:text-xl">
        {quiz.description}
      </p>
      {quiz.areas.map((area) => (
        <div key={area.area_id} className="mb-8">
          <h2 className="rounded-t-xl bg-primary py-4 text-center text-2xl font-bold uppercase">
            {area.area_text}
          </h2>
          {area.area_description && (
            <p className="mb-4 text-sm text-base-content/[0.8]">
              {area.area_description}
            </p>
          )}
          <div className="mb-6 rounded-b-xl bg-base-200/[0.5] px-4 py-5 lg:px-10">
            {area.sections.map((section) => (
              <div key={section.section_id} className="mb-20">
                <h3 className="mb-2 text-3xl font-bold ">
                  {section.section_text}
                </h3>
                {section.section_description && (
                  <p className="text-md mb-6 px-2 text-base-content/[0.8]">
                    {section.section_description}
                  </p>
                )}
                {section.questions.map((question) => (
                  <div key={question.question_id} className="mb-4 pb-4 pl-5">
                    <h4 className="text-xl font-semibold">
                      {question.question_text}
                    </h4>
                    {question.description && (
                      <p className="text-md mb-4 text-base-content/[0.8]">
                        {question.description}
                      </p>
                    )}
                    <div className="mx-auto grid max-w-2xl grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
                      {question.answers.map((answer) => (
                        <label
                          key={answer.answer_text}
                          className="flex flex-row items-center space-x-2 text-center md:flex-col md:space-x-0 lg:flex-col-reverse lg:space-x-0"
                        >
                          <input
                            type="radio"
                            name={question.question_id}
                            value={answer.answer_value}
                            checked={
                              answers[question.question_id] ===
                              answer.answer_value
                            }
                            className="h-4 w-4 border-gray-300 bg-gray-100 text-primary focus:ring-blue-500 "
                          />
                          <span className="text-bold pb-1 text-lg">
                            {answer.answer_text}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default ExportEvaluation;
