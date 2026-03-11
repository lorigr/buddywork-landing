"use client";

import FlipWords from "../ui/flip-words";
import BlurredBall from "./BlurredBall";
import { motion } from "framer-motion";
import HeroVideoDialog from "../ui/hero-video-dialog";
import { FADE_DOWN_ANIMATION_VARIANTS } from "@/lib/framer_motion_animations";
import ContactButton from "./ContactButton";
import Image from "next/image";

const getRandomDuration = () => {
  return Math.random() * (4 - 1.5) + 1.5;
};

const FLOATING_ANIMATIONS = Array.from({ length: 8 }, () => ({
  hidden: { opacity: 0, y: -10 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      delay: 3,
      duration: 0.5,
    },
  },
  animate: {
    y: [0, -10, 0],
    transition: {
      duration: getRandomDuration(),
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
  drag: {
    dragElastic: 0.1,
    dragTransition: { bounceStiffness: 300, bounceDamping: 10 },
    whileDrag: { scale: 1.2 },
  },
}));

const getRandomAnimojis = (count: number) => {
  const availableAnimojis = Array.from({ length: 9 }, (_, i) => i + 1);
  const shuffled = availableAnimojis.sort(() => 0.5 - Math.random());
  return shuffled
    .slice(0, 8)
    .map((num) => `/landing/animojis/animoji-${num}.png`);
};

const words = ["analizzare", "migliorare", "monitorare"];
export default function HeroSection() {
  const animojis = getRandomAnimojis(8);

  return (
    <div
      className="hero relative z-10 h-fit min-h-screen w-full overflow-hidden bg-base-100 bg-cover bg-center bg-no-repeat pb-10 lg:pb-10"
      id="hero"
    >
      <div className="z-[-1]">
        <div className="absolute -left-[30%] top-[5%] h-64 w-80 lg:h-[300px] lg:w-[800px]">
          <div className="motion-preset-slide-right-lg h-full w-full rounded-full bg-primary/[0.4] blur-[200px] motion-duration-2000 motion-delay-[2300ms]" />
        </div>
        <div className="absolute -right-1/4 top-[20%] hidden h-[400px] w-[700px] rotate-12 lg:block">
          <div className="motion-preset-slide-left-lg h-full w-full rounded-full bg-primary/[0.3] blur-[200px] motion-duration-1500 motion-delay-[2700ms]" />
        </div>
      </div>
      <div className="hero-content flex-col py-4 pt-16 lg:flex-col lg:pt-32">
        <div className="mx-auto max-w-6xl">
          <motion.div
            initial="hidden"
            animate="show"
            viewport={{ once: true }}
            variants={{
              hidden: {},
              show: {
                transition: {
                  staggerChildren: 0.22,
                  delayChildren: 0.02,
                },
              },
            }}
          >
            <div className="relative mx-auto mt-10 max-w-5xl px-1 py-3 lg:mt-0">
              <div className="motion-preset-fade-lg z-[-1] ease-in-out motion-duration-[1500ms] motion-delay-[2000ms]">
                <motion.img
                  src={animojis[0]}
                  alt="animoji"
                  className="absolute -left-16 top-8 z-[-1] hidden w-16 cursor-grab active:cursor-grabbing lg:block lg:w-24 "
                  variants={FLOATING_ANIMATIONS[0]}
                  animate="animate"
                  drag
                  dragSnapToOrigin
                  whileDrag={{ scale: 1.2 }}
                  dragElastic={0.1}
                  dragTransition={{ bounceStiffness: 300, bounceDamping: 10 }}
                />
                <motion.img
                  src={animojis[1]}
                  alt="animoji"
                  className="absolute -right-10 top-14 z-[-1] hidden w-14 cursor-grab active:cursor-grabbing lg:block lg:w-20 "
                  variants={FLOATING_ANIMATIONS[1]}
                  animate="animate"
                  drag
                  dragSnapToOrigin
                  whileDrag={{ scale: 1.2 }}
                  dragElastic={0.1}
                  dragTransition={{ bounceStiffness: 300, bounceDamping: 10 }}
                />
                <motion.img
                  src={animojis[2]}
                  alt="animoji"
                  className="absolute bottom-0 left-4 z-[-1] hidden w-12 cursor-grab active:cursor-grabbing lg:block lg:w-16 "
                  variants={FLOATING_ANIMATIONS[2]}
                  animate="animate"
                  drag
                  dragSnapToOrigin
                  whileDrag={{ scale: 1.2 }}
                  dragElastic={0.1}
                  dragTransition={{ bounceStiffness: 300, bounceDamping: 10 }}
                />
                <motion.img
                  src={animojis[3]}
                  alt="animoji"
                  className="absolute left-1/2 top-7 z-[-1] w-10 cursor-grab active:cursor-grabbing lg:bottom-12 lg:right-4  lg:w-20 "
                  variants={FLOATING_ANIMATIONS[3]}
                  animate="animate"
                  drag
                  dragSnapToOrigin
                  whileDrag={{ scale: 1.2 }}
                  dragElastic={0.1}
                  dragTransition={{ bounceStiffness: 300, bounceDamping: 10 }}
                />
                <motion.img
                  src={animojis[4]}
                  alt="animoji"
                  className="absolute left-3 top-10 z-[-1] w-9 cursor-grab active:cursor-grabbing lg:left-1/4 lg:top-20 lg:w-16 "
                  variants={FLOATING_ANIMATIONS[4]}
                  animate="animate"
                  drag
                  dragSnapToOrigin
                  whileDrag={{ scale: 1.2 }}
                  dragElastic={0.1}
                  dragTransition={{ bounceStiffness: 300, bounceDamping: 10 }}
                />
                <motion.img
                  src={animojis[5]}
                  alt="animoji"
                  className="lg:w-18 absolute right-7 top-5 z-[-1] w-12 cursor-grab active:cursor-grabbing lg:right-16 lg:top-[90%]"
                  variants={FLOATING_ANIMATIONS[5]}
                  animate="animate"
                  drag
                  dragSnapToOrigin
                  whileDrag={{ scale: 1.2 }}
                  dragElastic={0.1}
                  dragTransition={{ bounceStiffness: 300, bounceDamping: 10 }}
                />
                <motion.img
                  src={animojis[6]}
                  alt="animoji"
                  className="absolute -bottom-12 left-10 z-[-1] w-14 cursor-grab active:cursor-grabbing lg:-bottom-10 lg:left-1/3 lg:w-20"
                  variants={FLOATING_ANIMATIONS[6]}
                  animate="animate"
                  drag
                  dragSnapToOrigin
                  whileDrag={{ scale: 1.2 }}
                  dragElastic={0.1}
                  dragTransition={{ bounceStiffness: 300, bounceDamping: 10 }}
                />
                <motion.img
                  src={animojis[7]}
                  alt="animoji"
                  className="lg:w-18 absolute -bottom-10 right-1/4 z-[-1] w-14 cursor-grab active:cursor-grabbing lg:right-1/4 lg:top-24"
                  variants={FLOATING_ANIMATIONS[7]}
                  animate="animate"
                  drag
                  dragSnapToOrigin
                  whileDrag={{ scale: 1.2 }}
                  dragElastic={0.1}
                  dragTransition={{ bounceStiffness: 300, bounceDamping: 10 }}
                />
              </div>
              <motion.h1
                className="relative z-[1] mx-auto mt-10 max-w-7xl select-none pb-2 text-[2.5rem] font-black leading-none tracking-tight text-white md:text-7xl lg:mt-24 lg:text-[6rem]"
                variants={FADE_DOWN_ANIMATION_VARIANTS}
              >
                Benessere del team <br />
                <span className="text-primary lg:text-base-content">
                  a portata di click
                </span>
              </motion.h1>
            </div>
            <motion.h2
              className="mx-auto mb-4 max-w-2xl pb-4 pt-20 text-[1.3rem] font-light leading-none text-white md:text-2xl  lg:mt-5 lg:pb-6 lg:pt-20 lg:text-[2.3rem]"
              variants={FADE_DOWN_ANIMATION_VARIANTS}
            >
              La piattaforma per{" "}
              <span className="font-black leading-10 text-secondary">
                <FlipWords words={words} />
              </span>
              <br />
              il benessere in azienda
            </motion.h2>
            <motion.div
              className="flex w-full justify-center pt-5 lg:pt-0"
              variants={FADE_DOWN_ANIMATION_VARIANTS}
            >
              <ContactButton button_text="Inizia subito" />
            </motion.div>
            <motion.div
              className="relative z-[-1] px-2 pt-16 md:px-8 lg:px-12 lg:pt-20"
              variants={FADE_DOWN_ANIMATION_VARIANTS}
            >
              <BlurredBall />

              <Image
                src="/landing/admin_image.png"
                alt="hero"
                width={1200}
                height={800}
                className="relative z-[0] h-auto max-w-full rounded-xl shadow-[6px_4px_21px_5px_rgba(87,_204,_153,_0.2)] lg:rounded-3xl"
              />
              {/* <HeroVideoDialog
                className="block"
                animationStyle="from-center"
                videoSrc="https://www.youtube.com/embed/GwNYdyMf7Ps?si=eLNAZGrUw0OMVVcU"
                thumbnailSrc="/landing/admin_image.png"
                thumbnailAlt="Hero Video"
              /> */}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
