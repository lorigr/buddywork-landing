/**
 * Processes diary entries and formats them by date
 * @param diaryEntries Array of diary entries from the database
 * @returns Object with dates as keys and entry details as values
 */
export const processDiaryEntries = (diaryEntries: any[]) => {
  const formattedEntries: Record<string, Record<string, string>> = {};

  diaryEntries.forEach((entry) => {
    // Format the date as YYYY-MM-DD
    const date = new Date(entry.date).toISOString().split("T")[0];

    // Create the entry content combining title and description
    const eventContent =
      entry.title + (entry.description ? `: ${entry.description}` : "");

    // Initialize the date entry if it doesn't exist
    if (!formattedEntries[date]) {
      formattedEntries[date] = {};
    }

    // Add the entry under the appropriate category
    const categoryKey = entry.category;
    formattedEntries[date][categoryKey] = eventContent;
  });

  return formattedEntries;
};

/**
 * Processes company scores and formats them by date and department
 * @param companyScores Array of company score entries from the database
 * @returns Object with dates as keys, departments as subkeys, and constructs with values
 */
export const processCompanyScores = (companyScores: any[]) => {
  const formattedScores: Record<
    string,
    Record<string, Record<string, number>>
  > = {};

  companyScores.forEach((score) => {
    // Format the date as YYYY-MM-DD
    const date = new Date(score.quiz_date).toISOString().split("T")[0];
    const department = score.user_dept;

    // Initialize the date entry if it doesn't exist
    if (!formattedScores[date]) {
      formattedScores[date] = {};
    }

    // Initialize the department entry if it doesn't exist
    if (!formattedScores[date][department]) {
      formattedScores[date][department] = {};
    }

    // Add each construct score to the department
    score.scores.forEach(
      (constructScore: { construct: string; value: number }) => {
        formattedScores[date][department][constructScore.construct] =
          constructScore.value;
      },
    );
  });

  return formattedScores;
};
