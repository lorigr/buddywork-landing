"use client";
import { Fade, Zoom } from "react-awesome-reveal";

export default function IntroSection() {
  return (
    <div className="bg-base w-screen justify-center py-20 lg:py-60" id="about">
      <section>
        <div className="bg-base container mx-auto max-w-7xl p-2 sm:p-6 lg:p-8">
          <div className="flex max-w-full flex-wrap">
            <div className="w-full px-8 lg:w-1/2">
              <div className="mb-12 pb-12 lg:mb-0 lg:border-b-0 lg:pb-0">
                <Fade cascade damping={0.3} triggerOnce delay={300}>
                  <h2 className="px-6 text-6xl font-bold md:text-6xl lg:text-8xl">
                    Aiutiamo chi &nbsp;
                    <span className="text-primary">aiuta</span>
                  </h2>
                  <p className="text-neutral-content py-6 text-xl font-medium lg:text-2xl">
                    L&apos;obiettivo di Welbemo è quello di aiutare gli
                    operatori sanitari, fornendo loro una web app semplice e
                    intuitiva per gestire al meglio il proprio benessere
                    psicofisico.
                  </p>
                </Fade>
              </div>
            </div>
            <div className="w-full px-2 lg:w-1/2 lg:px-8">
              <ul className="space-y-12 md:mx-auto lg:ml-9">
                <Zoom cascade damping={0.1} triggerOnce delay={800}>
                  <li className="-mx-4 flex flex-row md:mx-auto md:justify-center">
                    <div className="px-4">
                      <span className="font-heading mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-base-200 text-2xl font-bold text-primary">
                        &nbsp;
                      </span>
                    </div>
                    <div className="float-left flex flex-col px-4">
                      <h3 className="my-4 text-left text-3xl font-semibold lg:text-5xl">
                        {" "}
                        Medici
                      </h3>
                      <p className="text-left text-lg leading-loose lg:text-xl">
                        Camici grigi, specializzandi e specialisti
                      </p>
                    </div>
                  </li>
                  <li className="-mx-4 flex flex-row md:mx-auto md:justify-center">
                    <div className="px-4">
                      <span className="font-heading mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-base-200 text-2xl font-bold text-primary">
                        &nbsp;
                      </span>
                    </div>
                    <div className="float-left flex flex-col px-4">
                      <h3 className="my-4 text-left text-3xl font-semibold lg:text-5xl">
                        {" "}
                        Infermieri
                      </h3>
                      <p className="text-left text-lg leading-loose lg:text-xl">
                        Infermieri, infermieri pediatrici, studenti
                      </p>
                    </div>
                  </li>
                  <li className="-mx-4 flex flex-row md:mx-auto md:justify-center">
                    <div className="px-4">
                      <span className="font-heading mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-base-200 text-2xl font-bold text-primary">
                        &nbsp;
                      </span>
                    </div>
                    <div className="float-left flex flex-col px-4">
                      <h3 className="my-4 text-left text-left text-3xl font-semibold lg:text-5xl">
                        {" "}
                        Professionisti Sanitari
                      </h3>
                      <p className="text-left text-lg leading-loose lg:text-xl">
                        Logopedisti, fisioterapisti, psicologi, dietisti…
                      </p>
                    </div>
                  </li>
                </Zoom>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
