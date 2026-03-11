"use client";
// https://react-chartjs-2.js.org/examples/line-chart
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
import { Line } from "react-chartjs-2";
import { formatDate } from "@/utils/time_calc_utils";
import { LanguageContext } from "../language-provider";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
);

export default function ConstructLineChart({
  firstPeriod,
  secondPeriod,
  colors,
}: {
  firstPeriod: aggregateDate[] | undefined;
  secondPeriod: aggregateDate[] | undefined;
  colors: string[];
}) {
  const { translations } = useContext(LanguageContext);
  //console.log("firstPeriod", firstPeriod);
  const formatData = (period: aggregateDate[] | undefined) => {
    if (!period) return { labels: [], datasets: [] };

    const departmentDataMap = new Map<
      string,
      { labels: string[]; data: (number | null)[] }
    >();

    // Costruzione del dataset per ciascun dipartimento
    period.forEach(({ date, department, value }) => {
      if (!departmentDataMap.has(department)) {
        departmentDataMap.set(department, { labels: [], data: [] });
      }

      const departmentData = departmentDataMap.get(department)!;
      departmentData.labels.push(date);
      departmentData.data.push(value);
    });

    // Ordinamento delle date per ogni dipartimento e rimozione delle date duplicate
    departmentDataMap.forEach((departmentData) => {
      departmentData.labels = Array.from(new Set(departmentData.labels)).sort(
        (a, b) => {
          return new Date(a).getTime() - new Date(b).getTime();
        },
      );
    });

    // Estrazione delle date ordinate
    const sortedDates = Array.from(
      new Set(period.map(({ date }) => date)),
    ).sort((a, b) => {
      return new Date(a).getTime() - new Date(b).getTime();
    });

    const formattedSortedDates = sortedDates.map((date) => formatDate(date));

    // Costruzione del dataset finale, con inserimento di valori mancanti
    const datasets = Array.from(departmentDataMap.entries()).map(
      ([department, { labels, data }], index) => {
        const filledData: (number | null)[] = [];

        sortedDates.forEach((date) => {
          const dataIndex = labels.indexOf(date);
          if (dataIndex !== -1) {
            filledData.push(data[dataIndex]);
          } else {
            filledData.push(null);
          }
        });

        return {
          label: department,
          data: filledData,
          backgroundColor: colors[index % colors.length],
          borderColor: colors[index % colors.length],
          fill: false,
          spanGaps: true,
          lineTension: 0.25,
        };
      },
    );
    return { labels: formattedSortedDates, datasets };
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "top" as const,
      },
      labelStyle: {
        fill: "#fff",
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
    updateMode: "active",
    redraw: true,
  };

  return (
    <>
      {/* Grafico per il primo periodo */}
      <div className="chart mt-10">
        <h2 className="text-2xl text-primary lg:text-4xl">
          {translations.first_period}
        </h2>
        <Line data={formatData(firstPeriod)} options={options} height={200} />
      </div>

      {/* Grafico per il secondo periodo solo se i dati sono disponibili */}
      {secondPeriod && secondPeriod?.length > 0 && (
        <div className="chart mt-10">
          <h2 className="mary text-2xl text-primary lg:text-4xl">
            {translations.second_period}
          </h2>
          <Line
            data={formatData(secondPeriod)}
            options={options}
            height={200}
          />
        </div>
      )}
    </>
  );
}
