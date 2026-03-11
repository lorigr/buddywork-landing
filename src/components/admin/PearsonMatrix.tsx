"use client";

import { GetAggregateData } from "@/fetch/admin/overview";
import React, { useContext, useEffect, useState } from "react";
import { PearsonMatrix as calculatePearsonMatrix } from "@/helpers/dataProcess";
import { LanguageContext } from "../language-provider";
import { Loader2 } from "lucide-react";

export default function PearsonMatrix({ company }: { company: string }) {
  const { translations } = useContext(LanguageContext);
  const [selectedRange, setSelectedRange] = useState<GraphDate>({
    start: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
    end: new Date(),
  });
  const [correlationMatrix, setCorrelationMatrix] = useState<{
    labels: string[];
    matrix: (number | "N/A")[][];
  } | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const aggregate = GetAggregateData([selectedRange, selectedRange], company);

  useEffect(() => {
    setIsLoading(true);

    if (aggregate?.processedResults?.[0]) {
      // Calculate the correlation matrix using the imported function
      const result = calculatePearsonMatrix(aggregate.processedResults[0]);
      console.log(result);
      setCorrelationMatrix(result);
      setIsLoading(false);
    }
  }, [aggregate]);

  const handleRangeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const days = parseInt(e.target.value);
    setIsLoading(true);
    setSelectedRange({
      start: new Date(Date.now() - days * 24 * 60 * 60 * 1000),
      end: new Date(),
    });
  };

  // Helper function to get color based on correlation value
  const getCorrelationColor = (value: number | "N/A"): string => {
    if (value === "N/A") return "bg-gray-200 text-gray-600";
    if (value >= 0.7) return "bg-green-600 text-white";
    if (value >= 0.4) return "bg-green-400 text-black";
    if (value >= 0.2) return "bg-green-200 text-black";
    if (value > -0.2) return "bg-gray-100 text-black";
    if (value > -0.4) return "bg-red-200 text-black";
    if (value > -0.7) return "bg-red-400 text-black";
    return "bg-red-600 text-white";
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-end">
        <select
          onChange={handleRangeChange}
          className="w-[180px] rounded-md border border-base-content/20 bg-base-100 px-3 py-2 text-base-content focus:border-primary focus:outline-none"
          defaultValue="30"
          disabled={isLoading}
        >
          <option value="" disabled>
            {translations.select_interval}
          </option>
          <option value="14">{translations["14_days"]}</option>
          <option value="30">{translations["30_days"]}</option>
          <option value="90">{translations["90_days"]}</option>
        </select>
      </div>

      <div className="mt-4 overflow-x-auto">
        {isLoading ? (
          <div className="flex h-64 w-full flex-col items-center justify-center gap-3 rounded-md border border-dashed border-base-content/20 text-base-content/70">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <p>{translations.pearson_loading}</p>
          </div>
        ) : correlationMatrix ? (
          correlationMatrix.labels.length === 0 ? (
            <div className="flex h-32 w-full items-center justify-center rounded-md border border-dashed border-base-content/20 text-base-content/70">
              {translations.no_data_show}
            </div>
          ) : (
            <div className="overflow-hidden rounded-md border border-base-content/20">
              <div className="w-full overflow-auto">
                <table className="w-full divide-y divide-base-content/10">
                  <thead>
                    <tr>
                      <th className="left-0 z-50 bg-base-100 px-4 py-3 text-left font-medium text-base-content/70">
                        {translations.construct}
                      </th>
                      {correlationMatrix.labels.map((label, i) => (
                        <th
                          key={i}
                          className="px-4 py-3 text-left font-medium text-base-content/70"
                        >
                          {label}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-base-content/10">
                    {correlationMatrix.labels.map((rowLabel, i) => (
                      <tr key={i}>
                        <td className="left-0 z-50 whitespace-nowrap bg-base-100 px-4 py-3 font-medium text-base-content">
                          {rowLabel}
                        </td>
                        {correlationMatrix.matrix[i].map((value, j) => (
                          <td
                            key={j}
                            className={`whitespace-nowrap px-4 py-3 text-center ${getCorrelationColor(value)}`}
                          >
                            {value === "N/A" ? "N/A" : value.toFixed(2)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )
        ) : (
          <div className="flex h-64 w-full items-center justify-center rounded-md border border-dashed border-base-content/20 text-base-content/50">
            {translations.pearson_loading}
          </div>
        )}
      </div>
    </div>
  );
}
