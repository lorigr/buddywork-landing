"use client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import React, { useContext, useState } from "react";

import { LanguageContext } from "../language-provider";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../ui/dialog";
import InteractiveCompleteSection from "./InteractiveCompleteSection";
import Markdown from "react-markdown";
import { Tutorial } from "../sysytem/TutorialsEditor";

function TutorialCard({
  tutorial,
  onClick,
}: {
  tutorial: Tutorial;
  onClick: () => void;
}) {
  const { translations } = useContext(LanguageContext);

  return (
    <Card
      onClick={onClick}
      className="group relative cursor-pointer overflow-hidden border-primary/10 bg-card/[0.4] transition-all hover:-translate-y-1 hover:shadow-lg"
    >
      <CardHeader className="space-y-1">
        <CardTitle className="text-xl text-primary">{tutorial.title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="line-clamp-3 text-base-content/70">
          {tutorial.description}
        </p>
        <div className="mt-4 flex items-center text-sm text-secondary">
          {translations.read_more}
          <svg
            className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </div>
      </CardContent>
    </Card>
  );
}

export default function TutorialViewer({
  tutorials,
}: {
  tutorials: Tutorial[];
}) {
  const [selectedTutorial, setSelectedTutorial] = useState<Tutorial | null>(
    null,
  );
  const { translations } = useContext(LanguageContext);

  return (
    <div>
      {tutorials.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {tutorials.map((tutorial, index) => (
            <TutorialCard
              key={index}
              tutorial={tutorial}
              onClick={() => setSelectedTutorial(tutorial)}
            />
          ))}
        </div>
      ) : (
        <div className="motion-preset-fade-lg mx-auto max-w-3xl py-2 motion-delay-200 lg:py-8">
          <InteractiveCompleteSection
            title={translations.no_tutorials_title}
            subtitle={`${translations.no_tutorials_subtitle}`}
            image_path={"/various/quiz_choose.svg"}
            button_text={translations.start_now}
            button_link="https://t.me/+wHb9d6dMSXJmYmU0"
          />
        </div>
      )}

      <Dialog
        open={!!selectedTutorial}
        onOpenChange={() => setSelectedTutorial(null)}
      >
        <DialogContent className="max-h-[500px] overflow-y-auto rounded-xl border-none bg-neutral-800 p-6 lg:max-w-3xl">
          {selectedTutorial && (
            <div className="h-full space-y-6">
              <DialogHeader>
                <DialogTitle className="text-2xl text-primary">
                  {selectedTutorial.title}
                </DialogTitle>
              </DialogHeader>
              <div className="mt-6 space-y-4 text-left">
                <p className="text-base-content/90">
                  {selectedTutorial.description}
                </p>
                {selectedTutorial.text && (
                  <div className="prose prose-neutral max-w-none dark:prose-invert">
                    <Markdown>{selectedTutorial.text}</Markdown>
                  </div>
                )}
                {selectedTutorial.video && (
                  <div className="aspect-w-16 aspect-h-9 px-4">
                    <iframe
                      src={selectedTutorial.video}
                      className="h-full w-full rounded-xl"
                      frameBorder="0"
                      allowFullScreen
                    />
                  </div>
                )}
              </div>
              <div className="mt-6 flex justify-end">
                <Button
                  variant="outline"
                  onClick={() => setSelectedTutorial(null)}
                >
                  {translations.close}
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
