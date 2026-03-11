"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { FADE_DOWN_ANIMATION_VARIANTS } from "@/lib/framer_motion_animations";
import ContactButton from "./ContactButton";

export default function PresentationSection() {
  return (
    <div
      id="contact_us"
      className="hero relative z-30 h-fit min-h-screen bg-base-100 backdrop-blur-xl md:pb-44 lg:pb-60 "
    >
      <div className="motion-preset-pulse-sm absolute -right-1/2 top-[5%] -z-20 h-[800px] w-[1000px] rotate-[300deg] motion-duration-[5500ms] max-xl:-right-[25%] lg:block xl:-right-[37%]">
        <div className="motion-preset-slide-left-lg h-full w-full rounded-full bg-primary/[0.2] blur-[200px]" />
      </div>
      <div className="hero-content z-[-1] flex-col p-4 pt-24 md:pt-36 lg:flex-col lg:pt-44">
        <div className="mx-auto md:max-w-lg lg:max-w-7xl">
          <motion.div
            initial="hidden"
            whileInView="show"
            className="z-[-1] mx-auto md:max-w-lg lg:max-w-7xl"
            viewport={{ once: true }}
            variants={{
              hidden: {},
              show: {
                transition: {
                  staggerChildren: 0.22,
                  delayChildren: 0.7, // 500ms (0.5) + original 200ms (0.2) = 700ms (0.7)
                },
              },
            }}
          >
            <motion.div
              className="relative z-[-1] mx-auto w-full pb-6"
              variants={FADE_DOWN_ANIMATION_VARIANTS}
            >
              <div className="relative mx-auto h-9 w-9 hover:motion-preset-confetti md:h-12 md:w-12 lg:h-14 lg:w-14">
                <Image
                  src="/logo.svg"
                  className="w-full"
                  alt="logo"
                  width={200}
                  height={200}
                />
                <div className="motion-preset-pulse absolute -right-1 -top-1 h-3 w-3 rounded-full bg-red-400 motion-duration-1500 lg:-right-2 lg:-top-2 lg:h-5 lg:w-5" />
              </div>
            </motion.div>
            <motion.h2
              className="z-[-1] px-6 text-5xl font-black leading-none tracking-tight tracking-tight md:text-7xl lg:text-7xl"
              variants={FADE_DOWN_ANIMATION_VARIANTS}
            >
              Entra nel futuro
            </motion.h2>
            <motion.h4
              className="text-neutral-content/[0.9] mx-auto mt-5 max-w-2xl pb-10 text-xl font-light lg:text-2xl"
              variants={FADE_DOWN_ANIMATION_VARIANTS}
            >
              Scopri come il nostro servizio può aiutarti a gestire il benessere
              dei lavoratori e migliorare la produttività aziendale
            </motion.h4>

            <motion.div
              className="flex w-full justify-center pt-0"
              variants={FADE_DOWN_ANIMATION_VARIANTS}
            >
              <ContactButton button_text="Richiedi una demo" />
            </motion.div>
            <motion.div
              className="mx-auto w-full"
              variants={FADE_DOWN_ANIMATION_VARIANTS}
            >
              <Image
                src="/landing/cool_mock.png"
                className="mx-auto mt-2 aspect-auto max-h-[22rem] w-auto md:max-h-[27rem] lg:mt-7 lg:h-2/3 lg:max-h-[32rem] lg:px-6"
                alt="mockup"
                width={900}
                height={900}
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
