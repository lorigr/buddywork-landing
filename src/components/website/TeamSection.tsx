"use client";
import { AiFillLinkedin } from "react-icons/ai";
import { Fade } from "react-awesome-reveal";
import Image from "next/image";

const staff = [
  {
    name: "Andrea Gallicchio",
    role: "CEO",
    description:
      "Il mio ambito di interesse è sempre stato dimostrare come la soddisfazione dei lavoratori e il successo della strategia d'impresa non siano due elementi distaccati ma al contrario imprescindibili l'un l'altro.",
    photo: "/landing/team/Andrea.png",
    linkedin: "https://www.linkedin.com/in/andrea-lorenzo-gallicchio/",
  },
  {
    name: "Fabio Ciravegna",
    role: "CIO",
    photo: "/landing/team/Ciravegna.png",
    linkedin: "https://www.linkedin.com/in/fabio-ciravegna-a3b9a81/",
  },
  {
    name: "Lorenzo Grassi",
    role: "CDO",
    description:
      "Sono un appassionato di informatica e tecnologia. Il mio obiettivo è creare un prodotto che possa migliorare la vita delle persone e renderla più semplice e piacevole.",
    photo: "/landing/team/Lorenzo.png",
    linkedin: "https://www.linkedin.com/in/lorenzo-grassi-4b6683165/",
  },
  {
    name: "Samuele Monasterolo",
    role: "CTO",
    description:
      "Sono da sempre stato affascinato dall'informatica e il mio sogno è creare un sistema che possa migliorare la vita di più persone possibili. Credo fortemente che questo progetto possa fare la differenza nel mondo.",
    photo: "/landing/team/Mona.png",
    linkedin: "https://www.linkedin.com/in/samuele-monasterolo-b01404280/",
  },
  {
    name: "Samuele Noè",
    role: "COO",
    description:
      "Ogni giorno mi dedico allo studio del benessere psicologico e alle nuove tecnologie. Sono convinto che il vero sviluppo etico, sociale ed economico inizierà proprio dall'integrazione di questi due ambiti.",
    photo: "/landing/team/Samuele.png",
    linkedin: "https://www.linkedin.com/in/samuele-noe-792865221/",
  },
];

export default function TeamSection() {
  return (
    <div
      id="team"
      className="bg-base mx-auto max-w-7xl rounded-lg p-8 pb-10 pt-16 lg:pb-32 lg:pt-44"
    >
      <div className="mx-auto pb-10 md:max-w-2xl lg:max-w-2xl">
        <Fade cascade damping={0.3} triggerOnce delay={300}>
          <h2 className="z-[-1] px-6 text-6xl font-black leading-none md:text-8xl lg:text-[7rem]">
            Il team
          </h2>
          <h4 className="mx-auto max-w-5xl px-2 py-2 text-justify text-xl font-light text-white/[0.8] md:text-center md:text-2xl lg:text-center lg:text-2xl">
            Welbemo nasce da un team multidisciplinare di ricercatori e
            lavoratori provenienti da diverse realtà universitarie
          </h4>
        </Fade>
      </div>
      <div className="flex flex-wrap justify-center gap-10 py-8 lg:py-20 lg:pt-10">
        <Fade cascade direction="up" damping={0.1} triggerOnce delay={300}>
          {staff.map((s) => (
            <div className="flex flex-col items-center p-4" key={s.name}>
              <div className="relative mb-4 flex justify-center text-center">
                <Image
                  alt="profilo"
                  src={s.photo}
                  className="h-[160px] w-[160px] rounded-2xl object-cover shadow-xl"
                  width={160}
                  height={160}
                />
                <div className="absolute inset-0 mx-auto flex h-[160px] w-[160px] items-center justify-center rounded-full bg-black bg-opacity-70 opacity-0 transition-opacity duration-300 hover:opacity-100">
                  <a
                    href={s.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-6xl font-semibold text-white"
                  >
                    <AiFillLinkedin />
                  </a>
                </div>
              </div>
              <div className="text-center">
                <p className="text-3xl font-semibold text-white">
                  {s.name.split(" ")[0]}
                  <br />
                  {s.name.split(" ")[1]}
                </p>
                <p className="text-lg font-bold text-primary md:text-xl">
                  {s.role}
                </p>
              </div>
            </div>
          ))}
        </Fade>
      </div>
    </div>
  );
}
