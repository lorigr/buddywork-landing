// app/banner.js
"use client";
import { useEffect, useState } from "react";
import { usePostHog } from "posthog-js/react";
import Link from "next/link";
import { Transition } from "@headlessui/react";

export function cookieConsentGiven() {
  if (!localStorage.getItem("cookie_consent")) {
    return "undecided";
  } else {
    return localStorage.getItem("cookie_consent");
  }
}

export default function Banner() {
  const [consentGiven, setConsentGiven] = useState("");
  const [show, setShow] = useState(false);
  const posthog = usePostHog();

  useEffect(() => {
    // We want this to only run once the client loads
    // or else it causes a hydration error
    const consent = cookieConsentGiven() ?? "undecided";
    setConsentGiven(consent);

    setTimeout(() => {
      setShow(true);
    }, 4000);
  }, []);

  useEffect(() => {
    if (consentGiven !== "") {
      posthog.set_config({
        persistence: consentGiven === "yes" ? "localStorage+cookie" : "memory",
      });
    }
  }, [consentGiven]);

  const handleAcceptCookies = () => {
    localStorage.setItem("cookie_consent", "yes");
    setConsentGiven("yes");
  };

  const handleDeclineCookies = () => {
    localStorage.setItem("cookie_consent", "no");
    setConsentGiven("no");
  };

  return (
    <Transition
      show={consentGiven === "undecided" && show}
      enter="transition-opacity duration-500"
      enterFrom="opacity-0"
      enterTo="opacity-100"
      leave="transition-opacity duration-500"
      leaveFrom="opacity-100"
      leaveTo="opacity-0"
    >
      <section className="card-black-color fixed bottom-4 left-4 z-50 mx-auto mr-3 flex max-w-lg flex-col rounded-2xl border border-primary p-4 text-left shadow-lg backdrop-blur-xl">
        <h2 className="font-semibold text-white">
          🍪 &nbsp;
          <span className="max-w-3xl bg-gradient-to-r from-primary to-secondary bg-clip-text font-bold text-transparent">
            Cookie Policy
          </span>
        </h2>

        <p className="mt-4 text-sm text-white">
          Installiamo e utilizziamo i{" "}
          <span className="font-bold text-primary">cookie tecnici</span> e di{" "}
          <span className="font-bold text-primary">profilazione</span> anche di
          terze parti, per personalizzare i contenuti e gli annunci destinati
          agli utenti e analizzare il traffico dati. A tal proposito, per
          offrirti un servizio migliore necessitiamo del tuo{" "}
          <span className="font-bold text-primary">consenso</span>. Per maggiori
          informazioni consulta la nostra{" "}
          <Link
            href="/cookies"
            target="_blank"
            className="text-primary underline"
          >
            cookie policy
          </Link>
          .{" "}
        </p>

        <div className="mt-4 flex shrink-0 items-center justify-between gap-x-4">
          <button
            onClick={handleDeclineCookies}
            className="text-xs text-white/[0.8] underline transition-colors duration-300 focus:outline-none"
          >
            Usa solo i cookie necessari
          </button>

          <button
            onClick={handleAcceptCookies}
            className="rounded-lg bg-primary px-4 py-2.5 text-xs font-medium text-white transition-colors duration-300 hover:bg-secondary focus:outline-none"
          >
            Acconsento
          </button>
        </div>
      </section>
    </Transition>
  );
}
