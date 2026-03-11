"use client";
import React, { useContext, useEffect, useMemo, useState } from "react";
import { LanguageContext } from "../language-provider";
import { Card } from "@/components/ui/card";
import { ArrowUpIcon, ArrowDownIcon } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

interface AdminPageGlobalTitleProps {
  constructs: GeneralConstructs[];
}

export default function AdminPageGlobalTitle({
  constructs,
}: AdminPageGlobalTitleProps) {
  const { translations } = useContext(LanguageContext);
  const [startIndex, setStartIndex] = useState(0);
  const [progress, setProgress] = useState(100);
  const [isChanging, setIsChanging] = useState(false);

  const sortedChanges = useMemo(() => {
    if (constructs.length < 2) return [];

    const period90Days = constructs[0];
    const period30Days = constructs[1];

    return period90Days.constructLabels
      .map((label, index) => {
        const diff =
          (period30Days?.constructValues?.[index] ?? 0) -
          (period90Days?.constructValues?.[index] ?? 0);
        return {
          label: period90Days.constructLablesTranslated[index],
          change: diff,
          value30Days: period30Days?.constructValues?.[index] ?? null,
          value90Days: period90Days?.constructValues?.[index] ?? null,
          absChange: Math.abs(diff),
          inverted: period90Days.constructInverted[index],
        };
      })
      .filter((item) => item.value30Days !== null && item.value90Days !== null)
      .sort((a, b) => b.absChange - a.absChange);
  }, [constructs]);

  useEffect(() => {
    if (sortedChanges.length <= 3) return;

    // Reset progress to 100% when startIndex changes
    setProgress(100);

    // Set up timer for progress bar animation
    const progressInterval = setInterval(() => {
      setProgress((prev) => Math.max(prev - 1, 0));
    }, 100); // Update every 100ms to make animation smoother

    // Set up interval for changing cards
    const cardChangeInterval = setInterval(() => {
      // Set changing state to trigger fade out
      setIsChanging(true);

      // Delay the actual change to allow for animation
      setTimeout(() => {
        setStartIndex((prevIndex) => (prevIndex + 3) % sortedChanges.length);
        setProgress(100);

        // Reset changing state after a brief delay to allow for fade in
        setTimeout(() => setIsChanging(false), 50);
      }, 300);
    }, 10000);

    return () => {
      clearInterval(progressInterval);
      clearInterval(cardChangeInterval);
    };
  }, [sortedChanges.length, startIndex]);

  // Calculate visible items
  const visibleItems = useMemo(() => {
    if (sortedChanges.length <= 3) return sortedChanges;

    const items = [];
    for (let i = 0; i < 3; i++) {
      const index = (startIndex + i) % sortedChanges.length;
      items.push(sortedChanges[index]);
    }
    return items;
  }, [sortedChanges, startIndex]);

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <h1 className="text-3xl font-bold text-primary">
          {translations.global_trend}
        </h1>
        <p className="text-base-content">
          {translations.global_trend_description}
        </p>
      </div>

      {sortedChanges.length > 0 && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {visibleItems.map((item, index) => (
              <div
                key={`${startIndex}-${index}`}
                className={`transform transition-opacity duration-300 ${
                  isChanging ? "opacity-0" : "opacity-100"
                }`}
              >
                <Card className=" -h-border-primary/20 bg-base-100 p-4">
                  <div className=" flex min-h-[60px] items-center justify-between">
                    <h3 className="font-bold text-base-content">
                      {item.label}
                    </h3>
                    <div
                      className={`flex items-center text-xl lg:text-2xl ${
                        item.inverted
                          ? item.change < 0
                            ? "text-green-500"
                            : "text-red-500"
                          : item.change > 0
                            ? "text-green-500"
                            : "text-red-500"
                      }`}
                    >
                      {item.change > 0 ? (
                        <ArrowUpIcon className="mr-1 h-4 w-4" />
                      ) : (
                        <ArrowDownIcon className="mr-1 h-4 w-4" />
                      )}
                      <span>
                        {item.change !== undefined
                          ? Math.abs(item.change).toFixed(1)
                          : "0"}
                        %
                      </span>
                    </div>
                  </div>
                  <div className="mt-2 flex justify-between text-sm text-base-content/70">
                    <span>
                      90 {translations.days}:{" "}
                      <span className="font-black text-base-content">
                        {item.value90Days ? item.value90Days.toFixed(1) : "0"}
                      </span>
                      %
                    </span>
                    <span>
                      30 {translations.days}:{" "}
                      <span className="font-black text-base-content">
                        {item.value30Days ? item.value30Days.toFixed(1) : "0"}
                      </span>
                      %
                    </span>
                  </div>
                </Card>
              </div>
            ))}
          </div>

          {sortedChanges.length > 3 && (
            <div className="mt-4 w-full">
              <div className="h-1 w-full rounded-full bg-base-content/[0.4]">
                <div
                  className="h-1 rounded-full bg-primary transition-all duration-100 ease-linear"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
