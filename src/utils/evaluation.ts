import {
  QuizEvaluationSaved,
  getEvaluationLabelFromId,
  getEvaluationMethodOutput,
  quiz_inail,
} from "@/static/evaluation_quiz";
import exp from "constants";

export function updateAnswers(
  quiz: QuizEvaluationSaved,
  answers: Record<string, number>,
): QuizEvaluationSaved {
  // convert the answers object to an array of objects
  const answersArray = Object.entries(answers).map(([questionId, value]) => ({
    question_id: questionId,
    answer_value: value,
  }));
  // update the quiz with the new answers
  quiz.responses = answersArray;
  return quiz;
}

export function computeScores(quiz: QuizEvaluationSaved) {
  // Mappatura dei punteggi per sezione e area
  const sectionScoresMap: { [sectionId: string]: number[] } = {};

  // Elaborazione delle risposte per calcolare i punteggi delle sezioni
  quiz.responses.forEach((response) => {
    // Trovare la sezione e l'area corrispondente alla risposta
    quiz_inail.areas.forEach((area) => {
      area.sections.forEach((section) => {
        section.questions.forEach((question) => {
          if (question.question_id === response.question_id) {
            if (!sectionScoresMap[section.section_id]) {
              sectionScoresMap[section.section_id] = [];
            }
            sectionScoresMap[section.section_id].push(response.answer_value);
          }
        });
      });
    });
  });

  // Calcolo dei punteggi per sezione e salvataggio dell'ID della sezione
  const sectionScores = quiz_inail.areas.flatMap((area) =>
    area.sections.map((section) => {
      const scores = sectionScoresMap[section.section_id] || [];
      let tmp_score = getEvaluationMethodOutput(
        section.computeSectionScore,
        scores,
      );
      tmp_score = Math.round(tmp_score);
      const [label, color] = getEvaluationLabelFromId(
        section.section_id,
        "section",
        tmp_score,
      );
      return {
        level_id: section.section_id,
        level_score: tmp_score,
        level_label: label,
        level_color: color,
      };
    }),
  );

  // Calcolo dei punteggi per area e salvataggio dell'ID dell'area
  const areaScores = quiz_inail.areas.map((area) => {
    const sectionScoresInArea = area.sections.map((section) => {
      return getEvaluationMethodOutput(
        section.computeSectionScore,
        sectionScoresMap[section.section_id] || [],
      );
    });
    let tmp_score = getEvaluationMethodOutput(
      area.computeAreaScore,
      sectionScoresInArea,
    );
    const [label, color] = getEvaluationLabelFromId(
      area.area_id,
      "area",
      tmp_score,
    );
    tmp_score = Math.round(tmp_score);
    return {
      level_id: area.area_id,
      level_score: tmp_score,
      level_label: label,
      level_color: color,
    };
  });

  // Calcolo del punteggio generale
  let generalScore = getEvaluationMethodOutput(
    quiz_inail.computeScore,
    areaScores.map((area) => area.level_score),
  );

  const [generalLabel, generalColor] = getEvaluationLabelFromId(
    "final",
    "final",
    generalScore,
  );

  generalScore = Math.round(generalScore);
  return {
    generalScore,
    generalLabel,
    areaScores,
    sectionScores,
    generalColor,
  };
}

export function checkFinished(quiz: QuizEvaluationSaved) {
  const answers = quiz.responses;
  const allQuestionsAnswered = quiz_inail.areas.every((area) =>
    area.sections.every((section) =>
      section.questions.every((question) =>
        answers.some((answer) => answer.question_id === question.question_id),
      ),
    ),
  );
  return allQuestionsAnswered;
}
