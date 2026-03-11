"use client";
import React, { useContext } from "react";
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

export const options = {
  indexAxis: "y" as const,
  elements: {
    bar: {
      borderWidth: 2,
    },
  },
  responsive: true,
  plugins: {
    legend: {
      position: "right" as const,
      labels: {
        color: "white", // Imposta tutte le label della legenda a bianco
      },
    },
  },
  font: {
    size: 25,
    family: "Satoshi",
  },
  scales: {
    y: {
      min: 0,
      max: 100,
      ticks: {
        color: "#fff",
      },
      grid: {
        display: true,
        color: "rgba(255, 255, 255, 0.2)",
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
    },
  },
};
export default function AdminGlobalChart({
  constructs,
  colors,
}: {
  constructs: GeneralConstructs[];
  colors: string[];
}) {
  const { translations } = useContext(LanguageContext);
  let lbls = constructs.map((c) => c.constructLablesTranslated)[0];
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

  return (
    <div className="w-full">
      <Bar options={options} data={data} updateMode="resize" />
    </div>
  );
}
