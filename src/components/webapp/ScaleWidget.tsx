"use client";

import { getPercentageColorClass } from "@/utils/color_mapping";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "../ui/collapsible";
import { ChevronDown } from "lucide-react";
import { useContext } from "react";
import { LanguageContext } from "../language-provider";

interface ScaleElement {
  lower: number;
  text: string;
}

export default function ScaleWidget({
  scale,
  construct,
  inverted = false,
}: {
  scale: ScaleElement[];
  construct: string;
  inverted?: boolean;
}) {
  const { translations } = useContext(LanguageContext);
  return (
    <div className="mt-3 w-full px-4 py-2 text-left md:mt-4 lg:mt-6 ">
      <Collapsible>
        <CollapsibleTrigger className="flex w-full items-center justify-between">
          <h3 className="text-xl font-bold text-base-content/[0.7] md:text-xl lg:text-2xl">
            {translations.references}
          </h3>
          <ChevronDown className="h-6 w-6 shrink-0 transition-transform duration-200" />
        </CollapsibleTrigger>
        <CollapsibleContent>
          <div className="items-left motion-preset-focus mt-2 flex flex-col px-4 pl-0 motion-duration-700 lg:flex-row">
            {scale.map((element) => (
              <div
                key={element.text}
                className="justify-left items-left flex w-auto flex-row items-center px-4 pl-1 md:pr-8 lg:pr-10"
              >
                <p
                  className={`pb-0 pr-2 text-xl font-black md:pb-2 md:text-xl lg:pb-2 lg:text-2xl ${getPercentageColorClass(
                    {
                      percentage: element.lower ?? 0,
                      inverted: inverted ?? false,
                    },
                  )}`}
                >
                  {element.lower}
                  <span className="text-sm">%</span>
                </p>
                <h4 className="text-xl font-bold text-base-content lg:mb-2 lg:text-2xl">
                  {element.text}
                </h4>
              </div>
            ))}
          </div>
        </CollapsibleContent>
      </Collapsible>
    </div>
  );
}
