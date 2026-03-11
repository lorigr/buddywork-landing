"use client";

import { Fade } from "react-awesome-reveal";

export default function WhySection() {
  return (
    <div className="bg-base py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl">
          <Fade cascade damping={0.3} triggerOnce delay={300}>
            <h1 className="px-6 text-6xl font-bold md:text-8xl lg:text-9xl">
              Qualche
              <br />
              <span className="text-primary">numero</span>
            </h1>
            <p className="text-neutral-content px-6 py-6 text-xl font-medium lg:text-2xl">
              Secondo diversi studi il burnout è un fenomeno in crescita tra gli
              operatori sanitari.
            </p>
          </Fade>
        </div>
        <div className="mx-auto mt-16 flex max-w-2xl flex-col gap-8 lg:mx-0 lg:mt-20 lg:max-w-none lg:flex-row lg:items-end">
          <Fade cascade direction="down" damping={0.1} triggerOnce delay={800}>
            <div className="flex flex-col-reverse justify-between gap-x-16 gap-y-8 rounded-2xl bg-gray-50 p-8 sm:w-3/4 sm:max-w-md sm:flex-row-reverse sm:items-end lg:w-72 lg:max-w-none lg:flex-none lg:flex-col lg:items-start">
              <p className="flex-none text-4xl font-bold tracking-tight text-gray-900">
                617.000
              </p>
              <div className="sm:w-80 sm:shrink lg:w-auto lg:flex-none">
                <p className="text-3xl font-semibold tracking-tight text-gray-900">
                  Operatori Sanitari
                </p>
              </div>
            </div>
            <div className="flex flex-col-reverse justify-between gap-x-16 gap-y-8 rounded-2xl bg-primary p-8 sm:flex-row-reverse sm:items-end lg:w-full lg:max-w-sm lg:flex-auto lg:flex-col lg:items-start lg:gap-y-44">
              <p className="flex-none text-6xl font-bold tracking-tight text-white">
                71%
              </p>
              <div className="sm:w-80 sm:shrink lg:w-auto lg:flex-none">
                <p className="text-2xl font-semibold tracking-tight text-white">
                  Dei medici e infermieri ritiene di aver sofferto di burnout
                </p>
              </div>
            </div>
            <div className="flex flex-col-reverse justify-between gap-x-16 gap-y-8 rounded-2xl bg-secondary p-8 sm:w-11/12 sm:max-w-xl sm:flex-row-reverse sm:items-end lg:w-full lg:max-w-none lg:flex-auto lg:flex-col lg:items-start lg:gap-y-28">
              <p className="flex-none text-6xl font-bold tracking-tight text-white">
                53%
              </p>
              <div className="sm:w-80 sm:shrink lg:w-auto lg:flex-none">
                <p className="text-2xl font-semibold tracking-tight text-white">
                  Del personale sanitario ha pensato di licenziarsi
                </p>
              </div>
            </div>
          </Fade>
        </div>
      </div>
    </div>
  );
}
