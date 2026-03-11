"use client";

import Footer from "@/components/website/FooterSection";
import NavbarSection from "@/components/website/NavbarSection";
import { useState } from "react";
import Image from "next/image";
import TeamSection from "@/components/website/TeamSection";
import { bgColors } from "@/components/webapp/QuizCategoryView";
import ContactButton from "@/components/website/ContactButton";
import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { AiOutlineArrowRight } from "react-icons/ai";

const timeline = [
  {
    name: "L'idea",
    description:
      "Nasce dalla nostra esperienza di vita e di lavoro l'idea di Welbemo, con l'obiettivo di rivoluzionare il benessere in azienda.",
    date: "Dec 2023",
    dateTime: "2023-12",
  },
  {
    name: "MVP",
    description:
      "Prepariamo la prima versione del prodotto, con l'obiettivo di testare il nostro MVP e raccogliere feedback, l'idea piace e ci da la carica per continuare.",
    date: "Giu 2024",
    dateTime: "2024-06",
  },
  {
    name: "Creazione startup",
    description:
      "Nasce ufficialmente Welbemo SRL, tramite l'aiuto dell'incubatore di startup 2i3T si inizia a proporre il servizio alle prime aziende.",
    date: "Feb 2025",
    dateTime: "2025-02",
  },
  {
    name: "Crescita",
    description:
      "In quest'anno Welbemo sta cercando di crescere e migliorare il servizio in modo da poter aiutare le aziende a monitorare facilmente il benessere.",
    date: "2025",
    dateTime: "2025",
  },
];

export default function AboutPage() {
  return (
    <>
      <div className="min-h-screen max-w-[100vw] overflow-hidden bg-base-100">
        <NavbarSection />

        <main className="relative">
          {/* Hero section */}
          <div className="relative isolate overflow-hidden bg-gradient-to-b from-primary/20 pt-8 lg:pt-14">
            <div
              className="absolute inset-y-0 right-1/2 -z-10 -mr-96 w-[200%] origin-top-right skew-x-[-30deg] bg-base-100 shadow-xl shadow-primary/10 ring-1 ring-primary/5 sm:-mr-80 lg:-mr-96"
              aria-hidden="true"
            />
            <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
              <div className="mx-auto max-w-2xl lg:mx-0 lg:grid lg:max-w-none lg:grid-cols-2 lg:gap-x-16 lg:gap-y-8 xl:grid-cols-1 xl:grid-rows-1 xl:gap-x-8">
                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                  className="max-w-2xl text-left text-4xl font-black tracking-tight text-base-content sm:text-6xl lg:col-span-2 xl:col-auto"
                >
                  Vogliamo mettere i superpoteri al tuo team, partendo dal loro
                  benessere 🚀
                </motion.h1>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                  className="mt-6 max-w-xl lg:mt-0 xl:col-end-1 xl:row-start-1"
                >
                  <p className="text-left text-lg leading-8 text-base-content">
                    Noi di Welbemo crediamo che il benessere dei lavoratori sia
                    la chiave per il successo delle aziende. La nostra missione
                    è quella di fornire strumenti e risorse per aiutare le
                    aziende a creare un ambiente di lavoro sano e produttivo.
                  </p>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="mt-10 w-full lg:mt-0 xl:row-span-2 xl:row-end-2"
                >
                  <Image
                    width={2000}
                    height={2000}
                    src="https://images.unsplash.com/photo-1608889476561-6242cfdbf622?q=80&w=3280&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                    alt=""
                    className="aspect-[6/5] w-full rounded-2xl object-cover shadow-2xl"
                  />
                </motion.div>
              </div>
            </div>
            <div className="absolute inset-x-0 bottom-0 -z-10 h-24 bg-gradient-to-t from-base-100 sm:h-32" />
          </div>

          {/* Timeline section */}
          <div className="mx-auto mt-8 max-w-7xl px-6 lg:px-8">
            <div className="mx-auto grid max-w-2xl grid-cols-1 gap-8 lg:mx-0 lg:max-w-none lg:grid-cols-4">
              {timeline.map((item, index) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  className="relative pl-8 lg:pl-0"
                >
                  <time className="flex items-center text-sm font-semibold leading-6 text-primary">
                    <div className="absolute left-0 top-1 lg:static lg:mr-4">
                      <div className="flex h-2 w-2 rounded-full bg-primary" />
                    </div>
                    {item.date}
                  </time>
                  <p className="mt-6 text-2xl font-semibold leading-8 tracking-tight text-base-content lg:text-3xl">
                    {item.name}
                  </p>
                  <p className="mt-1 text-left text-base leading-7 text-base-content/70">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:pt-32˝ mx-auto mt-32 max-w-7xl px-6 text-center sm:mt-40 lg:px-8"
            id="mission"
          >
            <div className="mx-auto max-w-5xl text-center lg:mx-auto">
              <h2 className="text-pretty text-4xl font-black tracking-tight text-base-content lg:text-8xl">
                I numeri dello stress
              </h2>
              <h4 className="mx-auto max-w-5xl px-2 py-2 text-justify text-xl font-light text-white/[0.8] md:text-center md:text-2xl lg:text-center lg:text-2xl">
                Il problema del burnout è in costante crescita e colpisce sempre
                più aziende, i costi sono veramente elevati e con Welbemo puoi
                ridurli al minimo
              </h4>
            </div>
            <div className="mx-auto mt-16 grid max-w-7xl grid-cols-1 gap-4 px-4 md:grid-cols-2 lg:grid-cols-3 lg:grid-rows-2">
              <div className="group relative col-span-1 row-span-1 flex flex-col items-center justify-center gap-8 overflow-hidden rounded-2xl bg-card p-8 transition-all md:col-span-2 lg:col-span-2">
                <div
                  className="absolute -left-7 top-1/4 h-36 w-36 -translate-y-1/2 rounded-full bg-wb-red opacity-20 blur-xl transition-opacity duration-300 group-hover:opacity-70 lg:h-96 lg:w-96"
                  aria-hidden="true"
                />
                <p className="relative text-center text-8xl font-bold tracking-tighter text-white">
                  &gt;70%
                </p>
                <div className="text-center">
                  <p className="max-w-2xl text-xl font-semibold tracking-tight text-white">
                    Dei lavoratori percepiscono la presenza di almeno un fattore
                    di rischio per la salute, fisica o psicologica, sul luogo di
                    lavoro.
                  </p>
                  <p className="mt-2 text-base/7 text-white/80">
                    <a
                      target="_blank"
                      href="https://www.istat.it/it/files/2021/11/Salute_e_sicurezza_sul_lavoro_-2020_Istat_Eurostat.pdf"
                      className="underline hover:text-white"
                    >
                      Fonte: ISTAT
                    </a>
                  </p>
                </div>
              </div>

              <div className="group relative flex flex-col items-center justify-center gap-8 overflow-hidden rounded-2xl bg-card p-8 transition-all lg:row-span-2">
                <div
                  className="absolute -left-7 top-1/3 h-36 w-36 -translate-y-1/2 rounded-full bg-primary opacity-20 blur-xl transition-opacity duration-300 group-hover:opacity-70 lg:h-72 lg:w-72"
                  aria-hidden="true"
                />
                <p className="relative text-center text-7xl font-bold tracking-tighter text-white lg:text-8xl">
                  79%
                </p>
                <div className="text-center">
                  <p className="text-lg font-semibold tracking-tight text-white">
                    Dei manager è preoccupato per lo stress sul luogo di lavoro
                  </p>
                  <p className="mt-2 text-base/7 text-gray-400">
                    <a
                      target="_blank"
                      href="https://osha.europa.eu/en/publications/calculating-cost-work-related-stress-and-psychosocial-risks"
                      className="underline hover:text-primary"
                    >
                      Fonte: EU-OSHA
                    </a>
                  </p>
                </div>
              </div>

              <div className="group relative col-span-1 flex flex-col items-center justify-center gap-8 overflow-hidden rounded-2xl bg-card p-8 transition-all md:col-span-2 lg:col-span-2">
                <div
                  className="absolute left-1/2 top-1/3 h-36 w-36 -translate-y-1/2 rounded-full bg-wb-purple opacity-20 blur-xl transition-opacity duration-300 group-hover:opacity-70 lg:h-60 lg:w-96"
                  aria-hidden="true"
                />
                <p className="relative text-center text-8xl font-bold tracking-tighter text-base-content">
                  89%
                </p>
                <div className="text-center">
                  <p className="text-xl font-semibold tracking-tight text-base-content ">
                    Dei lavoratori americani ha sperimentato burnout durante
                    ultimo anno
                  </p>
                  <p className="mt-2 text-base/7 text-base-content/70">
                    <a
                      target="_blank"
                      href="https://assets.ctfassets.net/lbgy40h4xfb7/6IIAjfJCG0ipj65SfYIdKy/4cc8fde31574865c3d15fe187b88d89b/Rep-TheBurnoutEpidemic.pdf"
                      className="underline hover:text-primary"
                    >
                      Fonte: Visier
                    </a>
                  </p>
                </div>
              </div>
            </div>
            <div className="mt-5 flex flex-col space-y-1">
              <p className="text-neutral-content/[0.9] mx-auto mt-5 max-w-2xl pb-7 text-xl font-light lg:text-2xl">
                Scopri quanto puoi risparmiare con Welbemo, calcolando il tuo
                ROI tramite il nostro tool
              </p>
              <Link href="/roi_calculator" target="_blank" className="w-full">
                <Button
                  variant={"expandIcon"}
                  size={"lg"}
                  Icon={AiOutlineArrowRight}
                  iconPlacement="right"
                  className="rounded-sm bg-base-content px-6 py-3 text-[1.15rem] font-bold text-background duration-700 lg:px-8 lg:py-[1.4rem] lg:text-[1.2rem]"
                >
                  Prova ora
                </Button>
              </Link>
            </div>
          </motion.div>
          <div className="relative">
            <TeamSection />
            <div className="motion-preset-pulse-sm absolute -right-1/2 bottom-[0%] -z-20 h-[800px] w-[1000px] rotate-[300deg] motion-duration-[5500ms] max-xl:-right-[25%] lg:block xl:-right-[37%]">
              <div className="motion-preset-slide-left-lg h-full w-full rounded-full bg-primary/[0.2] blur-[200px]" />
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="overflow-hidden bg-base-100 py-32"
          >
            <div className="mx-auto max-w-7xl px-6 lg:flex lg:px-8">
              <div className="mx-auto grid max-w-2xl grid-cols-1 gap-x-12 gap-y-16 lg:mx-0 lg:min-w-full lg:max-w-none lg:flex-none lg:gap-y-8">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                  className="lg:col-end-1 lg:w-full lg:max-w-lg lg:pb-8"
                >
                  <h2 className="text-4xl font-black tracking-tight text-base-content lg:text-6xl">
                    Unisciti a noi
                  </h2>
                  <h4 className="mt-6 text-xl/8 font-light text-base-content/80">
                    Vogliamo aiutare le aziende durante la trasformazione
                    sostenibile, portando un ambiente sano e produttivo per
                    tutti
                  </h4>
                  <p className="mt-6 text-base/7 font-medium text-base-content/70">
                    Se credi che il nostro servizio possa aiutarti, entriamo in
                    contatto!
                  </p>
                  <div className="mt-10 flex justify-center">
                    <ContactButton button_text="Contattaci" />
                  </div>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: 0.2 }}
                  className="flex flex-wrap items-start justify-end gap-6 sm:gap-8 lg:contents"
                >
                  <div className="w-0 flex-auto lg:ml-auto lg:w-auto lg:flex-none lg:self-end">
                    <Image
                      width={1152}
                      height={820}
                      alt="Team photo"
                      src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=3270&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                      className="aspect-[7/5] w-[37rem] max-w-none rounded-2xl bg-base-200 object-cover"
                    />
                  </div>
                  <div className="contents lg:col-span-2 lg:col-end-2 lg:ml-auto lg:flex lg:w-[37rem] lg:items-start lg:justify-end lg:gap-x-8">
                    <div className="order-first flex w-64 flex-none justify-end self-end lg:w-auto">
                      <Image
                        width={768}
                        height={604}
                        alt="Team photo"
                        src="https://images.unsplash.com/photo-1605656816944-971cd5c1407f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=768&h=604&q=80"
                        className="aspect-[4/3] w-[24rem] max-w-none flex-none rounded-2xl bg-base-200 object-cover"
                      />
                    </div>
                    <div className="flex w-96 flex-auto justify-end lg:w-auto lg:flex-none">
                      <Image
                        width={1152}
                        height={842}
                        alt="Team photo"
                        src="https://images.unsplash.com/photo-1568992687947-868a62a9f521?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1152&h=842&q=80"
                        className="aspect-[7/5] w-[37rem] max-w-none flex-none rounded-2xl bg-base-200 object-cover"
                      />
                    </div>
                    <div className="hidden sm:block sm:w-0 sm:flex-auto lg:w-auto lg:flex-none">
                      <Image
                        width={768}
                        height={604}
                        alt="Team photo"
                        src="https://images.unsplash.com/photo-1555432782-efda97a5088a?q=80&w=3270&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                        className="aspect-[4/3] w-[24rem] max-w-none rounded-2xl bg-base-200 object-cover"
                      />
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </main>
        <Footer />
      </div>
    </>
  );
}
