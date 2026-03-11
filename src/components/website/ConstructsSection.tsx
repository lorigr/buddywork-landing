"use client";
import React from "react";
import { Fade } from "react-awesome-reveal";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import ContactButton from "./ContactButton";
import { bgColors } from "../webapp/QuizCategoryView";

const cards_content = [
  {
    title: "Aiuto psicologico",
    description:
      "Percorsi personalizzati per rafforzare competenze relazionali e soft skills, prevenire il burnout e favorire la crescita personale e professionale.",
    photos:
      "https://images.unsplash.com/photo-1579208575657-c595a05383b7?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    title: "Attività di formazione",
    description:
      "Strumenti e strategie per migliorare i flussi comunicativi e la collaborazione nei diversi team, per un ambiente di lavoro coeso e orientato agli obiettivi.",
    photos:
      "https://images.unsplash.com/photo-1626741329298-0aaef19ad17f?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    title: "Supporto organizzativo",
    description:
      "Soluzioni su misura per ottimizzare i processi, prevenire criticità e creare un ambiente di lavoro sano e produttivo per tutte le persone all'interno dell'azienda.",
    photos:
      "https://images.unsplash.com/photo-1531973576160-7125cd663d86?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
];

const constructs = [
  "Ansia",
  "Autonomia lavorativa",
  "Burnout",
  "Chiarezza del ruolo",
  "Crescita professionale",
  "Engagement",
  "Equilibrio vita privata - lavoro",
  "Gestione cambiamento",
  "Qualità delle relazioni",
  "Richieste lavorative",
  "Sicurezza da violenze e molestie",
  "Significato",
  "Soddisfazione lavorativa",
];

export default function ConstructsSection() {
  const duplicatedConstructs = [...constructs, ...constructs];

  return (
    <div
      id="quizzes"
      className="bg-base mb-5 w-screen justify-center py-10 pb-0 lg:py-10"
    >
      <div className="mx-auto mb-10">
        <Fade cascade damping={0.3} triggerOnce delay={300}>
          <h2 className="z-[-1] px-6 text-5xl font-black leading-none tracking-tight md:text-7xl lg:text-7xl">
            Cosa approfondiamo
          </h2>
          <h4 className="mx-auto max-w-5xl px-6 py-2 text-justify text-xl font-light text-white/[0.8] md:text-center md:text-2xl lg:text-center lg:text-2xl">
            Con welbemo puoi scegliere tra questionari validati e specifici per
            il tuo settore, oppure ottenere un questionario personalizzato in
            base alle esigenze della tua azienda
          </h4>

          <div className="relative mx-auto mt-10 flex w-full overflow-hidden py-10 before:absolute before:left-0 before:top-0 before:z-10 before:h-full before:w-[100px] before:bg-gradient-to-r before:from-base-100 before:to-transparent after:absolute after:right-0 after:top-0 after:z-10 after:h-full after:w-[100px] after:bg-gradient-to-l after:from-base-100 after:to-transparent">
            <div className="animate-scroll group flex gap-4 whitespace-nowrap hover:[animation-play-state:paused]">
              {duplicatedConstructs.map((construct, index) => (
                <Card
                  key={index}
                  className="inline-flex min-w-[200px] items-center justify-center border-primary/20 bg-primary p-6"
                >
                  <p className="text-lg font-medium text-background lg:text-xl">
                    {construct}
                  </p>
                </Card>
              ))}
            </div>
          </div>
        </Fade>
      </div>
    </div>
  );
}
