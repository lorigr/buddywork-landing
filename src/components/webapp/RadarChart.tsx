"use client";
import React, { useContext, useEffect, useState } from "react";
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
import { FetchUserHistoricData } from "@/fetch/userFetch";
import { SWRConfig } from "swr";
import { LanguageContext } from "../language-provider";
import InteractiveCompleteSection from "./InteractiveCompleteSection";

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
  font: {
    size: 25,
  },
  scales: {
    r: {
      min: 0,
      max: 100,
      ticks: {
        display: false,
        color: "#000",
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
      },
    },
  },
  plugins: {
    legend: {
      display: false,
    },
  },
};

export default function RadarChart({ lang }: { lang: string }) {
  const { translations } = useContext(LanguageContext);
  const { historicData, isLoading, isError } = FetchUserHistoricData();
  const [labels, setLabels] = useState<string[]>([]);
  const [dataset, setDataset] = useState<number[]>([]);

  useEffect(() => {
    console.log("historicData", historicData);
    if (!historicData || historicData.length === 0) {
      return;
    }
    let constructs_db_names = historicData.map(
      (d: { construct_title: any }) => d.construct_title,
    );
    console.log("constructs_db_names", constructs_db_names);
    setLabels(constructs_db_names);
    setDataset(historicData.map((d: { value: any }) => d.value));
  }, [isLoading]);

  const croppedLabels = labels.map((label) => {
    if (label.length > 10) {
      return label.substring(0, 12);
    } else {
      return label.padEnd(10, " ");
    }
  });

  const data = {
    labels: croppedLabels,
    datasets: [
      {
        label: translations.level,
        data: dataset,
        borderColor: "rgb(58, 190, 133)",
        backgroundColor: "rgba(58, 190, 133, 0.5)",
      },
    ],
  };
  return (
    <SWRConfig
      value={{
        refreshInterval: 600000,
      }}
    >
      {isLoading && (
        <div className="mt-10 flex h-full w-full justify-center">
          <span className="loading loading-ball loading-lg text-primary"></span>
        </div>
      )}
      {!isLoading && (
        <>
          {!historicData ||
            (historicData.length === 0 && (
              <InteractiveCompleteSection
                title={translations.no_data_show}
                subtitle={`${translations.start_by_compiling}`}
                image_path={"/various/quiz.svg"}
                button_text={translations.start_now.toUpperCase()}
                button_link={"/client"}
              />
            ))}
          {historicData && historicData.length > 0 && (
            <div className="px-2">
              <Radar data={data} options={opt} />
            </div>
          )}
        </>
      )}
    </SWRConfig>
  );
}
