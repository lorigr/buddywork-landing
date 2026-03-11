"use client";
import React from "react";
import { Fade } from "react-awesome-reveal";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import ContactButton from "./ContactButton";
import { bgColors } from "../webapp/QuizCategoryView";

const cards_content = [
  {
    title: "Report periodici",
    description:
      "La tua azienda riceverà periodicamente un report dettagliato e personalizzato, creato dai nostri esperti",
  },
  {
    title: "Supporto continuativo",
    description:
      "Organizziamo incontri periodici di follow-up in base alle esigenze dell’azienda, in modo da essere certi di raggiungere gli obiettivi prefissati anche in fasi di continuo cambiamento",
  },
  {
    title: "Focus group",
    description:
      "Organizziamo e conduciamo focus group per approfondire tematiche specifiche emerse dall’analisi iniziale, in modo da individuare la soluzione più adatta all'esigenza specifica",
  },
];

export default function ConsulenzeSection() {
  return (
    <div
      id="after"
      className="bg-base relative mb-32 w-screen justify-center py-10 pb-0 lg:py-10"
    >
      <div className="motion-preset-pulse-sm absolute -bottom-32 -left-1/2 h-[600px] w-[900px] rotate-[135deg] motion-duration-[4500ms] max-xl:-left-[25%] lg:block xl:-left-[37%]">
        <div className="motion-preset-slide-right-lg h-full w-full rounded-[60%_40%_70%_30%/60%_30%_70%_40%] bg-primary/[0.15] blur-[180px]" />
      </div>
      <div className="mx-auto mb-10 md:max-w-3xl lg:max-w-7xl">
        <Fade cascade damping={0.3} triggerOnce delay={300}>
          <h2 className="z-[-1] px-6 text-5xl font-black leading-none tracking-tight md:text-7xl lg:text-6xl">
            La soluzione
          </h2>
          <h4 className="mx-auto max-w-5xl px-6 py-2 text-justify text-xl font-light text-white/[0.8] md:text-center md:text-2xl lg:text-center lg:text-2xl">
            Con Welbemo non ti abbandoniamo ai soli dati, tramite il nostro tool
            riuscirai a scovare eventuali criticit&agrave; e trovare il modo
            migliore per condurre l&apos;azienda al successo
          </h4>

          <div className="mx-auto mt-10 grid grid-cols-1 gap-4 px-2 py-3 md:grid-cols-3 md:gap-2 lg:py-5">
            {cards_content.map((card, index) => (
              <Card
                key={index}
                className="group relative z-0 flex min-h-[10rem] cursor-pointer items-start overflow-hidden border border-none bg-card p-6 text-left lg:min-h-[14rem]"
              >
                <div
                  className={`absolute -left-7 top-3/4 h-48 w-52 -translate-y-1/2 rounded-[60%_40%_30%_70%/60%_30%_70%_40%] opacity-20 blur-2xl transition-opacity duration-700 group-hover:opacity-70 lg:-left-14 lg:h-80 lg:w-96 ${bgColors[index]}`}
                  aria-hidden="true"
                />
                <CardHeader className="z-10 w-full flex-col items-start p-0">
                  <CardTitle className="text-left text-4xl font-black text-white lg:text-[2.2rem]">
                    {card.title}
                  </CardTitle>
                  <p className="pt-4 text-left text-lg font-medium text-base-content/90">
                    {card.description}
                  </p>
                </CardHeader>
              </Card>
            ))}
          </div>
          <div className="pt-10 lg:pt-16">
            <h5 className="px-12 text-xl md:text-2xl lg:text-2xl">
              Hai un&apos;attività che potrebbe aiutare le aziende?
            </h5>
            <div className="pt-5">
              <ContactButton button_text="Collaboriamo" />
            </div>
          </div>
        </Fade>
      </div>
    </div>
  );
}
