import React, { useMemo, useState, useEffect, useContext } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getConstructTranslated } from "@/fetch/admin/traslation";
import { LanguageContext } from "../language-provider";

// Props type
type AdminHeatMapProps = {
  data: CompanyScores[][];
};

export default function AdminHeatMap({ data }: AdminHeatMapProps) {
  const [activePeriod, setActivePeriod] = useState<string>("0");
  const [translatedConstructs, setTranslatedConstructs] = useState<
    Record<string, string>
  >({});
  const [invertedConstructs, setInvertedConstructs] = useState<
    Record<string, boolean>
  >({});

  const { translations } = useContext(LanguageContext);

  // Process data to calculate mean values per department and construct
  const processedData = useMemo(() => {
    return data.map((periodData) => {
      // Group by department
      const deptGroups: Record<string, CompanyScores[]> = {};
      periodData.forEach((item) => {
        if (!deptGroups[item.user_dept || "Unknown"]) {
          deptGroups[item.user_dept || "Unknown"] = [];
        }
        deptGroups[item.user_dept || "Unknown"].push(item);
      });

      // Calculate mean values for each construct per department
      const result: Record<string, Record<string, number>> = {};
      const constructs = new Set<string>();

      Object.entries(deptGroups).forEach(([dept, items]) => {
        result[dept] = {};

        // Collect all scores by construct
        const constructScores: Record<string, number[]> = {};

        items.forEach((item) => {
          item.scores.forEach((score) => {
            constructs.add(score.construct);
            if (!constructScores[score.construct]) {
              constructScores[score.construct] = [];
            }
            constructScores[score.construct].push(score.value);
          });
        });

        // Calculate means
        Object.entries(constructScores).forEach(([construct, values]) => {
          const mean =
            values.reduce((sum, val) => sum + val, 0) / values.length;
          result[dept][construct] = Math.round(mean);
        });
      });

      return {
        matrix: result,
        constructs: Array.from(constructs),
      };
    });
  }, [data]);

  // Fetch construct translations
  useEffect(() => {
    const fetchTranslations = async () => {
      if (!processedData || processedData.length === 0) return;

      try {
        // Get all unique constructs from all periods
        const allConstructs = Array.from(
          new Set(processedData.flatMap((periodData) => periodData.constructs)),
        );

        getConstructTranslated(allConstructs).then((res) => {
          if (!res) {
            throw new Error("Failed to fetch translations");
          }
          res.json().then((data) => {
            // Create a mapping of original construct to translated construct
            const translationMap: Record<string, string> = {};
            data.originalConstructs.forEach(
              (construct: string, index: number) => {
                translationMap[construct] =
                  data.translations[index] || construct;
              },
            );
            setTranslatedConstructs(translationMap);

            // Create a mapping of construct to inversion status
            const inversionMap: Record<string, boolean> = {};
            if (data.inversionData) {
              data.inversionData.forEach(
                (item: { name_id: string; inverted: boolean }) => {
                  inversionMap[item.name_id] = item.inverted;
                },
              );
            }
            setInvertedConstructs(inversionMap);
          });
        });
      } catch (error) {
        console.error("Error fetching translations:", error);
      }
    };

    fetchTranslations();
  }, [processedData]);

  // Generate color based on value (0-100) and inversion status
  const getColor = (value: number, construct: string) => {
    const isInverted = invertedConstructs[construct] || false;

    // Flip the color logic if the construct is inverted
    if (isInverted) {
      if (value > 66) return "bg-red-500 text-white";
      if (value > 33) return "bg-yellow-500 text-black";
      return "bg-green-500 text-white";
    } else {
      if (value < 33) return "bg-red-500 text-white";
      if (value < 66) return "bg-yellow-500 text-black";
      return "bg-green-500 text-white";
    }
  };

  if (!data || data.length !== 2 || !processedData) {
    return (
      <div className="text-base-content">No data available for heatmap</div>
    );
  }

  return (
    <div className="w-full">
      <Tabs defaultValue="0" onValueChange={setActivePeriod} className="w-full">
        <TabsList className="mx-auto mb-6 grid w-full max-w-md grid-cols-2">
          <TabsTrigger value="0">90 {translations.days}</TabsTrigger>
          <TabsTrigger value="1">30 {translations.days}</TabsTrigger>
        </TabsList>

        {processedData.map((periodData, periodIndex) => {
          const departments = Object.keys(periodData.matrix);
          const { constructs } = periodData;

          return (
            <TabsContent
              key={periodIndex}
              value={periodIndex.toString()}
              className="w-full"
            >
              <Card className="w-full">
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse">
                      <thead>
                        <tr>
                          <th className=" p-2 text-white"></th>
                          {constructs.map((construct) => (
                            <th key={construct} className=" p-2 text-white">
                              {translatedConstructs[construct] || construct}
                              {invertedConstructs[construct]}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {departments.map((dept) => (
                          <tr key={dept}>
                            <td className=" p-2 font-semibold">{dept}</td>
                            {constructs.map((construct) => {
                              const value = periodData.matrix[dept][construct];
                              const hasValue = value !== undefined;
                              return (
                                <td
                                  key={`${dept}-${construct}`}
                                  className={`border border-gray-300 p-2 text-center ${hasValue ? getColor(value, construct) : ""}`}
                                >
                                  {hasValue ? value : "N/A"}
                                </td>
                              );
                            })}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          );
        })}
      </Tabs>
    </div>
  );
}
