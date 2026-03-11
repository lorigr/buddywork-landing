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
  responsive: true,
  plugins: {
    legend: {
      position: "top" as const,
      labels: {
        color: "white", // Imposta tutte le label della legenda a bianco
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
  updateMode: "active",
  redraw: true,
};

export default function AdminBarChart({
  constructs,
  oldConstructs,
  colors,
  detail,
}: Readonly<{
  constructs: undefined | globalConstructAverages;
  oldConstructs: undefined | globalConstructAverages;
  colors: string[];
  detail?: boolean;
}>) {
  const { translations } = useContext(LanguageContext);
  const lbls = constructs?.constructs;
  const data_set = constructs?.values;
  const data_set_old = oldConstructs?.values;

  // Creare un set di dati vuoto per le etichette mancanti
  const allLabels = [
    ...new Set([...(lbls || []), ...(oldConstructs?.constructs || [])]),
  ];
  const allData = allLabels.map((label) => {
    const index = lbls?.indexOf(label);
    return index !== undefined && index !== -1 ? data_set?.[index] : null;
  });
  const allOldData = allLabels.map((label) => {
    const index = oldConstructs?.constructs?.indexOf(label);
    return index !== undefined && index !== -1 ? data_set_old?.[index] : null;
  });

  let data = undefined;

  if (detail) {
    data = {
      labels: allLabels,
      datasets: [
        {
          label: "",
          data: allData,
          borderColor: colors[0],
          backgroundColor: colors[0],
        },
        {
          label: "",
          data: allOldData,
          borderColor: colors[1],
          backgroundColor: colors[1],
        },
      ],
    };
  } else {
    data = {
      labels: allLabels,
      datasets: [
        {
          label: 90 + " " + translations.days,
          data: allData,
          borderColor: colors[0],
          backgroundColor: colors[0],
        },
        {
          label: 30 + " " + translations.days,
          data: allOldData,
          borderColor: colors[1],
          backgroundColor: colors[1],
        },
      ],
    };
  }

  if (!data_set_old) {
    // remove the last element of datasets
    data.datasets.pop();
  }

  return (
    <>
      {" "}
      <div className="mx-auto hidden w-full justify-center px-1 py-4 md:flex lg:flex">
        <Bar options={options} data={data} updateMode="resize" height={150} />
      </div>
      <div className="mx-auto flex w-full justify-center px-1 py-4 md:hidden lg:hidden">
        <Bar options={options} data={data} updateMode="resize" height={300} />
      </div>
    </>
  );
}
