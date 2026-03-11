import { getPercentageColorClass } from "@/utils/color_mapping";
import BarChart from "../animata/graphs/bar-chart";
import { FaGripLines } from "react-icons/fa";
import React from "react";
import TrendView from "./TrendView";

export default function ScoreBoard({
  items,
  inverted,
}: {
  items: {
    progress: number;
    label: string;
    className?: string;
    containerClassName?: string;
  }[];
  inverted?: boolean;
}) {
  return (
    <>
      {items.length > 0 && (
        <div className="group flex w-full flex-col rounded-3xl p-0 transition-all duration-700 lg:p-4">
          {/* <h4
            className={`text-md -mt-5 w-full pb-2 text-center text-5xl font-bold first-letter:uppercase md:text-7xl lg:-mt-20 lg:text-8xl ${getPercentageColorClass(
              {
                percentage: items[items.length - 1].progress,
                inverted: inverted ?? false,
              },
            )}`}
          >
            {items[items.length - 1].progress}
            <span className="text-xs lg:text-sm">%</span>
          </h4> */}

          <div className="w-full flex-1">
            <BarChart
              height={window.innerWidth >= 768 ? 200 : 70}
              items={items}
            />
          </div>
          <div className="flex justify-between pt-3">
            <TrendView items={items} inverted={inverted} />
            {items.length == 1 && (
              <div className="text-md flex flex-row space-x-2 text-foreground md:text-xl lg:text-2xl">
                <FaGripLines className="text-xl font-black text-yellow-500 md:text-3xl lg:text-4xl" />
              </div>
            )}
            <p
              className={`text-md text-right font-semibold first-letter:uppercase lg:text-2xl ${getPercentageColorClass(
                {
                  percentage: items[items.length - 1].progress,
                  inverted: inverted ?? false,
                },
              )}`}
            >
              {items[items.length - 1].label}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
