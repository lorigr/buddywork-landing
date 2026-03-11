export function createMatrix(
  quizDataArray: ExportQuizData[],
  quizMap: Map<string, number>,
  personal_data: boolean,
): (string | number)[][] {
  const userDateMap = new Map<string, Set<string>>(); // To track unique user-date combinations
  const userProgressMap = new Map<string, number>(); // To track user progress numbers
  const personalInfoHeaders = new Set<string>();
  const quizHeaders: string[] = [];
  const quizSums: { [quizName: string]: number } = {};
  const userDateResponses: { [userDateKey: string]: (string | number)[] } = {};

  // Populate quiz headers based on quizMap
  quizMap.forEach((numQuestions, quizName) => {
    for (let i = 1; i <= numQuestions; i++) {
      const header = `${quizName}-${i}`;
      quizHeaders.push(header);
    }
    quizSums[quizName] = 0; // Initialize sum for each quiz
  });

  let progress = 0;

  // First pass: assign progress numbers to each unique user
  quizDataArray.forEach((quizData) => {
    const userId = quizData.user_id.toString();
    if (!userProgressMap.has(userId)) {
      userProgressMap.set(userId, progress++);
    }
  });

  // Process user data
  quizDataArray.forEach((quizData) => {
    const userId = quizData.user_id.toString();
    const responseDate = new Date(quizData.date).toISOString().split("T")[0]; // Format: YYYY-MM-DD
    const userDateKey = `${userId}-${responseDate}`;

    // Add user-date combination if not already present
    if (!userDateMap.has(userId)) {
      userDateMap.set(userId, new Set<string>());
    }
    userDateMap.get(userId)?.add(responseDate);

    // Initialize user-date response array if not exists
    if (!userDateResponses[userDateKey]) {
      userDateResponses[userDateKey] = new Array(
        personalInfoHeaders.size + quizHeaders.length + quizMap.size + 3, // +3 for progress, dept and date
      ).fill(999); // Default value 999
      userDateResponses[userDateKey][0] = userProgressMap.get(userId) || 0; // Use consistent progress for same user
      userDateResponses[userDateKey][1] = quizData.dept || ""; // dept
      userDateResponses[userDateKey][2] = responseDate; // date
    }

    if (personal_data) {
      // Add personalInfo as columns and values
      quizData.personalInfo.forEach((info) => {
        personalInfoHeaders.add(info.label);
        const personalInfoArray = Array.from(personalInfoHeaders);
        const columnIndex = personalInfoArray.indexOf(info.label) + 3; // +3 for progress, dept and date
        userDateResponses[userDateKey][columnIndex] = info.value;
      });
    }

    // Add quiz responses as columns and values
    quizData.responses.forEach((response, index) => {
      const header = `${quizData.quiz_name}-${index + 1}`;
      const answerValue =
        response.userAnswers.length > 0
          ? response.userAnswers[0].answer_value
          : 999; // Default value 999 for missing answers

      const headerIndex = quizHeaders.indexOf(header);

      // Skip if header doesn't exist in quizHeaders
      if (headerIndex === -1) {
        console.warn(
          `Warning: Header "${header}" not found in quizHeaders. Skipping this response.`,
        );
        return; // Skip this response
      }

      const personalInfoArray = Array.from(personalInfoHeaders);
      const columnIndex = personalInfoArray.length + headerIndex + 3; // +3 for progress, dept and date

      userDateResponses[userDateKey][columnIndex] = answerValue;
    });
  });

  // Build column headers
  const headers = [
    "user_id",
    "dept",
    "date",
    ...Array.from(personalInfoHeaders),
    ...quizHeaders,
    ...Array.from(quizMap.keys()),
  ];

  // Build matrix with headers
  const matrix: (string | number)[][] = [headers];

  // Fill matrix with user response values
  Object.keys(userDateResponses).forEach((userDateKey) => {
    const row = userDateResponses[userDateKey];
    const completedRow = new Array(headers.length).fill("");
    row.forEach((value, index) => {
      completedRow[index] = value;
    });

    // Calculate sums for each quiz
    quizMap.forEach((numQuestions, quizName) => {
      let sum = 0;
      let all999 = true;
      for (let i = 1; i <= numQuestions; i++) {
        const columnIndex = headers.indexOf(`${quizName}-${i}`);
        const value = row[columnIndex] as number;
        if (value !== 999) {
          sum += value;
          all999 = false;
        }
      }
      const sumIndex = headers.indexOf(quizName);
      completedRow[sumIndex] = all999 ? 999 : sum;
    });

    matrix.push(completedRow);
  });

  return matrix;
}
