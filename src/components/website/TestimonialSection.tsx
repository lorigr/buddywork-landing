"use client";

import { Fade } from "react-awesome-reveal";

const testimonials = [
  {
    text: "La nostra è una professione in cui non sempre vengono riconosciuti lo stress e il disagio, un sistema del genere ci aiuterebbe molto",
  },
  {
    text: "Welbemo sarebbe molto utile in un ambiente come il nostro, per farci sentire più ascoltati e meno soli",
  },
  {
    text: "Sarebbe bellissimo avere un aiuto virtuale a portata di mano, in modo che mi aiuti a rendermi conto di come sto e mi dia consigli",
  },
  // {
  //   text: "È stato difficile uscire da quello che credo sia stato burnout nella mia precedente specializzazione"
  // }
];
export default function TestimonialSection() {
  return (
    <div
      id="testimonials"
      className="bg-base mb-10 mt-20 w-screen justify-center py-10 lg:py-20"
    >
      <div className="mx-auto md:max-w-md lg:max-w-2xl">
        <Fade cascade damping={0.3} triggerOnce delay={300}>
          <h1 className="px-6 text-6xl font-bold md:text-8xl lg:text-9xl">
            Dicono di &nbsp;
            <span className="text-primary">noi</span>
          </h1>
          <p className="text-neutral-content px-6 py-6 text-xl font-medium lg:text-2xl">
            Ecco ciò che pensano alcuni operatori sanitari che si sono detti
            interessati al progetto
          </p>
        </Fade>
      </div>
      <div className="flex-between mb-20 flex w-full flex-col items-center justify-center gap-4 space-x-2 p-8 md:mb-0 md:flex-row lg:mb-32">
        <Fade cascade damping={0.3} triggerOnce delay={300}>
          {testimonials.map((t) => (
            <div
              key={t.text}
              className="h-44 w-72 rounded-xl bg-base-200 p-4 align-middle"
            >
              <p className="align-middle text-white lg:text-xl">
                <span className="text-lg font-bold text-primary"> “ </span>
                {t.text}
                <span className="text-lg font-bold text-primary"> ” </span>
              </p>
              <div className="mt-4 flex items-center">
                {/* <div className="flex flex-col justify-between">
                  <span className="text-md font-semibold text-primary">
                    {t.name}
                  </span>
                  <span className="text-neutral-base flex items-center text-sm">
                    {t.job}
                  </span>
                </div> */}
              </div>
            </div>
          ))}
        </Fade>
      </div>
    </div>
  );
}
