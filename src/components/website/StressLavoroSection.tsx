"use client";

import { Fade } from "react-awesome-reveal";
import Image from "next/image";
import { GrUserManager } from "react-icons/gr";
import { MdPriorityHigh } from "react-icons/md";
import { GiFinishLine } from "react-icons/gi";

const features = [
  {
    name: "Analisi approfondita dei rischi psicosociali e del benessere psicologico",
    icon: GrUserManager,
  },
  {
    name: "Strumenti per la gestione delle priorità emerse",
    icon: MdPriorityHigh,
  },
  {
    name: "Supporto continuo per garantire il raggiungimento degli obiettivi",
    icon: GiFinishLine,
  },
];

export function svgBullet() {
  return (
    <div className="absolute left-1 top-1 h-8 w-8 align-middle text-primary">
      <svg
        width="25"
        height="25"
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {" "}
        <g clipPath="url(#clip0_221_10)">
          {" "}
          <path
            d="M0 0H100C155.228 0 200 44.7715 200 100V200H100C44.7715 200 0 155.228 0 100V0Z"
            fill="url(#paint0_linear_221_10)"
          />{" "}
        </g>{" "}
        <defs>
          {" "}
          <linearGradient
            id="paint0_linear_221_10"
            x1="100"
            y1="0"
            x2="100"
            y2="200"
            gradientUnits="userSpaceOnUse"
          >
            {" "}
            <stop stopColor="#3abe85" /> <stop offset="1" stopColor="#85f39a" />{" "}
          </linearGradient>{" "}
          <clipPath id="clip0_221_10">
            {" "}
            <rect width="200" height="200" fill="white" />{" "}
          </clipPath>{" "}
        </defs>{" "}
      </svg>
    </div>
  );
}

export default function Example() {
  return (
    <div
      id="valutazione"
      className="bg-base mb-26 mt-36 w-screen justify-center py-10 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Fade cascade damping={0.3} triggerOnce delay={300}>
          <div className="mx-auto mb-10 md:max-w-3xl lg:max-w-6xl">
            <h2 className="px-2 pb-3  text-[2.3rem] font-bold leading-9 md:text-7xl lg:text-8xl">
              Valutazione&nbsp;
              <span className="text-primary">
                stress <br /> lavoro-correlato&nbsp;
              </span>
            </h2>
          </div>
          <div className="mx-auto mt-5 grid max-w-4xl grid-cols-1 gap-x-8 gap-y-16 sm:gap-y-20 lg:mx-0 lg:max-w-none lg:grid-cols-2">
            <div className="card-black-color rounded-3xl lg:ml-auto lg:pl-4 lg:pt-4">
              <div className=" px-6 py-4 lg:max-w-lg">
                <h4 className="mt-6 text-left text-xl font-semibold leading-8 text-white lg:text-2xl">
                  Il nostro tool per la valutazione del{" "}
                  <span className="text-secondary">
                    rischio stress lavoro-correlato
                  </span>{" "}
                  ti permette di adempiere agli{" "}
                  <span className="text-secondary">obblighi di legge</span> in
                  modo semplice e veloce. Inoltre avrai accesso a:
                </h4>
                <dl className="mt-10 max-w-xl space-y-8 text-base leading-7 text-white lg:max-w-none">
                  {features.map((feature) => (
                    <div key={feature.name} className="relative pl-9">
                      <dt className="pl-3 text-left text-xl font-medium text-white lg:text-2xl">
                        {/* <feature.icon
                        aria-hidden="true"
                        
                      /> */}
                        {svgBullet()}
                        {feature.name}
                      </dt>{" "}
                    </div>
                  ))}
                </dl>
              </div>
            </div>
            <div className="flex items-start justify-end lg:order-first">
              <Image
                src="/landing/stress_lavoro.png"
                alt="Stress Management"
                width={2432}
                height={1442}
                className="w-[48rem] max-w-none rounded-xl sm:w-[57rem]"
              />
            </div>
          </div>
        </Fade>
      </div>
    </div>
  );
}
