"use client";

import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useState, useEffect, SetStateAction } from "react";
import { Fade } from "react-awesome-reveal";
import { Card } from "@/components/ui/card";
import { toast } from "sonner";
import { newsletterSubmit, sendResultsEmail } from "@/fetch/userSend";
import Link from "next/link";
import posthog from "posthog-js";
import NavbarSection from "@/components/website/NavbarSection";
import Footer from "@/components/website/FooterSection";
import ContactButton from "@/components/website/ContactButton";

export default function RoiCalculator() {
  const SPAM_EMAILS = [
    "freesourcecodes.com",
    "mailinator.com",
    "temp-mail.org",
    "tohru.org",
    "spamavert.com",
  ];
  const [absenceRate, setAbsenceRate] = useState([30]);
  const [numberOfWorkers, setNumberOfWorkers] = useState([100]);
  const [mediumCost, setMediumCost] = useState([5800]);
  const [email, setEmail] = useState("");
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [acceptedMarketing, setAcceptedMarketing] = useState(false);

  const [absenceCost, setAbsenceCost] = useState(0);
  const [presenteismCost, setPresenteismCost] = useState(0);
  const [turnoverCost, setTurnoverCost] = useState(0);

  const [locked, setLocked] = useState(true);

  useEffect(() => {
    computeScores();
  }, [absenceRate, numberOfWorkers, mediumCost]);

  const computeScores = () => {
    const absenceCost = (absenceRate[0] / 100) * 608 * numberOfWorkers[0];
    const presenteismCost = 605 * numberOfWorkers[0];
    const turnoverCost = 0.2 * mediumCost[0] * numberOfWorkers[0];
    setAbsenceCost(absenceCost);
    setPresenteismCost(presenteismCost);
    setTurnoverCost(turnoverCost);
  };

  const handleUnlock = () => {
    if (SPAM_EMAILS.some((spam) => email.includes(spam))) {
      toast.warning(
        "Email rilevata come spam, prova ad inserire un altro indirizzo",
      );
      setEmail("");
      return;
    }
    if (!acceptedTerms) {
      toast.warning("Devi accettare i Termini e Condizioni");
      return;
    }

    // Used to unlock the calculator
    if (email === "smonasterolo2@gmail.com" || email === "lorigr99@gmail.com") {
      toast.success("Ti abbiamo inviato una mail 😊");
      setLocked(false);
      return;
    }

    if (email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      // Remove the spaces from the email
      const email_to_save = email.trim();

      // make an object with the results
      const results = {
        absenceCost: Math.round(absenceCost),
        presenteismCost: Math.round(presenteismCost),
        turnoverCost: Math.round(turnoverCost),
      };

      sendResultsEmail(email_to_save, results).then((res) => {
        if (res?.status === 200) {
          toast.success("Ti abbiamo inviato una mail 😊");
          setLocked(false);
        } else {
          toast.error("Errore nell'invio dell'email");
        }
      });
    }
    if (acceptedMarketing) {
      newsletterSubmit(email).then((res) => {
        if (res?.status === 200) {
          posthog.capture("newsletter_subscribed", { email });
        }
      });
    }
  };

  return (
    <>
      <div className="mt-20 min-h-screen overflow-x-hidden px-0 py-6 sm:py-10">
        <NavbarSection />
        <div className="px-3">
          <div className="absolute -left-[30%] top-[5%] z-[-1] h-64 w-80 lg:h-[300px] lg:w-[800px]">
            <div className="motion-preset-slide-right-lg h-full w-full rounded-full bg-primary/[0.4] blur-[200px] motion-duration-2000 motion-delay-[2300ms]" />
          </div>
          <div className="absolute -right-[35%] bottom-[20%] z-[-1] hidden h-[400px] w-[700px] rotate-12 lg:block">
            <div className="motion-preset-slide-left-lg h-full w-full rounded-full bg-primary/[0.3] blur-[200px] motion-duration-1500 motion-delay-[2700ms]" />
          </div>
          <div className="mx-auto max-w-7xl pb-4 ">
            <Fade cascade damping={0.3} triggerOnce delay={300}>
              <h2 className="text-center text-5xl font-bold text-base-content md:text-6xl lg:text-8xl">
                Calcolatore ROI
              </h2>
              <h4 className="mx-auto max-w-5xl px-2 py-2 text-justify text-xl font-light text-white/[0.8] md:text-center md:text-2xl lg:text-center lg:text-2xl">
                Scopri quanto costa lo stress e il burnout in azienda
              </h4>
            </Fade>
          </div>
          <div className="mx-auto flex max-w-7xl flex-col justify-center py-7 sm:gap-10 sm:py-8 lg:py-10 lg:pt-10">
            <Fade cascade direction="up" damping={0.1} triggerOnce delay={300}>
              <div className="space-y-6 sm:space-y-8">
                <div>
                  <Label className="mb-2 block text-2xl font-bold uppercase tracking-tight text-primary md:text-3xl lg:text-4xl">
                    Percentuale assenze{" "}
                    <span className="ml-2 text-xl text-base-content md:text-3xl lg:text-5xl">
                      {absenceRate}
                    </span>
                    <span className="md:text-md ml-2 text-sm text-base-content lg:text-xl">
                      %
                    </span>
                  </Label>
                  <p className="mb-4 text-lg font-medium text-base-content/80 md:text-xl lg:text-2xl">
                    Numero di giorni di assenza causati da stress, burnout e
                    malattie correlate
                  </p>

                  <Slider
                    defaultValue={absenceRate}
                    max={100}
                    min={0}
                    step={1}
                    className="w-full"
                    onValueChange={(value: number[]) => setAbsenceRate(value)}
                  />
                </div>

                <div>
                  <Label className="mb-2 block text-2xl font-bold uppercase tracking-tight text-primary md:text-3xl lg:text-4xl">
                    Numero di lavoratori{" "}
                    <span className="ml-2 text-xl text-base-content md:text-3xl lg:text-5xl">
                      {numberOfWorkers}
                    </span>
                  </Label>
                  <p className="mb-4 text-lg font-medium text-base-content/80 md:text-xl lg:text-2xl ">
                    Quanti lavoratori ha la tua azienda
                  </p>

                  <Slider
                    defaultValue={numberOfWorkers}
                    max={2000}
                    min={1}
                    step={1}
                    className="w-full"
                    onValueChange={(value: number[]) =>
                      setNumberOfWorkers(value)
                    }
                  />
                </div>

                <div>
                  <Label className="mb-2 block text-2xl font-bold uppercase tracking-tight text-primary md:text-3xl lg:text-4xl">
                    Costo medio per assunzione{" "}
                    <span className="ml-2 text-xl text-base-content md:text-3xl lg:text-5xl">
                      {mediumCost}
                    </span>
                    <span className="md:text-md ml-2 text-sm text-base-content lg:text-xl">
                      €
                    </span>
                  </Label>
                  <p className="mb-4 text-lg font-medium text-base-content/80 md:text-xl lg:text-2xl">
                    Quanto costa mediamente assumere un nuovo lavoratore
                  </p>
                  <Slider
                    defaultValue={mediumCost}
                    max={20000}
                    min={1000}
                    step={100}
                    className="w-full"
                    onValueChange={(value: number[]) => setMediumCost(value)}
                  />
                </div>
              </div>

              <Card className="mt-10 w-full space-y-6 bg-card/[0.4] p-4 sm:space-y-8 sm:p-10">
                {locked ? (
                  <div className="space-y-4">
                    <Label className="mb-2 block text-2xl font-bold uppercase tracking-tight text-primary md:text-3xl lg:text-4xl">
                      Scopri i tuoi risultati
                    </Label>
                    <p className="mb-4 text-lg font-medium text-base-content/80 md:text-xl lg:text-2xl">
                      Inserendo la tua email potrai scoprire i risultati del tuo
                      calcolo e potrai utilizzare il calcolatore liberamente
                    </p>
                    <div className="flex gap-2">
                      <Input
                        type="email"
                        placeholder="Inserisci la tua email"
                        value={email}
                        onChange={(e: {
                          target: { value: SetStateAction<string> };
                        }) => setEmail(e.target.value)}
                      />
                      <Button className="uppercase" onClick={handleUnlock}>
                        Scopri
                      </Button>
                    </div>
                    <div className="mt-6 flex flex-col items-start space-y-2 pb-8 pt-3 lg:flex-row lg:items-center lg:justify-center lg:space-x-6 lg:space-y-0">
                      <div className="flex items-center">
                        <input
                          id="terms"
                          name="terms"
                          type="checkbox"
                          onChange={() => setAcceptedTerms(!acceptedTerms)}
                          className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
                        />
                        <label
                          htmlFor="terms"
                          className="ml-2 block text-sm font-medium leading-6 text-base-content"
                        >
                          Accetto i{" "}
                          <Link
                            href="../legal/terms_and_conditions.pdf"
                            target="_blank"
                            className="font-semibold leading-6 text-primary underline hover:text-base-content"
                          >
                            Termini e Condizioni
                          </Link>
                        </label>
                      </div>
                      <div className="flex items-center">
                        <input
                          id="terms"
                          name="terms"
                          type="checkbox"
                          onChange={() =>
                            setAcceptedMarketing(!acceptedMarketing)
                          }
                          className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
                        />
                        <label
                          htmlFor="terms"
                          className="ml-2 block text-sm font-medium leading-6 text-base-content"
                        >
                          Iscrivimi alla newsletter{" "}
                        </label>
                      </div>
                    </div>
                  </div>
                ) : (
                  <>
                    <div>
                      <Label className="mb-2 block text-2xl font-bold uppercase tracking-tight text-primary md:text-4xl lg:text-6xl">
                        Costo assenze per malattia
                        <p className="mb-4 text-lg font-medium text-base-content/80 md:text-xl lg:text-2xl">
                          Quanto costano annualmente all&apos;azienda le assenze
                          dovute a stress e burnout
                        </p>
                      </Label>

                      <span className="animate-pulse text-4xl font-black text-destructive md:text-4xl lg:text-6xl">
                        {Math.round(absenceCost).toLocaleString("it-IT")}
                      </span>
                      <span className="ml-2 animate-pulse text-xl text-destructive md:text-2xl lg:text-3xl">
                        €
                      </span>
                    </div>
                    <div>
                      <Label className="mb-2 block text-2xl font-bold uppercase tracking-tight text-primary md:text-4xl lg:text-6xl">
                        Costo presenteismo
                        <p className="mb-4 text-lg font-medium text-base-content/80 md:text-xl lg:text-2xl">
                          Quanto costa annualmente all&apos;azienda il
                          presenteismo dovuto a stress e burnout
                        </p>
                      </Label>

                      <span className="animate-pulse text-4xl font-black text-destructive md:text-4xl lg:text-6xl">
                        {Math.round(presenteismCost).toLocaleString("it-IT")}
                      </span>
                      <span className="ml-2 animate-pulse text-xl text-destructive md:text-2xl lg:text-3xl">
                        €
                      </span>
                    </div>
                    <div>
                      <Label className="mb-2 block text-2xl font-bold uppercase tracking-tight text-primary md:text-4xl lg:text-6xl">
                        Costo turnover
                        <p className="mb-4 text-lg font-medium text-base-content/80 md:text-xl lg:text-2xl">
                          Quanto costa annualmente all&apos;azienda il turnover
                          dovuto a stress e burnout
                        </p>
                      </Label>

                      <span className="animate-pulse text-4xl font-black text-destructive md:text-4xl lg:text-6xl">
                        {Math.round(turnoverCost).toLocaleString("it-IT")}
                      </span>
                      <span className="ml-2 animate-pulse text-xl text-destructive md:text-2xl lg:text-3xl">
                        €
                      </span>
                    </div>
                  </>
                )}
              </Card>
            </Fade>
          </div>
          <div className="my-24 text-center">
            <Fade cascade damping={0.3} triggerOnce delay={300}>
              <h5 className="px-12 text-xl md:text-2xl lg:text-2xl">
                Non aspettare che questi costi diventino insostenibili
              </h5>
              <div className="pt-5">
                <ContactButton button_text="Contattaci adesso" />
              </div>
            </Fade>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
