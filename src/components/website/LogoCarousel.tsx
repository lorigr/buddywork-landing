"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function LogoCarousel() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkIfMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkIfMobile();
    window.addEventListener("resize", checkIfMobile);

    return () => {
      window.removeEventListener("resize", checkIfMobile);
    };
  }, []);

  const logos = [
    {
      src: "/companies/logo_la_stampa.png",
      alt: "la stampa",
      link: "https://www.lastampa.it/cuneo/2025/03/01/news/come_stanno_davvero_i_lavoratori_la_risposta_grazie_a_una_startup-15029939/",
      className: "col-span-1",
    },
    {
      src: "/companies/logo_2i3t.png",
      alt: "incubatore 2i3t",
      link: "https://2i3t.it/welbemo-nuova-incubata/",
      className: "col-span-1",
    },
    {
      src: "/companies/logo_spinoff.png",
      alt: "spinoff universitario Università di Torino",
      link: "https://www.unito.it/ricerca-e-innovazione/trasferimento-tecnologico-e-della-conoscenza/elenco-spin",
      className: "col-span-1",
    },
    {
      src: "/companies/logo_confindustria.png",
      alt: "Confindustria Cuneo",
      link: "https://www.confindustriacuneo.it/",
      className: "col-span-1 mb-1",
      label: "Associati a",
    },
  ];

  return (
    <div className="bg-base-100 py-3 pb-20 lg:pb-40">
      <div className="mx-auto max-w-5xl px-4 lg:px-6">
        {isMobile ? (
          <div className="overflow-hidden">
            <div className="infinite-scroll-wrapper flex">
              <div className="animate-logo-scroll flex space-x-12">
                {logos.map((logo, index) => (
                  <div
                    key={`original-${index}`}
                    className="flex w-[140px] min-w-[140px] flex-col items-center justify-center"
                  >
                    {logo.label && (
                      <span className="mb-2 text-xs text-base-content/70">
                        {logo.label}
                      </span>
                    )}
                    <Link
                      href={logo.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${logo.className} group flex h-16 w-full items-center justify-center rounded-lg p-1`}
                    >
                      <Image
                        src={logo.src}
                        alt={logo.alt}
                        width={150}
                        height={150}
                        className="h-auto max-h-12 w-auto object-contain opacity-60 transition-all hover:opacity-90"
                      />
                    </Link>
                  </div>
                ))}
                {logos.map((logo, index) => (
                  <div
                    key={`duplicate-${index}`}
                    className="flex w-[140px] min-w-[140px] flex-col items-center justify-center"
                  >
                    {logo.label && (
                      <span className="mb-2 text-xs text-base-content/70">
                        {logo.label}
                      </span>
                    )}
                    <Link
                      href={logo.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${logo.className} group flex h-16 w-full items-center justify-center rounded-lg p-1`}
                    >
                      <Image
                        src={logo.src}
                        alt={logo.alt}
                        width={150}
                        height={150}
                        className="h-auto max-h-12 w-auto object-contain opacity-60 transition-all hover:opacity-90"
                      />
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="motion-preset-blur-up-lg mx-auto grid grid-cols-4 items-end gap-8 space-x-8">
            {logos.map((logo, index) => (
              <div key={index} className="flex flex-col items-center">
                {logo.label && (
                  <span className="mb-0 text-xs text-base-content/70">
                    {logo.label}
                  </span>
                )}
                <Link
                  href={logo.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${logo.className} group flex items-center justify-center rounded-lg p-1 transition-transform duration-300 ease-in-out hover:scale-105`}
                >
                  <Image
                    src={logo.src}
                    alt={logo.alt}
                    width={150}
                    height={150}
                    className="h-auto max-h-14 w-auto object-contain opacity-60 transition-all hover:opacity-90"
                  />
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
