"use client";
import { Fade } from "react-awesome-reveal";
import Image from "next/image";
import Link from "next/link";
import { Button } from "../ui/button";

export default function BentoComponent() {
  return (
    <div
      id="platform"
      className="bg-base mb-26 mt-28 w-screen justify-center py-10 pb-0 lg:py-20"
    >
      <div className="mx-auto mb-10 md:max-w-3xl lg:max-w-6xl">
        <Fade cascade damping={0.3} triggerOnce delay={300}>
          <h2 className="px-6 text-[2.6rem] font-bold md:text-7xl lg:text-8xl">
            La&nbsp;
            <span className="text-primary">piattaforma&nbsp;</span>
          </h2>
          <h4 className="mx-auto max-w-4xl px-6 pb-6 text-justify text-xl font-light text-white/[0.8] md:text-center md:text-2xl lg:text-center lg:text-2xl">
            Scopri come il nostro software in cloud, accessibile da qualsiasi
            dispositivo, può aiutare ad analizzare e a migliorare il benessere
            del personale
          </h4>
          <Link target="_blank" href="/contact">
            <Button className="mb-5 rounded-full bg-white text-black hover:bg-secondary lg:py-6 lg:text-xl">
              Richiedi una demo
            </Button>
          </Link>
        </Fade>
      </div>
      <div className="mx-auto mb-28 flex w-full max-w-7xl flex-col px-5 lg:px-10">
        <Fade direction="up" triggerOnce>
          <div className="grid-cols-3 gap-4 md:grid lg:grid">
            <div className="card-black-color mb-5 h-[35rem] rounded-3xl  p-5 shadow-xl md:col-span-3 md:h-[45rem] lg:col-span-2 lg:row-span-2 lg:mb-0 lg:h-auto">
              <Image
                src="/landing/mock_01.png"
                className="h-[32rem] object-scale-down md:h-[45rem] md:object-scale-down lg:h-[47rem]"
                alt="mockup"
                width={1000}
                height={1000}
              />
            </div>
            <div className="card-black-color mb-5 h-96  rounded-3xl shadow-xl md:col-span-1 lg:mb-0">
              <div className="flex h-96 items-center justify-center ">
                <h2 className="text-6xl font-black lg:text-7xl">
                  <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                    Profilo <br /> Utente
                  </span>
                </h2>
              </div>
            </div>
            <div className="card-black-color mb-5 h-96  rounded-3xl shadow-xl md:col-span-2 lg:col-span-1 lg:mb-0">
              <div className="flex h-96 items-center justify-center ">
                <h2 className="text-7xl font-black ">
                  <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                    Diario
                  </span>
                </h2>
              </div>
            </div>

            <div className="card-black-color col-span-2 mb-5 h-96  rounded-3xl p-5 shadow-xl lg:mb-0">
              <div className="flex h-96 flex-col items-center justify-center">
                <h2 className="mb-7 text-6xl font-black lg:text-7xl">
                  <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                    Analytics
                  </span>
                </h2>
              </div>
            </div>
            <div className="card-black-color row-span-2 mb-5 h-96  rounded-3xl p-5 py-0 shadow-xl lg:mb-0 lg:h-auto">
              <h2 className="mb-10 hidden pt-5 leading-none text-secondary lg:block">
                <span className="bg-gradient-to-r  from-emerald-400 to-cyan-400 bg-clip-text text-6xl text-transparent">
                  Chatbot
                </span>
                <br />
                <span className="m-0 py-0 text-lg font-light text-white/[0.9]">
                  In arrivo nel 2025
                </span>
              </h2>
              <Image
                src="/landing/mock_03.png"
                className="mx-auto h-96 object-scale-down align-baseline lg:h-[35rem]"
                alt="mockup"
                width={300}
                height={300}
              />
            </div>
            <div className="card-black-color col-span-2 mb-5 h-96  rounded-3xl p-0 shadow-xl md:col-span-3 md:object-scale-down lg:col-span-2 lg:mb-0">
              <Image
                src="/landing/mock_05.png"
                className="h-96 rounded-3xl object-cover"
                alt="mockup"
                width={1000}
                height={1000}
              />
            </div>
          </div>
        </Fade>
      </div>
    </div>
  );
}
