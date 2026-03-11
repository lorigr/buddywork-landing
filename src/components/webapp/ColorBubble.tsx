import React from "react";
import { cn } from "@/lib/utils";

interface ColorBubbleProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  position?: "top" | "bottom" | "left" | "right";
}

export default function ColorBubble({
  className,
  size = "md",
  position = "top",
}: ColorBubbleProps) {
  const sizeClasses = {
    sm: "w-20 h-20",
    md: "w-64 h-32",
    lg: "w-96 h-48",
  };

  const positionClasses = {
    top: "rounded-b-full",
    bottom: "rounded-t-full",
    left: "rounded-r-full",
    right: "rounded-l-full",
  };

  return (
    <div
      className={cn(
        "absolute -z-20 max-w-[85%] animate-blob bg-primary/[0.5] px-5 opacity-60 blur-xl",
        sizeClasses[size],
        positionClasses[position],
        className,
      )}
    />
  );
}
