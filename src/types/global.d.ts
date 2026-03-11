import { networkInterfaces } from "os";
import NextAuth, { DefaultSession } from "next-auth";
import { ObjectId } from "mongoose";
import { options } from "../components/admin/AdminBarChart";
import Diary from "../app/client/diary/page";
export {};

declare global {
  interface User {
    email: string;
    _id: string;
    name: string;
    surname: string;
    company_id: string;
    dept: string;
    lastAccess?: string | undefined | null;
    role: UserRole;
    firstName?: string;
    lastName?: string;
    personalInfo?: PersonalInfo[];
    consulted_companies?: string[];
    language?: Language;
    notification_subscription?: PushSubscription | null;
  }

  interface ConstructDB {
    name_id: string;
    _id?: string;
    construct: ConstructSpec[];
    inverted: boolean;
    icon?: string;
    value?: number;
  }
  interface ConstructSpec {
    name?: string;
    abstract: string;
    description: string;
    scale: ConstructScale[];
    language: Language;
  }

  interface ConstructScale {
    text: string;
    lower: number;
  }

  interface GraphDate {
    start: Date;
    end: Date;
  }

  interface GeneralConstructs {
    constructLabels: string[];
    constructValues: (number | null)[];
    constructLablesTranslated: (string | undefined)[];
    constructInverted: boolean[];
  }

  interface DateRange {
    start: Date;
    end: Date;
  }

  interface ClusterData {
    construct: string;
    translated_construct?: string;
    clusterLabels: string[];
    clusterValues: number[];
  }

  interface aggregateDate {
    date: string;
    department: string;
    value: number;
    construct?: string;
  }

  interface globalConstructAverages {
    constructs: string[];
    values: number[];
  }

  interface Company {
    _id: string;
    name: string;
    iban?: string;
    anonymus: boolean;
    vat: string;
    psychologistDiscount?: number;
    expiredDate: Date;
    numberOfUsers: number;
    activeUsers?: number;
    quizzes: string[];
    description?: string;
    number_of_last_responses?: number; // not in db schema, used just for the system panel
    unique_users?: number; // not in db schema, used just for the system panel
  }

  /*
  S: SuperUser
  M: Manager (Admin of a department)
  A: Admin
  U: User
  N: Not verified
  C: Consulente
  */
  type UserRole = "S" | "M" | "A" | "U" | "N" | "C";

  interface UserRoleDescription {
    role: UserRole;
    description: string;
  }

  // interface Session {
  //   user: {
  //     role: UserRole;
  //     _id: string;
  //     surname?: string;
  //     completedOnboarding?: boolean;
  //     language?: Language;
  //     company?: string;
  //   } & DefaultSession["user"];
  // }

  interface ConstructDisplayScale {
    text: string;
    lower: number;
  }

  interface Construct {
    constructs: any;
    name: string;
    db_name: string;
    abstract?: string | undefined | null;
    description?: string | undefined | null;
    value?: number;
    icon?: any | undefined | null;
    inverted?: boolean;
    color?: string;
    scale: ConstructDisplayScale[];
  }

  interface OnboardingMessage {
    title: string;
    subtitle: string;
    image: string;
    backgroundColor: string;
  }

  interface Data {
    construct: string;
    value: number;
    date: string;
  }

  type Language = "it" | "en";
  type QuizType = "core" | "base" | "other" | "custom";
  type AnswerType = "single" | "multiple";
  // type ConstructName =
  //   | "stress"
  //   | "ansia"
  //   | "burnout"
  //   | "engagement"
  //   | "depressione"
  //   | "nessuno";
  type QuizStatus = "c" | "i";

  interface QuizNotification {
    quiz_title: string;
    date: string;
  }

  interface Quiz {
    _id?: string;
    visible: boolean;
    title: string;
    description: string;
    type: QuizType;
    tags: string[];
    timeRequired: Number;
    language?: Language;
    questions?: Question[];
    constructs?: string[];
    construct_points?: MaxPoints[];
    quizValuationScaleElements?: QuizValuationScaleElement[];
    evaluationMethod?: EvaluationMethod;
    noPoints?: boolean;
  }

  type EvaluationMethod = "sum" | "avg" | "";
  interface SummedPoint {
    construct: string;
    points: number;
  }

  interface MaxPoints {
    construct: string;
    max_points: number;
    min_points?: number;
  }

  interface Question {
    _id?: string;
    text: string;
    note?: string;
    tags?: string[];
    answerType: AnswerType;
    constructWeight: number;
    constructName: string;
    answers?: Answer[];
  }

  interface Answer {
    id?: string;
    text: string;
    value?: number; // the weight of the answer
  }

  interface UserQuiz {
    user_id: string;
    quiz_id: string;
    quiz_type?: QuizType;
    quiz_name: string;
    date: string;
    status: QuizStatus;
    responses: UserResponse[];
    scores: Score[];
    unscaled_scores?: Score[];
    _id?: string;
    visible?: boolean;
    comment?: string;
    ai_input?: boolean;
  }

  interface UserResponse {
    question_id?: string;
    question_text: string;
    construct: string;
    construct_weight: number;
    answer_type: AnswerType;
    userAnswers: UserAnswer[];
  }

  interface UserAnswer {
    answer_text: string;
    answer_value: number;
    scale_text?: string;
    answer_weight?: number;
  }

  interface Score {
    construct: string;
    translated_construct?: string;
    value: number;
    label?: string;
  }

  interface UserConstructDatas {
    construct: string;
    value: number;
    date?: string;
    construct_title?: string;
  }

  interface PastAnswerDatas {
    id: string;
    title: string;
    date: string;
    answers: [question: string, answer: text];
  }

  interface QuizzesFeedback {
    quiz_id: string;
    value: number;
  }

  interface CompanyScores {
    company_id: string;
    user_id: string;
    quiz_date: Date | string;
    user_dept?: string;
    scores: Score[];
    unscaled_scores?: Score[];
  }

  interface DataRange {
    start: Date;
    end: Date;
  }

  interface QuizValuationScaleElement {
    text: string;
    lower: number;
    construct: string;
  }

  interface quizCompany {
    value: string;
    label: string;
  }

  interface ExportAnswer {
    answer_text: string;
    answer_value: number;
    _id: string;
  }

  interface ExportResponse {
    question_id: string;
    question_text: string;
    construct: string;
    construct_weight: number;
    answer_type: string;
    userAnswers: ExportAnswer[];
    _id: string;
  }

  interface ExportQuizData {
    user_id: string;
    quiz_id: string;

    date: string;
    responses: ExportResponse[];
    quiz_name: string;
    personalInfo: PersonalInfo[];
    dept: string;
  }

  interface CompanyPersonalData {
    label: string;
    type: date | number | string | "select";
    options?: PersonalInfoOptions[];
  }

  interface CompanyParameters {
    deptPercentage: number;
    minimunAnswers: number;
  }

  interface PersonalInfoOptions {
    value: string;
    label: string;
  }

  interface PersonalInfo {
    label: string;
    type: string;
    value: any;
  }

  interface UserSessionInfo {
    uid: string;
    role: string;
    name: string;
    email: string;
  }

  interface DiaryEvent {
    _id?: string;
    userId: string;
    date: Date;
    title: string;
    description?: string;
    category: string;
    feeling?: 1 | 2 | 3; // l'ho messo nel caso volessimo fare un sistema di valutazione del mood, per uso futuro
    type: "event"; // Qui si possono poi mettere diversi tipi di eventi (es. musica, immagini, video, ecc.) in futuro :)
  }

  interface OpenFeedback {
    _id?: string;
    date: Date;
    userId: string;
    companyId: string;
    dept: string;
    scores?: Score[];
    feedback: string;
  }

  export interface EvaluationQuiz {
    quiz_id: string;
    title: string;
    description: string;
    areas: EvaluationAreas[];
    computeScore: QuizEvaluationScoreMethod;
    evaluationLabels: EvaluationLabel[];
  }

  export interface EvaluationAreas {
    area_id: string;
    area_text: string;
    area_description?: string;
    sections: EvaluationSection[];
    computeAreaScore: QuizEvaluationScoreMethod;
    evaluationAreaLabels: EvaluationLabel[];
  }

  export interface EvaluationSection {
    section_id: string;
    section_text: string;
    section_description?: string;
    questions: EvaluationQuestion[];
    computeSectionScore: QuizEvaluationScoreMethod;
    evaluationSectionLabels: EvaluationLabel[];
  }

  export interface EvaluationQuestion {
    question_id: string;
    question_text: string;
    description?: string;
    answers: EvaluationAnswer[];
  }

  export interface EvaluationAnswer {
    answer_text: string;
    answer_value: number;
    scale_text?: string;
  }

  export interface EvaluationLabel {
    label_text: string;
    label_value: number;
    label_color: string;
  }

  export type QuizEvaluationScoreMethod =
    | "mean"
    | "sum"
    | "max"
    | "min"
    | "four"
    | "sentinella"
    | "scaled_mean"
    | "contesto";
}
