import React from "react";
import { Button } from "../ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@radix-ui/react-tooltip";
import { AiOutlineQuestionCircle } from "react-icons/ai";

export default function HelperPopup({ content }: { content: string }) {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            variant={"ghost"}
            className="bg-transparent p-0 hover:bg-transparent"
          >
            <AiOutlineQuestionCircle className="text-xl font-bold text-base-content lg:text-2xl" />
          </Button>
        </TooltipTrigger>
        <TooltipContent className="z-50 rounded-lg bg-card p-4">
          <p className="max-w-[18rem]">{content}</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
