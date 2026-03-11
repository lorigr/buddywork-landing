"use client";

import { Fade } from "react-awesome-reveal";
import FaqBubbles from "../animata/accordion/faq";

const faqData = [
  {
    id: 1,
    question: "Cos'è Welbemo?",
    answer:
      "Welbemo è un sistema basato su una web app innovativa, progettata per supportare le aziende nel valutare, monitorare e migliorare il benessere organizzativo, riducendo lo stress lavoro-correlato e creando ambienti di lavoro più sani e produttivi.",
    // icon: "💡",
    // iconPosition: "right",
  },
  {
    id: 2,
    question: "Come funziona Welbemo?",

    answer:
      "Con l'abbonamento annuale avrai accesso ad una libreria di questionari utilizzabili per lo studio del benessere dei lavoratori, all'elaborazione dei dati in forma anonima e aggregata ed alla restituzione di insight tramite AI e consulenze specifiche.",
  },
  {
    id: 3,
    question:
      "È possibile adattare la piattaforma alle esigenze della mia azienda?",

    answer:
      "Assolutamente sì. Welbemo offre soluzioni flessibili e personalizzate per rispondere alle specifiche esigenze della tua azienda. Il nostro team di esperti collaborerà con te per sviluppare un piano strategico mirato.",
  },
  {
    id: 4,
    question: "Come posso sapere se Welbemo è adatto alla mia azienda?",

    answer:
      "Il nostro team è a tua disposizione per analizzare le esigenze della tua azienda. Offriamo consulenze personalizzate per aiutarti a capire se Welbemo possa essere la soluzione ideale per te e come possa generare un impatto positivo sul benessere e sulla produttività.",
  },
  {
    id: 5,
    question: "Quanto costa utilizzare Welbemo?",
    answer:
      "Il costo del servizio varia in base alle specifiche esigenze della tua azienda. Ti invitiamo a contattarci per discutere insieme le possibili soluzioni, con opzioni di pagamento flessibili.",
  },
  {
    id: 6,
    question: "Come posso iniziare a utilizzare Welbemo?",
    answer:
      "Contattaci per un primo incontro gratuito: il nostro team individuerà un piano personalizzato adatto alla tua realtà aziendale.",
  },
  {
    id: 7,
    question: "Sostituisce uno psicologo?",
    answer:
      "No, welbemo è uno strumento di supporto, non sostituisce in alcun modo una figura professionale deputata alla cura della salute psicologica.",
  },
];

export default function FaqSection() {
  return (
    <div className="pt-10" id="faq">
      <div className="mx-auto md:max-w-2xl lg:max-w-2xl">
        <Fade cascade damping={0.3} triggerOnce delay={300}>
          <h2 className="z-[-1] px-6 text-6xl font-black leading-none tracking-tight md:text-8xl lg:text-[7rem]">
            FAQ
          </h2>
          <h4 className="mx-auto max-w-5xl px-6 py-2 text-justify text-xl font-light text-white/[0.8] md:text-center md:text-2xl lg:text-center lg:text-2xl">
            Le domande più frequenti sui nostri servizi e sul funzionamento
            della nostra app
          </h4>
        </Fade>
      </div>
      <div className="mx-auto w-full max-w-5xl justify-center px-2 pb-20 lg:pt-10">
        <Fade direction="right" damping={0.3} triggerOnce delay={300}>
          <FaqBubbles data={faqData} />
        </Fade>
      </div>
    </div>
  );
}
