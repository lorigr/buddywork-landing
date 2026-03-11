"use client";

import { BarChart } from "./RechartsBarChart";

const processData = (
  labels: string[],
  dataset: number[],
  constructName: string,
) => {
  const data = labels.map((label, index) => {
    return {
      date: label,
      [constructName]: dataset[index].toFixed(0),
    };
  });
  return data;
};

export const UserBarChart = ({
  labels,
  dataset,
  constructName,
}: Readonly<{
  labels: string[];
  dataset: number[];
  constructName: string;
}>) => (
  <>
    {labels &&
      dataset &&
      constructName &&
      (console.log(processData(labels, dataset, constructName)),
      (
        <BarChart
          className="motion-preset-focus h-80 px-0 motion-duration-700 lg:h-96"
          data={processData(labels, dataset, constructName)}
          index="date"
          categories={[constructName]}
          colors={["primary"]}
          valueFormatter={(number: number) =>
            `${Intl.NumberFormat("us").format(number).toString()}%`
          }
          onValueChange={(v) => console.log(v)}
          showLegend={false}
          showYAxis={true}
          yAxisWidth={43}
          maxValue={100}
          allowDecimals={false}
        />
      ))}
  </>
);
