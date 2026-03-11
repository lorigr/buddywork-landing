"use client";

import React, { useContext, useEffect, useState } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";
import { LanguageContext } from "../language-provider";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
);

export default function CostructHistogram({
  data,
  colors,
  data_range,
  construct,
}: Readonly<{
  data: CompanyScores[][] | undefined;
  colors: string[];
  data_range: DataRange[];
  construct: string;
}>) {
  const { translations } = useContext(LanguageContext);
  const [chartData, setChartData] = useState<any>(null);

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "top" as const,
        labels: {
          color: "white",
        },
      },
      tooltip: {
        callbacks: {
          label: function (context: any) {
            return `${translations.frequency} ${context.raw}`;
          },
        },
      },
    },
    font: {
      size: 25,
      family: "Satoshi",
      color: "#fff",
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          color: "#fff",
        },
        grid: {
          display: true,
          color: "rgba(255, 255, 255, 0.2)",
        },
        title: {
          display: true,
          text: (translations as any).frequency || "Frequency",
          color: "white",
        },
      },
      x: {
        grid: {
          display: true,
          color: "rgba(255, 255, 255, 0.2)",
        },
        ticks: {
          color: "#fff",
        },
        title: {
          display: true,
          text: "Range",
          color: "white",
        },
      },
    },
    updateMode: "active",
    redraw: true,
  };

  useEffect(() => {
    if (!data || !data_range || !construct) return;

    // Extract values for the specified construct from both periods
    const extractValuesForConstruct = (
      periodData: CompanyScores[] | undefined,
    ) => {
      if (!periodData) return [];

      return periodData.flatMap((entry) => {
        const constructScore = entry.scores.find(
          (score) => score.construct === construct,
        );
        return constructScore ? [constructScore.value] : [];
      });
    };

    const firstPeriodValues = extractValuesForConstruct(data[0]);
    const secondPeriodValues = data[1]
      ? extractValuesForConstruct(data[1])
      : [];

    // Create bins of 2 values (0-1, 2-3, 4-5, etc.)
    const bins = Array.from({ length: 50 }, (_, i) => `${i * 2}-${i * 2 + 1}`);

    // Count values in each bin
    const countInBins = (values: number[]) => {
      const counts = Array(50).fill(0);
      values.forEach((value) => {
        const binIndex = Math.floor(value / 2);
        if (binIndex >= 0 && binIndex < 50) {
          counts[binIndex]++;
        }
      });
      return counts;
    };

    const firstPeriodCounts = countInBins(firstPeriodValues);
    const secondPeriodCounts = countInBins(secondPeriodValues);

    // Format dates for labels
    const formatDate = (dateInput: string | Date) => {
      return typeof dateInput === "string"
        ? new Date(dateInput).toLocaleDateString()
        : dateInput.toLocaleDateString();
    };

    const firstPeriodLabel = data_range[0]
      ? `${formatDate(data_range[0].start)} - ${formatDate(data_range[0].end)}`
      : (translations as any).first_period || "First Period";

    const secondPeriodLabel = data_range[1]
      ? `${formatDate(data_range[1].start)} - ${formatDate(data_range[1].end)}`
      : (translations as any).second_period || "Second Period";

    // Create chart data
    const newChartData = {
      labels: bins,
      datasets: [
        {
          label: firstPeriodLabel,
          data: firstPeriodCounts,
          backgroundColor: colors[0],
          borderColor: colors[0],
          borderWidth: 1,
        },
      ],
    };

    // Add second period if available
    if (secondPeriodValues.length > 0) {
      newChartData.datasets.push({
        label: secondPeriodLabel,
        data: secondPeriodCounts,
        backgroundColor: colors[1],
        borderColor: colors[1],
        borderWidth: 1,
      });
    }

    setChartData(newChartData);
  }, [data, data_range, construct, colors, translations]);

  return (
    <div className="w-full">
      {chartData ? (
        <>
          <div className="mx-auto hidden w-full justify-center px-1 py-4 md:flex lg:flex">
            <Bar
              options={options}
              data={chartData}
              updateMode="resize"
              height={150}
            />
          </div>
          <div className="mx-auto flex w-full justify-center px-1 py-4 md:hidden lg:hidden">
            <Bar
              options={options}
              data={chartData}
              updateMode="resize"
              height={300}
            />
          </div>
        </>
      ) : (
        <div className="flex h-40 w-full items-center justify-center">
          <p className="text-base-content">
            {translations.loading || "Loading chart data..."}
          </p>
        </div>
      )}
    </div>
  );
}
