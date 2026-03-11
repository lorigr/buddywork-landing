import React from "react";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import { Button } from "../ui/button";
import { BadgeInfo } from "lucide-react";

interface AdminSecionTitleProps {
  title: string;
  description?: string;
}

export default function AdminSectionTitle({
  title,
  description,
}: AdminSecionTitleProps) {
  return (
    <div className="flex justify-center p-5">
      <div className="flex items-center gap-2">
        <h2 className="text-2xl font-black text-base-content md:text-3xl lg:text-5xl">
          {title}
        </h2>

        {description && (
          <HoverCard>
            <HoverCardTrigger>
              <Button
                variant={"ghost"}
                className="ml-2 mt-1 p-0 hover:bg-background lg:mt-2"
              >
                <BadgeInfo className="h-6 w-6 text-base-content/[0.6]" />
              </Button>
            </HoverCardTrigger>
            <HoverCardContent className="w-80 border-none bg-card/[0.7] p-4 text-base-content backdrop-blur-xl lg:w-96">
              <p>{description}</p>
            </HoverCardContent>
          </HoverCard>
        )}
      </div>
    </div>
  );
}
