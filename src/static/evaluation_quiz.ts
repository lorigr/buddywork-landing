import { inail } from "@/utils/INAIL";

export const quiz_inail: EvaluationQuiz = inail;

export function getEvaluationMethodOutput(
  method: QuizEvaluationScoreMethod,
  values: number[],
): number {
  switch (method) {
    case "mean":
      return computeMean(values);
    case "sum":
      return computeSum(values);
    case "max":
      return Math.max(...values);
    case "min":
      return Math.min(...values);
    case "four":
      return computeFour(values);
    case "sentinella":
      return computeSentinella(values);
    case "scaled_mean":
      return computeScaledMean(values);
    case "contesto":
      return computeContesto(values);
    default:
      return -999;
  }
}

export function getEvaluationMethodOutputFromId(
  id: string,
  type: "area" | "section" | "final",
  values: number[],
): number {
  let method: QuizEvaluationScoreMethod;
  if (type === "area") {
    method = quiz_inail.areas.find((a) => a.area_id === id)?.computeAreaScore!;
  } else if (type === "section") {
    method = quiz_inail.areas
      .map((a) => a.sections)
      .flat()
      .find((s) => s.section_id === id)?.computeSectionScore!;
  } else if (type === "final") {
    method = quiz_inail.computeScore;
  } else {
    return -999;
  }
  const res = getEvaluationMethodOutput(method, values);
  return res;
}

export function getEvaluationLabelFromId(
  id: string,
  type: "area" | "section" | "final",
  score: number | undefined,
) {
  if (score === undefined) return "";
  let labels: EvaluationLabel[];
  if (type === "area") {
    labels = quiz_inail.areas.find(
      (a) => a.area_id === id,
    )?.evaluationAreaLabels!;
  } else if (type === "section") {
    labels = quiz_inail.areas
      .map((a) => a.sections)
      .flat()
      .find((s) => {
        return s.section_id === id;
      })?.evaluationSectionLabels!;
  } else if (type === "final") {
    labels = quiz_inail.evaluationLabels;
  } else {
    return "";
  }
  let [label, color] = findClosestLabel(score, labels);
  return [label, color];
}

function findClosestLabel(score: number, labels: EvaluationLabel[]) {
  let closestLabel = "";
  let closestColor = "";
  let closestValue = -Infinity;

  for (let i = 0; i < labels.length; i++) {
    if (
      score >= labels[i].label_value &&
      labels[i].label_value > closestValue
    ) {
      closestValue = labels[i].label_value;
      closestLabel = labels[i].label_text;
      closestColor = labels[i].label_color;
    }
  }
  //console.log("closest", [closestLabel, closestColor]);
  return [closestLabel, closestColor];
}

function computeMean(values: number[]): number {
  let ret = 0;
  for (let i = 0; i < values.length; i++) {
    ret += values[i];
  }
  return ret / values.length;
}

function computeScaledMean(values: number[]): number {
  // scale every element on a scale from 0 to 100, then compute the mean
  let min = Math.min(...values);
  let max = Math.max(...values);
  let scaledValues;
  if (min === max) {
    scaledValues = values.map(() => 100);
  } else {
    scaledValues = values.map((v) => ((v - min) / (max - min)) * 100);
  }
  return computeMean(scaledValues);
}

function computeContesto(values: number[]): number {
  if (values.length === 6) {
    // compute the mean of the first 5 values
    let mean = computeMean(values.slice(0, 5));
    // subtract the last value
    return mean - values[5];
  } else {
    return -999;
  }
}

function computeSentinella(values: number[]): number {
  const sum = values.reduce((a, b) => a + b, 0);
  if (sum >= 0 && sum <= 10) {
    return 0;
  } else if (sum > 10 && sum <= 20) {
    return 6;
  } else if (sum > 20 && sum <= 40) {
    return 16;
  }
  return -999;
}

function computeFour(values: number[]): number {
  // sum all values and return -4 if the sum is equal to 0, return 0 otherwise
  return values.reduce((a, b) => a + b, 0) === 0 ? -4 : 0;
}

function computeSum(values: number[]): number {
  return values.reduce((a, b) => a + b, 0);
}

export function getSectionIdFromQuestionId(
  quiz: EvaluationQuiz,
  question_id: string,
): string {
  for (let area of quiz.areas) {
    for (let section of area.sections) {
      for (let question of section.questions) {
        if (question.question_id === question_id) {
          return section.section_id;
        }
      }
    }
  }
  return "";
}

export function getRGBfromColor(color: string): string {
  switch (color) {
    case "green":
      return "rgb(0, 128, 0)";
    case "lightgreen":
      return "rgb(144, 238, 144)";
    case "orange":
      return "rgb(255, 165, 0)";
    case "red":
      return "rgb(255, 0, 0)";
    case "white":
      return "rgb(255, 255, 255)";
    default:
      return "rgb(0, 0, 0)";
  }
}
// Saved responses to evaluation quiz on database
export interface QuizEvaluationSaved {
  _id: string;
  quiz_id: string;
  company_id: string;
  department_name: string;
  date: Date;
  status: "C" | "I"; // Completed or Incomplete
  responses: QuizEvaluationResponse[];
  generalScore: number;
  generalLabel: string;
  generalColor: string;
  areaScores: ComputedScores[];
  sectionScores: ComputedScores[];
  evaluationPartecipants: EvaluationPartecipant[];
}

export interface QuizEvaluationResponse {
  question_id: string;
  answer_value: number;
}

export interface ComputedScores {
  level_id: string;
  level_score: number;
  level_label: string;
  level_color: string;
}

export interface EvaluationPartecipant {
  role: string;
  name: string;
}
