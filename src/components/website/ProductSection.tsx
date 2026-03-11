"use client";

import { useState, useEffect, useRef } from "react";
import { Tabs, TabsList, TabsTrigger } from "../ui/tabs";
import { motion } from "framer-motion";
import { Fade } from "react-awesome-reveal";

const sections = [
  {
    id: "1",
    title: "Questionari",
    description:
      "I lavoratori completano le domande riguardanti il loro benessere. La compilazione è semplice, anonima e veloce",
    image: "/landing/questionario.mp4",
  },
  {
    id: "2",
    title: "Overview",
    description:
      "I lavoratori possono visualizzare i risultati dei questionari e le tendenze nel tempo per comprendere il loro stato di benessere",
    image: "/landing/overview.mp4",
  },
  {
    id: "3",
    title: "Dashboard",
    description:
      "Visualizza i dati tramite una dashboard intuitiva e precisa che consente di analizzare i risultati, monitorare le tendenze e ottenere report dettagliati",
    image: "/landing/dashboard.mp4",
  },
];

const variants1 = {
  hidden: { filter: "blur(10px)", opacity: 0 },
  visible: { filter: "blur(0px)", opacity: 1 },
};

export default function ProductSection() {
  const [activeSection, setActiveSection] = useState(sections[0].id);
  const currentSection = sections.find((s) => s.id === activeSection);
  const [show, setShow] = useState(true);
  const [progress, setProgress] = useState(100);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const AUTO_SWITCH_INTERVAL = 15000; // 10 seconds

  const resetTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }

    setProgress(0);

    const startTime = Date.now();
    timerRef.current = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const progressValue = (elapsed / AUTO_SWITCH_INTERVAL) * 100;

      if (progressValue >= 100) {
        setProgress(0);
        const nextSection =
          activeSection === sections.length.toString()
            ? "1"
            : (parseInt(activeSection) + 1).toString();
        changeSection(nextSection);
      } else {
        setProgress(progressValue);
      }
    }, 50);
  };

  useEffect(() => {
    resetTimer();

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [activeSection]);

  const changeSection = (value: string) => {
    setShow(false);
    setTimeout(() => {
      setActiveSection(value);
      setShow(true);
    }, 400);
  };

  return (
    <div
      className="z-30 h-fit min-h-screen bg-base-100 pb-40 pt-12 md:pt-24 lg:pb-24 lg:pt-32"
      id="platform"
    >
      <div className="mx-auto max-w-5xl px-2">
        <Fade cascade damping={0.3} triggerOnce delay={300}>
          <h2 className="z-[-1] px-6 text-5xl font-black leading-none tracking-tight md:text-7xl lg:text-6xl">
            La piattaforma
          </h2>
          <h4 className="mx-auto max-w-4xl px-6 py-2 text-justify text-xl font-light text-white/[0.8] md:text-center md:text-2xl lg:text-center lg:text-2xl">
            Con Welbemo puoi garantire il benessere dei tuoi dipendenti usando
            strumenti innovativi che semplificano la raccolta e l&apos;analisi
            dei dati
          </h4>
          <div className="mx-auto max-w-[100rem] pt-5">
            <Tabs
              value={activeSection}
              defaultValue={sections[0].id}
              onValueChange={(value) => {
                changeSection(value);
                resetTimer();
              }}
              className="w-full py-3"
            >
              <TabsList className="mx-auto grid w-full max-w-[600px] grid-cols-3 bg-card p-0 text-gray-400">
                {sections.map((section) => (
                  <TabsTrigger
                    key={section.id}
                    value={section.id}
                    className={
                      activeSection === section.id
                        ? "bg-base-100 text-primary duration-500 hover:text-primary/[0.5] data-[state=active]:bg-transparent data-[state=active]:text-primary"
                        : "duration-500 hover:text-primary/[0.5] data-[state=active]:bg-transparent data-[state=active]:text-gray-400"
                    }
                  >
                    <span className="text-md font-bold lg:text-lg">
                      {section.title}
                    </span>
                  </TabsTrigger>
                ))}
              </TabsList>
              <div className="mx-auto mt-1 max-w-[600px] px-2 lg:px-3">
                <div className="h-1 w-full overflow-hidden rounded-full bg-card/[0.8]">
                  <div
                    className="h-full bg-primary/[0.7] transition-all"
                    style={{
                      width: `${progress}%`,
                      transition: "width 50ms linear",
                    }}
                  />
                </div>
              </div>
            </Tabs>
          </div>
        </Fade>
      </div>

      <div className="h-[35rem] lg:h-[43rem]">
        {!show ? (
          <div className="justify-space-between mx-auto flex max-w-[100rem] flex-col p-4 pt-12 md:pt-10 lg:flex-row-reverse lg:pt-10"></div>
        ) : (
          currentSection && (
            <motion.div
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.7 }}
              variants={variants1}
              className="justify-space-between mx-auto flex max-w-[100rem] flex-col p-4 pt-12 motion-blur-in-xl md:pt-10 lg:flex-row-reverse lg:pt-10"
            >
              <div>
                <div className="mx-auto flex h-full flex-col justify-center md:max-w-xl lg:max-w-2xl lg:pl-10 lg:pr-10 lg:text-left">
                  <h4 className=" text-left text-5xl font-black md:text-4xl lg:text-7xl">
                    {currentSection.title}
                  </h4>
                  <p className="py-6 text-left text-2xl font-medium text-white/[0.7] md:text-3xl lg:text-3xl">
                    {currentSection.description}
                  </p>
                </div>
              </div>
              <div className="px-2 lg:mt-7 lg:w-[55rem]">
                <video
                  src={currentSection.image}
                  className="border-1 mx-auto mt-2 w-full max-w-3xl rounded-xl border-none border-card object-cover shadow-[6px_4px_21px_5px_rgba(71,_85,_105,_0.2)] lg:rounded-2xl"
                  autoPlay
                  muted
                  loop
                  playsInline
                />
              </div>
            </motion.div>
          )
        )}
      </div>
    </div>
  );
}
