"use client";
import React, { use, useState } from "react";
import { Button } from "../ui/button";
import { Zoom } from "react-awesome-reveal";
import { AiFillRead } from "react-icons/ai";
import { Credenza, CredenzaTrigger } from "../webapp/Credenza";
import ReadDataCredenza from "./ReadDataCredenza";
import AdminBarChart from "./AdminBarChart";
import { getClusterByConstruct } from "@/helpers/dataProcess";

interface ConstructComparisonChartProps {
  found_constructs: string[];
  construct_names: string[];
  openDetailScreen: (
    construct: string,
    translated_construct: string,
  ) => () => void;
  clusters: ClusterData[][] | undefined;
  colors: string[];
  isFirstChart: boolean;
  activeIndex: number;
}

export default function ConstructComparisonChart({
  found_constructs,
  construct_names,
  openDetailScreen,
  clusters,
  colors,
  isFirstChart,
  activeIndex,
}: ConstructComparisonChartProps) {
  const [selectedConstructIndex, setSelectedConstructIndex] =
    useState<number>(activeIndex);
  const [activeCredenza, setActiveCredenza] = useState<number | null>(null);

  function readData(construct: number, isFirstChart: boolean) {
    setActiveCredenza(construct);
  }

  return (
    <div className="motion-preset-fade-lg flex flex-col">
      <div className="mb-4 flex max-w-[90%] flex-wrap justify-start gap-1.5">
        <div className="w-full md:hidden">
          <select
            value={selectedConstructIndex}
            onChange={(e) => setSelectedConstructIndex(Number(e.target.value))}
            className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
          >
            {found_constructs.map((construct, i) => (
              <option key={`select-${construct}`} value={i}>
                {construct_names[i]}
              </option>
            ))}
          </select>
        </div>
        <div className="hidden md:flex md:flex-wrap md:gap-1.5">
          {found_constructs.map((construct, i) => (
            <Button
              key={`chart${isFirstChart ? "1" : "2"}-${construct}`}
              variant={selectedConstructIndex === i ? "default" : "card"}
              onClick={() => setSelectedConstructIndex(i)}
              className="lg:text-md mb-1.5 h-auto px-2 py-1 text-sm first-letter:uppercase"
              size="sm"
            >
              {construct_names[i]}
            </Button>
          ))}
        </div>
      </div>

      {found_constructs.length > 0 && clusters && (
        <Zoom
          cascade
          triggerOnce
          damping={0.3}
          className="flex flex-col items-center justify-center rounded-xl bg-card py-6 shadow-lg"
          key={`chart${isFirstChart ? "1" : "2"}-${found_constructs[selectedConstructIndex]}`}
        >
          <div className="flex w-full flex-col items-center justify-center text-center">
            <div className="group flex w-full justify-between gap-2 px-4">
              <h2
                className="mb-3 cursor-pointer text-left text-2xl font-black lowercase text-primary underline transition-colors first-letter:uppercase hover:text-secondary lg:text-3xl"
                onClick={openDetailScreen(
                  found_constructs[selectedConstructIndex],
                  construct_names[selectedConstructIndex],
                )}
              >
                {construct_names[selectedConstructIndex]}
              </h2>
              <Credenza>
                <CredenzaTrigger>
                  <Button
                    variant={"ghost"}
                    onClick={() =>
                      readData(selectedConstructIndex, isFirstChart)
                    }
                    className="mb-1"
                  >
                    <AiFillRead
                      size={20}
                      className="text-secondary/70 transition-colors group-hover:text-secondary/70"
                    />
                  </Button>
                </CredenzaTrigger>
                {activeCredenza === selectedConstructIndex && (
                  <ReadDataCredenza
                    const_name={construct_names[selectedConstructIndex]}
                    oldValues={getClusterByConstruct(
                      found_constructs[selectedConstructIndex],
                      0,
                      clusters,
                    )}
                    newValues={getClusterByConstruct(
                      found_constructs[selectedConstructIndex],
                      1,
                      clusters,
                    )}
                  />
                )}
              </Credenza>
            </div>
            <div className="mx-auto flex h-auto w-full text-center lg:px-4">
              <AdminBarChart
                constructs={getClusterByConstruct(
                  found_constructs[selectedConstructIndex],
                  0,
                  clusters!,
                )}
                oldConstructs={getClusterByConstruct(
                  found_constructs[selectedConstructIndex],
                  1,
                  clusters!,
                )}
                colors={colors}
              />
            </div>
          </div>
        </Zoom>
      )}
    </div>
  );
}
