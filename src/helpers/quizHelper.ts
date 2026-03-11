import Quiz from "@/app/models/Quiz";

// Compute max and min possible scores for each construct
export async function computeMaxValue(quiz_id: string): Promise<MaxPoints[]> {
  const quiz = await Quiz.findOne({ _id: quiz_id });
  const maxPointsArray: MaxPoints[] = [];

  if (quiz) {
    if (quiz.evaluationMethod === "avg") {
      for (const question of quiz.questions) {
        const highestAnswerValue = Math.max(
          ...question.answers.map(
            (answer: { value: number }) => answer.value || 0, // default value of 0, if value in db in not present
          ),
        );
        const lowestAnswerValue = Math.min(
          ...question.answers.map(
            (answer: { value: number }) => answer.value || 0, // default value of 0, if value in db in not present
          ),
        );

        const maxValue = question.constructWeight * highestAnswerValue;
        const minValue = question.constructWeight * lowestAnswerValue;

        const existingMaxMinPoints = maxPointsArray.find(
          (maxMinPoints) => maxMinPoints.construct === question.constructName,
        );

        if (existingMaxMinPoints) {
          existingMaxMinPoints.max_points = Math.max(
            existingMaxMinPoints.max_points,
            maxValue,
          );
          existingMaxMinPoints.min_points = Math.min(
            existingMaxMinPoints.min_points!,
            minValue,
          );
        } else {
          const maxMinPoints: MaxPoints = {
            construct: question.constructName,
            max_points: maxValue,
            min_points: minValue,
          };
          maxPointsArray.push(maxMinPoints);
        }
      }
    }
    if (quiz.evaluationMethod === "sum") {
      for (const question of quiz.questions) {
        let maxValue = 0;
        if (question.answerType === "single") {
          const highestAnswerValue = Math.max(
            ...question.answers.map(
              (answer: { value: number }) => answer.value || 1, // default value of 1, if value in db in not present
            ),
          );
          maxValue = question.constructWeight * highestAnswerValue;
        } else if (question.answerType === "multiple") {
          const totalValue = question.answers.reduce(
            (acc: number, answer: { value: number }) => {
              return acc + (answer.value || 1) * question.constructWeight;
            },
            0,
          );
          maxValue = totalValue;
        }

        const existingMaxPoints = maxPointsArray.find(
          (maxPoints) => maxPoints.construct === question.constructName,
        );
        if (existingMaxPoints) {
          existingMaxPoints.max_points += maxValue;
        } else {
          const maxPoints: MaxPoints = {
            construct: question.constructName,
            max_points: maxValue,
          };
          maxPointsArray.push(maxPoints);
        }
      }
    }
  }
  return maxPointsArray;
}
