"use client";

import { Fade } from "react-awesome-reveal";
import { FaCheckCircle } from "react-icons/fa";
import { IoCloseCircle } from "react-icons/io5";

export default function CompareSection() {
  return (
    <div
      id="perche"
      className="bg-base mb-20 w-screen justify-center py-10 lg:py-20"
    >
      <div className="mx-auto md:max-w-md lg:max-w-2xl">
        <Fade cascade damping={0.3} triggerOnce delay={300}>
          <h1 className="px-6 text-6xl font-bold md:text-8xl lg:text-9xl">
            I nostri
            <br />
            <span className="text-primary">vantaggi</span>
          </h1>
          <p className="text-neutral-content px-6 py-6 text-xl font-medium lg:text-2xl">
            Ecco quali vantaggi ha l&apos;utilizzo di Welbemo rispetto ad
            un&apos;analisi specializzata
          </p>
        </Fade>
      </div>
      <Fade cascade damping={0.1} triggerOnce delay={800}>
        <div className="mx-auto mt-10 flex flex-col md:max-w-screen-md lg:mt-20 lg:max-w-screen-xl lg:flex-row">
          <div className="card rounded-box mx-4 grid h-fit flex-grow place-items-center bg-base-300/40 py-10 backdrop-blur-xl">
            <div className="flex flex-col space-y-5">
              <h1 className="text-4xl font-bold lg:text-5xl">Welbemo</h1>
              <div className="flex flex-row">
                <FaCheckCircle className="font-xl mt-1 align-bottom text-primary" />
                <span className="text-alert px-4 align-top font-sans text-xl font-medium text-primary">
                  Report personalizzato
                </span>
              </div>
              <div className="flex flex-row">
                <FaCheckCircle className="font-xl mt-1 align-bottom text-primary" />
                <span className="text-alert px-4 align-top font-sans text-xl font-medium text-primary">
                  Consigli su misura
                </span>
              </div>
              <div className="flex flex-row">
                <FaCheckCircle className="font-xl mt-1 align-bottom text-primary" />
                <span className="text-alert px-4 align-top font-sans text-xl font-medium text-primary">
                  Analisi in tempo reale
                </span>
              </div>
              <div className="flex flex-row">
                <FaCheckCircle className="font-xl mt-1 align-bottom text-primary" />
                <span className="text-alert px-4 align-top font-sans text-xl font-medium text-primary">
                  Welby personale 24/7
                </span>
              </div>
            </div>
          </div>
          <div className="divider lg:divider-horizontal">VS</div>
          <div className="card rounded-box mx-4 grid h-fit flex-grow place-items-center bg-base-300/40 py-10 backdrop-blur-xl">
            <div className="flex flex-col space-y-5">
              <h1 className="text-4xl font-bold lg:text-5xl">Analisi</h1>
              <div className="flex flex-row">
                <IoCloseCircle className="font-xl text-warning mt-1 align-bottom" />
                <span className="text-alert text-warning px-4 align-top font-sans text-xl font-medium">
                  Nessuna valutazione
                </span>
              </div>
              <div className="flex flex-row">
                <IoCloseCircle className="font-xl text-warning mt-1 align-bottom" />
                <span className="text-alert text-warning px-4 align-top font-sans text-xl font-medium">
                  Nessun consiglio
                </span>
              </div>
              <div className="flex flex-row">
                <IoCloseCircle className="font-xl text-warning mt-1 align-bottom" />
                <span className="text-alert text-warning px-4 align-top font-sans text-xl font-medium">
                  Analisi statica
                </span>
              </div>
              <div className="flex flex-row">
                <IoCloseCircle className="font-xl text-warning mt-1 align-bottom" />
                <span className="text-alert text-warning px-4 align-top font-sans text-xl font-medium">
                  Nessun supporto
                </span>
              </div>
            </div>
          </div>
        </div>
      </Fade>
    </div>
  );
}
