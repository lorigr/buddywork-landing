import React from "react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";

interface InteractiveCompleteSectionProps {
  title: string;
  subtitle: string;
  image_path: string;
  button_text?: string;
  button_link?: string;
  button_action?: () => void;
}

export default function InteractiveCompleteSection({
  title,
  subtitle,
  image_path,
  button_text,
  button_link,
  button_action,
}: InteractiveCompleteSectionProps) {
  return (
    <section className="w-full bg-base-100 py-4 md:py-6 lg:py-8">
      <div className="container px-4">
        <div className="flex flex-col items-center justify-center space-y-2 text-center">
          <h2 className=" text-3xl font-bold tracking-tighter text-base-content sm:text-4xl md:text-5xl">
            {title}
          </h2>
          <p className="mx-auto px-8 pt-3 font-light text-base-content/[0.8] md:text-lg">
            {subtitle}
          </p>
          <div className="relative flex w-full justify-center py-10">
            <Image
              src={image_path}
              alt={title}
              height={300}
              width={300}
              className="aspect-auto h-44 w-auto md:h-60 lg:h-72 xl:h-80"
              priority
            />
          </div>
          {button_link && button_text && (
            <Link href={button_link}>
              <Button
                size="lg"
                variant={"default"}
                className="bg-primary text-primary-foreground hover:bg-primary/90"
              >
                {button_text}
              </Button>
            </Link>
          )}
          {button_action && button_text && (
            <Button
              size="lg"
              variant={"default"}
              className="bg-primary text-primary-foreground hover:bg-primary/90"
              onClick={button_action}
            >
              {button_text}
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
