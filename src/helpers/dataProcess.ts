export function constructAverage(data: UserConstructDatas[]): {
  value: number;
  construct: string;
  timestamp: string;
  construct_title: string;
}[] {
  const constructMap: { [key: string]: { sum: number; count: number } } = {};

  data.forEach((item) => {
    if (!constructMap[item.construct]) {
      constructMap[item.construct] = { sum: item.value, count: 1 };
    } else {
      constructMap[item.construct].sum += item.value;
      constructMap[item.construct].count++;
    }
  });

  const averages: {
    value: number;
    construct: string;
    timestamp: string;
    construct_title: string;
  }[] = [];

  for (const construct in constructMap) {
    if (constructMap.hasOwnProperty(construct)) {
      const averageValue =
        constructMap[construct].sum / constructMap[construct].count;
      const timestamp = new Date().toLocaleString();
      const construct_title = data.find(
        (item) => item.construct === construct,
      )?.construct_title;
      averages.push({
        value: averageValue,
        construct,
        timestamp,
        construct_title: construct_title || construct,
      });
    }
  }

  return averages;
}
interface ConstructData {
  construct: string;
  value: number;
}
export function globalConstructAverages(data: ConstructData[][]) {
  const averages: {
    construct: string;
    value: number;
    translated_construct?: string;
    inverted?: boolean;
  }[][] = [];

  data.forEach((constructGroup) => {
    const constructAverages: {
      construct: string;
      value: number;
      inverted?: boolean;
    }[] = [];
    const constructMap: { [key: string]: { sum: number; count: number } } = {};
    constructGroup.forEach((item) => {
      if (!constructMap[item.construct]) {
        constructMap[item.construct] = { sum: item.value, count: 1 };
      } else {
        constructMap[item.construct].sum += item.value;
        constructMap[item.construct].count++;
      }
    });
    for (const construct in constructMap) {
      if (constructMap.hasOwnProperty(construct)) {
        const averageValue =
          constructMap[construct].sum / constructMap[construct].count;
        constructAverages.push({ construct, value: averageValue });
      }
    }
    averages.push(constructAverages);
  });
  return averages;
}

export interface QuizData {
  user_dept: string;
  scores: { construct: string; value: number }[];
}

export async function clusterAggregate(
  data: QuizData[],
): Promise<ClusterData[]> {
  const constructTotals: { [key: string]: { [key: string]: number[] } } = {};

  // Aggregating scores for each construct and department
  data.forEach((entry) => {
    const user_dept = entry.user_dept;
    entry.scores.forEach((score) => {
      const construct = score.construct;
      const value = score.value;
      if (!constructTotals[construct]) {
        constructTotals[construct] = {};
      }
      if (!constructTotals[construct][user_dept]) {
        constructTotals[construct][user_dept] = [];
      }
      constructTotals[construct][user_dept].push(value);
    });
  });

  // Calculating cluster labels and values
  const clusterData: ClusterData[] = [];
  Object.keys(constructTotals).forEach((construct) => {
    const clusterLabels: string[] = [];
    const clusterValues: number[] = [];

    Object.keys(constructTotals[construct]).forEach((dept) => {
      const scores = constructTotals[construct][dept];
      const average =
        scores.reduce((acc, curr) => acc + curr, 0) / scores.length;
      clusterLabels.push(dept);
      clusterValues.push(average);
    });

    clusterData.push({
      construct,
      clusterLabels,
      clusterValues,
    });
  });

  return clusterData;
}

export function processToCSV(d: UserQuiz[]) {
  d.forEach((item: any) => {
    delete item._id;
    delete item.__v;
    if (item.scores) {
      item.scores.forEach((score: any) => {
        delete score._id;
      });
    }
    if (item.responses) {
      item.responses.forEach((response: any) => {
        delete response._id;
        if (response.userAnswers) {
          response.userAnswers.forEach((answer: any) => {
            delete answer._id;
          });
        }
      });
    }
  });
  return d;
}

export function PearsonMatrix(data: ClusterData[]) {
  // Extract constructs with their translated names and values
  const constructs = data.map((item) => ({
    name: item.translated_construct || item.construct,
    values: item.clusterValues,
    meanValue:
      item.clusterValues.reduce((a, b) => a + b, 0) / item.clusterValues.length,
  }));

  // Sort constructs by mean value
  constructs.sort((a, b) => b.meanValue - a.meanValue);

  // Get list of construct names (for matrix labels)
  const labels = constructs.map((c) => c.name);

  // Calculate Pearson correlation matrix
  const matrix: (number | "N/A")[][] = [];

  for (let i = 0; i < constructs.length; i++) {
    const row: (number | "N/A")[] = [];
    for (let j = 0; j < constructs.length; j++) {
      const correlation = pearsonCorrelation(
        constructs[i].values,
        constructs[j].values,
      );
      row.push(correlation);
    }
    matrix.push(row);
  }

  return { labels, matrix };
}

// Calculate Pearson correlation coefficient between two arrays
function pearsonCorrelation(x: number[], y: number[]): number | "N/A" {
  const n = x.length;
  if (n < 2 || n !== y.length) {
    return "N/A";
  }

  // Calculate means
  const xMean = x.reduce((a, b) => a + b, 0) / n;
  const yMean = y.reduce((a, b) => a + b, 0) / n;

  // Calculate numerator and denominators
  let numerator = 0;
  let xDenom = 0;
  let yDenom = 0;

  for (let i = 0; i < n; i++) {
    const xDiff = x[i] - xMean;
    const yDiff = y[i] - yMean;
    numerator += xDiff * yDiff;
    xDenom += xDiff * xDiff;
    yDenom += yDiff * yDiff;
  }

  if (xDenom === 0 || yDenom === 0) {
    return "N/A";
  }
  return numerator / Math.sqrt(xDenom * yDenom);
}

// Get all unique construct labels from the clustersData
export function getConstructLabels(
  clustersData: { construct: string; value: number }[][],
): string[] {
  const labelsSet = new Set<string>();
  clustersData.forEach((cluster) => {
    cluster.forEach((item) => {
      labelsSet.add(item.construct);
    });
  });
  return Array.from(labelsSet);
}

export function getConstructTranslation(
  cluster: any,
  defaultConstructLabels: string[],
): string[] {
  const translation: string[] = [];
  for (const clus of cluster) {
    for (const datas of clus) {
      if (defaultConstructLabels.includes(datas.construct)) {
        const translated = datas.translated_construct || datas.construct;
        if (!translation.includes(translated)) {
          translation.push(translated);
        }
      }
    }
  }
  return translation;
}

// Map the clustersData to the GeneralConstructs type
export function mapData(
  clustersData: any,
  constructLabels: string[],
): GeneralConstructs[] {
  // Ensure we have data to work with
  if (!clustersData || !Array.isArray(clustersData)) {
    return [];
  }

  // Create a map to ensure all clusters have all construct labels
  const mappedData: GeneralConstructs[] = clustersData.map((cluster: any) => {
    if (!cluster || cluster.length === 0) {
      // Handle empty clusters
      return {
        constructLabels: constructLabels,
        constructValues: constructLabels.map(() => 0),
        constructLablesTranslated: constructLabels,
        constructInverted: constructLabels.map(() => false),
      };
    } else {
      // Create a lookup map for quick access to values
      const constructMap: Record<
        string,
        {
          value: number;
          translated_construct?: string;
          inverted: boolean;
        }
      > = {};

      // Fill the map with available values
      cluster.forEach((item: any) => {
        constructMap[item.construct] = {
          value: item.value,
          translated_construct: item.translated_construct || item.construct,
          inverted: item.inverted || false,
        };
      });

      // Ensure all required labels are present
      return {
        constructLabels: constructLabels,
        constructValues: constructLabels.map((label) =>
          constructMap[label] ? constructMap[label].value : null,
        ),
        constructLablesTranslated: constructLabels.map((label) =>
          constructMap[label]
            ? constructMap[label].translated_construct
            : label,
        ),
        constructInverted: constructLabels.map((label) =>
          constructMap[label] ? constructMap[label].inverted : false,
        ),
      };
    }
  });

  return mappedData;
}

export function getClusterByConstruct(
  construct: string,
  index: number,
  clusters: ClusterData[][],
) {
  const cluster = clusters?.[index];
  if (!cluster) return;
  const rightCluster = cluster.filter((c) => c.construct === construct);
  const label = rightCluster.map((c) => c.clusterLabels);
  const value = rightCluster.map((c) => c.clusterValues);
  const flattenedLabels = label.flat();
  const flattenedValues = value.flat();
  return {
    constructs: flattenedLabels,
    values: flattenedValues,
  } as globalConstructAverages;
}

/**
 * Normalizes quiz results by user so each user has equal weight in the final results
 * regardless of how many responses they've submitted in the time period
 *
 * @param periodResults - Array of quiz results for a specific time period
 * @returns Array of normalized quiz results
 */
export function normalizeResultsByUser(periodResults: any[]): any[] {
  // Group results by user AND department
  const userDeptMap: { [userIdAndDept: string]: any[] } = {};

  periodResults.forEach((quiz) => {
    const userId = quiz.user_id?.toString() || "unknown";
    const userDept = quiz.user_dept || "unknown";
    const key = `${userId}_${userDept}`;

    if (!userDeptMap[key]) {
      userDeptMap[key] = [];
    }
    userDeptMap[key].push(quiz);
  });

  // Calculate average scores per construct for each user-department combination
  const normalizedResults: any[] = [];

  Object.values(userDeptMap).forEach((userQuizzes) => {
    if (userQuizzes.length === 0) return;

    // Sort user quizzes by quiz_date
    userQuizzes.sort((a, b) => {
      const dateA =
        a.quiz_date instanceof Date ? a.quiz_date : new Date(a.quiz_date);
      const dateB =
        b.quiz_date instanceof Date ? b.quiz_date : new Date(b.quiz_date);
      return dateA.getTime() - dateB.getTime();
    });

    // Use the latest quiz as reference for metadata
    const latestQuiz = userQuizzes[userQuizzes.length - 1];

    // Calculate average score per construct for this user-department combination
    const constructMap: {
      [construct: string]: { sum: number; count: number };
    } = {};

    userQuizzes.forEach((quiz) => {
      quiz.scores.forEach((score: { construct: string; value: number }) => {
        if (!constructMap[score.construct]) {
          constructMap[score.construct] = { sum: 0, count: 0 };
        }
        constructMap[score.construct].sum += score.value;
        constructMap[score.construct].count += 1;
      });
    });

    // Create a normalized quiz entry for this user-department combination
    const normalizedScores = Object.entries(constructMap).map(
      ([construct, { sum, count }]) => ({
        construct,
        value: sum / count,
      }),
    );

    // Create a result that matches the CompanyScores schema
    normalizedResults.push({
      _id: latestQuiz._id,
      company_id: latestQuiz.company_id,
      user_id: latestQuiz.user_id,
      user_dept: latestQuiz.user_dept,
      quiz_date: latestQuiz.quiz_date,
      scores: normalizedScores,
      unscaled_scores: latestQuiz.unscaled_scores,
    });
  });

  // Sort final results by quiz_date
  normalizedResults.sort((a, b) => {
    const dateA =
      a.quiz_date instanceof Date ? a.quiz_date : new Date(a.quiz_date);
    const dateB =
      b.quiz_date instanceof Date ? b.quiz_date : new Date(b.quiz_date);
    return dateA.getTime() - dateB.getTime();
  });

  return normalizedResults;
}
