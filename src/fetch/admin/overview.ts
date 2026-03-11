import useSWR from "swr";
import fetcher from "@/utils/fetch";

export function GetAggregateData(
  time: GraphDate[],
  company_id: string | undefined,
) {
  let url = "/api/admin/getConstructs";
  const params = { time, company_id };

  const { data, error, isLoading } = useSWR([url, params], ([url, params]) =>
    fetcher(url, params),
  );

  if (error) {
    console.error("Problemi", error);
  }

  return data;
}

export function GetClusterDBByConstruct(
  time: GraphDate[],
  construct?: string,
  company_id?: string,
) {
  let url = "/api/admin/getConstructs";
  const params = { time, construct, company_id };

  const { data, error, isLoading } = useSWR([url, params], ([url, params]) =>
    fetcher(url, params),
  );

  if (error) {
    console.error("Problemi", error);
  }

  return data;
}

export function selectConstructData(
  dbResults: CompanyScores[][],
  construct: string,
) {
  const filteredResults = dbResults.map((companyScores) =>
    companyScores.filter((quiz) =>
      quiz.scores.some((score) => score.construct === construct),
    ),
  );

  // Filtra gli array scores all'interno dei quiz per includere solo i punteggi con il costrutto desiderato
  filteredResults.forEach((companyScores) => {
    companyScores.forEach((quiz) => {
      quiz.scores = quiz.scores.filter(
        (score) => score.construct === construct,
      );
    });
  });

  return filteredResults;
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
  return { constructs: flattenedLabels, values: flattenedValues };
}

export function aggregateDateValues(
  companyScores: CompanyScores[],
): aggregateDate[] {
  // Helper function to format the date to a string
  const formatDate = (date: Date): string => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  // Using a map to accumulate the sums and counts for averages
  const aggregateMap = new Map<string, { sum: number; count: number }>();

  // Iterate through companyScores
  companyScores.forEach((cs) => {
    // Ensure quiz_date is a Date object
    const quizDate = new Date(cs.quiz_date);
    const dateStr = formatDate(quizDate);
    const dept = cs.user_dept || "unknown";

    cs.scores.forEach((score) => {
      const key = `${dateStr}|${dept}|${score.construct}`;
      if (!aggregateMap.has(key)) {
        aggregateMap.set(key, { sum: 0, count: 0 });
      }
      const entry = aggregateMap.get(key)!;
      entry.sum += score.value;
      entry.count += 1;
    });
  });

  // Convert the aggregate map to the desired output format
  const result: aggregateDate[] = [];
  aggregateMap.forEach((value, key) => {
    const [date, department, construct] = key.split("|");
    result.push({
      date,
      department,
      construct,
      value: value.sum / value.count,
    });
  });
  return result;
}
