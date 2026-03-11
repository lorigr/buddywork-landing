"use client";
import { useState, useEffect } from "react";
import { Fade } from "react-awesome-reveal";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { bgColors } from "../webapp/QuizCategoryView";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

const featureCards = [
  {
    title: "Analizza",
    description:
      "Con la nostra piattaforma innovativa puoi raccogliere rapidamente dati sul benessere dei dipendenti in modo anonimo, aggregati per dipartimento. L’analisi viene effettuata con questionari e tramite l’interazione con un sistema di intelligenza artificiale",
    colorIndex: 0,
    image:
      "https://images.unsplash.com/photo-1707157281599-d155d1da5b4c?q=80&w=3148&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },

  {
    title: "Decidi",
    description:
      "Utilizza i report dettagliati e le raccomandazioni pratiche per stabilire priorità di intervento e strategie di miglioramento all'interno della tua organizzazione",
    colorIndex: 1,
    image:
      "https://images.unsplash.com/photo-1550345283-f456c85af8d1?q=80&w=3387&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    title: "Monitora",
    description:
      "Visualizza in ogni momento i dati raccolti, leggi i trend e scopri il reale andamento degli indicatori chiave dell’azienda. La nostra AI ti aiuterà ad analizzare i dati e a ricevere insight utili e immediatamente attuabili",
    colorIndex: 2,
    image:
      "https://images.unsplash.com/photo-1640622661329-67f406a77d53?q=80&w=3387&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
];

export default function BentoUIComponent() {
  const [activeCard, setActiveCard] = useState(0);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  return (
    <div
      id="mission"
      className="mt-16 w-screen justify-center bg-transparent py-0"
    >
      <div className="mx-auto mb-10 md:max-w-3xl lg:max-w-7xl">
        <Fade cascade damping={0.3} triggerOnce delay={300}>
          <h2 className="z-[-1] px-6 text-4xl font-black leading-none tracking-tight md:text-5xl lg:text-6xl">
            Libera il potenziale della tua azienda
          </h2>

          <h4 className="mx-auto max-w-5xl px-6 py-2 text-center text-xl font-light text-white/[0.8] md:text-2xl lg:text-2xl">
            Favorisci la crescita e lo sviluppo attraverso una gestione
            consapevole delle risorse interne
          </h4>
        </Fade>
      </div>
      <div className="mx-auto mb-28 flex w-full max-w-7xl flex-col lg:px-10">
        <Fade direction="up" triggerOnce>
          <div className="mx-auto flex flex-col gap-2 px-6 lg:flex-row">
            {featureCards.map((card, index) => {
              const isActive = activeCard === index;
              return (
                <motion.div
                  key={index}
                  layout
                  onClick={() => setActiveCard(index)}
                  className={`relative ${
                    isActive
                      ? "min-h-[70vh] lg:min-h-0 lg:flex-grow lg:basis-8/12"
                      : "min-h-[15vh] lg:min-h-0 lg:flex-shrink lg:basis-2/12"
                  }`}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                  style={{ height: "clamp(23rem, 70vh, 32rem)" }}
                >
                  <Card
                    className={`group relative z-0 flex h-full w-full cursor-pointer overflow-hidden border border-none bg-card p-0 text-left`}
                  >
                    <div className="absolute inset-0 z-[1] overflow-hidden">
                      <Image
                        src={card.image}
                        alt={card.title}
                        fill
                        className={`object-cover opacity-70 transition-all duration-500 ${
                          isActive ? "" : "grayscale"
                        }`}
                        priority
                      />
                      <div className="absolute inset-0 bg-gradient-to-br from-black/[0.95] to-transparent" />
                    </div>

                    <div
                      className={`absolute z-[2] aspect-[2/1] w-full opacity-40 blur-[100px] transition-all duration-300 group-hover:opacity-70 ${bgColors[card.colorIndex]} ${
                        isActive
                          ? "-left-[30%] -top-[20%] w-[60%]"
                          : "-top-[10%] left-0 w-full"
                      }`}
                      aria-hidden="true"
                    />

                    <CardHeader className="z-[3] h-full w-full flex-col p-6">
                      <AnimatePresence mode="wait">
                        {isActive ? (
                          <motion.div
                            key="expanded"
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.8 }}
                            transition={{ duration: 0.4, ease: "easeOut" }}
                            className="flex h-full flex-col"
                          >
                            <CardTitle className="mb-4 text-left text-5xl font-black text-white lg:text-7xl">
                              {card.title}
                            </CardTitle>
                            <p className="text-left text-xl font-medium text-base-content lg:text-2xl">
                              {card.description}
                            </p>
                          </motion.div>
                        ) : (
                          <motion.div
                            key="collapsed"
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.8 }}
                            transition={{ duration: 0.4, ease: "easeOut" }}
                            className="flex h-full items-start justify-center pt-6"
                          >
                            <CardTitle
                              className="text-6xl font-black text-white lg:text-[6.5rem]"
                              style={{
                                writingMode:
                                  isActive ||
                                  (isClient && window.innerWidth < 1024)
                                    ? "horizontal-tb"
                                    : "vertical-rl",
                                textOrientation: "mixed",
                                transform:
                                  isActive ||
                                  (isClient && window.innerWidth < 1024)
                                    ? "none"
                                    : "rotate(180deg)",
                              }}
                            >
                              {card.title}
                            </CardTitle>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </CardHeader>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </Fade>
      </div>
    </div>
  );
}
