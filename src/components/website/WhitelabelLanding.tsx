"use client";
import { FADE_DOWN_ANIMATION_VARIANTS } from "@/lib/framer_motion_animations";
import { motion } from "framer-motion";
import Link from "next/link";
import React from "react";
import { FiChevronRight } from "react-icons/fi";
import Image from "next/image";

export default function WhitelabelLanding() {
  const whitelabelName = process.env.NEXT_PUBLIC_WHITELABEL_NAME || "Welbemo";
  const whitelabelSlogan =
    process.env.NEXT_PUBLIC_WHITELABEL_SLOGAN || "Your Mental Health Platform";
  const whitelabelIconPath =
    process.env.NEXT_PUBLIC_WHITELABEL_ICON_PATH || "/apple_icon.png";

  return (
    <div
      className="hero z-10 flex h-screen w-full items-center justify-center bg-base-100 bg-cover bg-center bg-no-repeat px-6"
      id="hero"
    >
      <div className="hero-content flex-col lg:flex-col">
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
                  delayChildren: 0.1,
                },
              },
            }}
          >
            <motion.div>
              <Image
                src={whitelabelIconPath}
                alt="logo"
                width={100}
                height={100}
                className="mx-auto"
              />
            </motion.div>
            <motion.h1
              className="mx-auto mt-10 max-w-7xl py-6 pb-2 text-[3.2rem] font-extrabold leading-none text-white md:text-7xl lg:text-[7rem] "
              variants={FADE_DOWN_ANIMATION_VARIANTS}
            >
              {whitelabelName}
            </motion.h1>
            <motion.h2
              className="mx-auto mb-4 max-w-2xl pb-8 pt-1 text-xl font-light  text-white md:text-3xl lg:mt-5 lg:text-[2.4rem]"
              variants={FADE_DOWN_ANIMATION_VARIANTS}
            >
              {whitelabelSlogan}
            </motion.h2>
            <motion.div variants={FADE_DOWN_ANIMATION_VARIANTS}>
              <div className="flex w-full justify-center pt-4">
                <Link
                  className="flex h-fit w-fit cursor-pointer items-center justify-center gap-[6px] rounded-full bg-white  stroke-black px-4 py-3 pl-[24px] pr-[16px]  text-[16px] font-semibold leading-[20.83px] text-slate-900 transition-all  visited:text-slate-900 hover:bg-primary hover:stroke-white hover:text-primary hover:text-white sm:px-8 sm:py-4 sm:!pl-8 sm:!pr-6 sm:text-[19px]  sm:leading-[25px] min-[1024px]:py-[16px] min-[1024px]:pl-[32px] min-[1024px]:pr-[24px] min-[1024px]:text-[19px] min-[1024px]:leading-[24.74px]"
                  href="/client"
                >
                  Login
                  <FiChevronRight />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
