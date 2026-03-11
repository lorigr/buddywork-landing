import React from "react";
import { FaArrowDown, FaArrowUp, FaGripLines } from "react-icons/fa";
import HelperPopup from "./HelperPopup";

export default function TrendView({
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
  const computeTrend = (items: { progress: number; label: string }[]) => {
    let commonClasses = "lg:text-4xl md:text-3xl text-2xl font-black";
    const last = items[items.length - 1].progress;
    const penultimate = items[items.length - 2].progress;
    if (last === penultimate) {
      commonClasses += " text-yellow-500";
      return (
        <>
          <FaGripLines className={commonClasses} />
        </>
      );
    }
    if (last > penultimate) {
      if (inverted) commonClasses += " text-red-500";
      else commonClasses += " text-green-500";
      return (
        <>
          <FaArrowUp className={commonClasses} />
        </>
      );
    }
    if (inverted) commonClasses += " text-green-500";
    else commonClasses += " text-red-500";
    return (
      <>
        <FaArrowDown className={commonClasses} />
      </>
    );
  };
  return (
    <>
      {items.length > 1 && (
        <div className="flex flex-row items-center space-x-2">
          <div className="text-md flex flex-row items-center space-x-2 text-foreground md:text-xl lg:text-2xl">
            {computeTrend(items)}
          </div>
        </div>
      )}
    </>
  );
}
