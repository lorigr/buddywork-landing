"use client";
// https://react-chartjs-2.js.org/examples/line-chart
import React, { useContext } from "react";
import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
} from "chart.js";
import { Radar } from "react-chartjs-2";
import { LanguageContext } from "../language-provider";

ChartJS.register(
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
);

export const opt = {
  indexAxis: "y" as const,
  elements: {
    bar: {
      borderWidth: 2,
    },
  },
  responsive: true,
  plugins: {
    legend: {
      position: "top" as const,
      labels: {
        color: "white",
        font: {
          size: 14, // Larger legend font size
        },
      },
    },
  },
  scales: {
    r: {
      min: 0,
      max: 100,
      ticks: {
        color: "#000",
        display: false,
      },
      grid: {
        display: true,
        color: "rgba(255, 255, 255, 0.2)",
      },
      angleLines: {
        color: "rgba(255, 255, 255, 0.2)",
      },
      pointLabels: {
        color: "#3abe85",
        font: {
          size: 12,
        },
        callback: (value: string) => {
          // Split long labels into multiple lines
          if (value.length > 15) {
            const words = value.split(" ");
            let lines = [];
            let currentLine = "";

            words.forEach((word) => {
              if (
                (currentLine + " " + word).length <= 15 ||
                currentLine === ""
              ) {
                currentLine =
                  currentLine === "" ? word : currentLine + " " + word;
              } else {
                lines.push(currentLine);
                currentLine = word;
              }
            });

            if (currentLine) {
              lines.push(currentLine);
            }

            return lines;
          }
          return value;
        },
      },
    },
  },
};

export default function InfoChart({
  constructs,
  colors,
}: Readonly<{
  constructs: GeneralConstructs[];
  colors: string[];
}>) {
  const { translations } = useContext(LanguageContext);
  // Remove redundant assignment and fix typo in property name
  const lbls = constructs[0]?.constructLablesTranslated || [];
  const data_set = constructs.map((c) => c.constructValues);
  const data = {
    labels: lbls,
    datasets: [
      {
        label: 90 + " " + translations.days,
        data: data_set[0],
        borderColor: colors[0],
        backgroundColor: colors[0],
      },
      {
        label: 30 + " " + translations.days,
        data: data_set[1],
        borderColor: colors[1],
        backgroundColor: colors[1],
      },
    ],
  };

  if (constructs.length === 1) {
    data.datasets.pop();
  }

  return <Radar data={data} options={opt} />;
}
