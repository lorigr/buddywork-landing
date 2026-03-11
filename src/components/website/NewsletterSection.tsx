"use client";

import { newsletterSubmit } from "@/fetch/userSend";
import posthog from "posthog-js";
import { useState } from "react";
import { Fade } from "react-awesome-reveal";
import { toast } from "sonner";

export default function NewsletterSection() {
  const [email, setEmail] = useState("");

  const handleSubmit = async (e: { preventDefault: () => void }) => {
    e.preventDefault();
    newsletterSubmit(email).then((res) => {
      if (res?.status === 400) {
        toast.error("Email già registrata");
      }
      if (res?.status === 200) {
        posthog.capture("newsletter_subscribed", { email });
        toast.success("Grazie per esserti iscritto alla newsletter!");
      }
    });
  };

  const handleChange = (e: { target: { name: any; value: any } }) => {
    const { name, value } = e.target;
    setEmail(value);
  };

  return (
    <div className="bg-transparent">
      <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="relative isolate overflow-hidden bg-transparent px-6 py-24 sm:rounded-3xl sm:px-24 xl:py-32">
          <Fade cascade direction="up" triggerOnce damping={0.3}>
            <h2 className="mx-auto max-w-2xl text-center text-5xl font-bold tracking-tight text-white sm:text-6xl">
              Iscriviti alla&nbsp;
              <span className="text-primary">newsletter&nbsp;</span>
            </h2>
            <p className="text-neutral-content mx-auto max-w-2xl py-6 pb-0 text-xl font-light lg:text-2xl">
              Ricevi tutte le novità in anteprima, puoi essere selezionato tra
              gli early-adopters e ricevere features esclusive gratuitamente
            </p>
            <form
              onSubmit={handleSubmit}
              className="mx-auto mt-10 flex max-w-md gap-x-4"
            >
              <label htmlFor="email-address" className="sr-only">
                Email
              </label>
              <input
                id="email-address"
                name="email"
                type="email"
                autoComplete="email"
                required
                onChange={handleChange}
                value={email}
                className="min-w-0 flex-auto rounded-md border-0 bg-base-content/5 px-3.5 py-2 text-white shadow-sm ring-1 ring-inset ring-base-content/10 focus:ring-2 focus:ring-inset focus:ring-base-content sm:text-sm sm:leading-6"
                placeholder="Email"
              />
              <button
                type="submit"
                className="flex-none rounded-md bg-base-content px-3.5 py-2.5 text-sm font-semibold text-gray-900 shadow-sm hover:bg-gray-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-base-content"
              >
                Iscriviti
              </button>
            </form>
          </Fade>
          <svg
            viewBox="0 0 1024 1024"
            className="absolute left-1/2 top-1/2 -z-10 h-[64rem] w-[64rem] -translate-x-1/2"
            aria-hidden="true"
          >
            <circle
              cx={512}
              cy={512}
              r={512}
              fill="url(#759c1415-0410-454c-8f7c-9a820de03641)"
              fillOpacity="0.7"
            />
            <defs>
              <radialGradient
                id="759c1415-0410-454c-8f7c-9a820de03641"
                cx={0}
                cy={0}
                r={1}
                gradientUnits="userSpaceOnUse"
                gradientTransform="translate(512 512) rotate(90) scale(512)"
              >
                <stop stopColor="#3acbac" />
                <stop offset={1} stopColor="#0aa6a1" stopOpacity={0} />
              </radialGradient>
            </defs>
          </svg>
        </div>
      </div>
    </div>
  );
}
