"use client";

import { Fade } from "react-awesome-reveal";
import { TbReportAnalytics, TbWorldWww } from "react-icons/tb";
import { RiEmotionHappyLine, RiGitRepositoryPrivateFill } from "react-icons/ri";
import React from "react";
import { text } from "stream/consumers";

const features = [
  {
    name: "Raccolta dati anonimizzata",
    description:
      "I dati raccolti non possono essere associati direttamente al singolo utente.",
    icon: RiEmotionHappyLine,
    text: "text-white",
  },
  {
    name: "Visualizzazione aggregata",
    description:
      "Il pannello dashboard permette la visualizzazione dei dati in forma anonima e aggregata.",
    icon: RiGitRepositoryPrivateFill,
    text: "text-gray-800",
  },
  {
    name: "Privacy by design",
    description:
      "Il sistema è stato progettato per garantire la massima sicurezza e riservatezza dei dati.",
    icon: TbReportAnalytics,
  },
];

export default function CompareSection() {
  return (
    <div
      id="method"
      className="bg-base mb-20 mt-20 w-screen justify-center py-10 lg:py-20"
    >
      <div className="mx-auto max-w-5xl px-2">
        <Fade cascade damping={0.3} triggerOnce delay={300}>
          <h2 className="px-6 text-6xl font-bold md:text-8xl lg:text-9xl">
            Privacy
          </h2>
          <h4 className="mx-auto max-w-5xl px-6 py-2 text-justify text-xl font-light text-white/[0.8] md:text-center md:text-2xl lg:text-center lg:text-2xl">
            La sicurezza dei dati dei nostri utenti è fondamentale, ecco come ci
            impegnamo a proteggere l&apos;anonimato e la salvaguardia delle
            informazioni
          </h4>
        </Fade>
      </div>

      <Fade
        cascade
        direction="up"
        triggerOnce
        damping={0.3}
        className="mx-auto mt-16 max-w-7xl px-5"
      >
        <dl className="mx-auto grid max-w-xl grid-cols-1 gap-4 px-4 sm:grid-cols-2 lg:max-w-none">
          {features.slice(0, 2).map((feature) => (
            <div
              key={feature.name}
              className="card-black-color relative h-auto rounded-2xl px-10 py-20 odd:bg-primary  even:bg-[#B5EBDA]"
            >
              <dt
                className={
                  "mb-6 pb-2 text-4xl font-black md:text-4xl lg:text-5xl"
                }
              >
                {/* <div className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                  <feature.icon
                    className="h-5 w-5 text-white"
                    aria-hidden="true"
                  />
                </div> */}
                <span className={feature.text || "text-base-content"}>
                  {feature.name}
                </span>
              </dt>
              <dd
                className={`mt-2 text-left text-lg font-medium leading-7 lg:text-[1.35rem] ${
                  feature.text || "text-base-content"
                }`}
              >
                {feature.description}
              </dd>
            </div>
          ))}
          <div className="relative col-span-1 h-auto grid-cols-2 rounded-2xl bg-gray-100 px-10 py-20 sm:col-span-2">
            <dt className="mb-6 pb-2 text-4xl font-black leading-7 text-primary md:text-5xl lg:text-7xl">
              {/* <div className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                {React.createElement(features[2].icon, {
                  className: "h-5 w-5 text-white",
                  "aria-hidden": "true",
                })}
              </div> */}
              {features[2].name}
            </dt>
            <dd className="mt-2 text-lg font-medium leading-7 text-zinc-900 lg:text-[1.35rem]">
              {features[2].description}
            </dd>
          </div>
        </dl>
      </Fade>
    </div>
  );
}
