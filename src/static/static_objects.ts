import {
  BriefcaseBusiness,
  Compass,
  HeartPulse,
  Shuffle,
  UserRound,
  Users,
} from "lucide-react";
import { AiOutlineFire, AiOutlinePauseCircle } from "react-icons/ai";
import { BsBuilding, BsPatchQuestion, BsPersonPlus } from "react-icons/bs";
import { FaChalkboardTeacher } from "react-icons/fa";
import { MdOutlineMoving, MdWorkOutline } from "react-icons/md";
import { VscMilestone } from "react-icons/vsc";

export type Language = "it" | "en";
const onboardingMessages = [
  {
    title: {
      it: "Usa l'app con serenità",
      en: "Use the app with peace of mind",
    },
    subtitle: {
      it: "Avrai a disposizione una libreria di questionari che potrai compilare più volte per vedere i tuoi cambiamenti nel tempo.",
      en: "You will have access to a library of questionnaires that you can fill out multiple times to see your changes over time.",
    },
    image: "/onboard_svg/relax.svg",
    backgroundColor: "#1C1C1C",
  },
  {
    title: {
      it: "Abbiamo a cuore la tua privacy",
      en: "We care about your privacy",
    },
    subtitle: {
      it: "Le tue risposte sono private. I dati vengono anonimizzati e aggregati per dipartimento aiutando il manager a migliorare l'azienda.",
      en: "Your responses are private. The data is anonymized and aggregated by department to help the manager improve the company.",
    },
    image: "/onboard_svg/privacy.svg",
    backgroundColor: "#2C2C2C",
  },
  {
    title: {
      it: "I tuoi dati sono al sicuro",
      en: "Your data is safe",
    },
    subtitle: {
      it: "Le informazioni richieste saranno utilizzate esclusivamente per fini statistici e non saranno visibili al management. Il nome e il cognome verranno usati solo per la registrazione.",
      en: "The requested information will be used exclusively for statistical purposes and will not be visible to management. The first and last name will be used only for the registration.",
    },
    image: "/onboard_svg/quiz.svg",
    backgroundColor: "#1C1C1C",
  },
  {
    title: {
      it: "Rimaniamo in contatto",
      en: "Let's stay in touch",
    },
    subtitle: {
      it: "Noi siamo sempre al fianco dei lavoratori, permettici di starti sempre vicino abilitando le notifiche.",
      en: "We are always by the workers' side, allow us to stay close by enabling notifications.",
    },
    image: "/onboard_svg/notification.svg",
    backgroundColor: "#2C2C2C",
  },
];

export default onboardingMessages;

export function getUsersTypes(): string[] {
  return ["S", "M", "A", "U", "N"];
}

export function getRoles(): UserRoleDescription[] {
  return [
    { role: "A", description: "Admin" },
    /* { role: "M", description: "Manager" }, */
    { role: "U", description: "User" },
    { role: "N", description: "Non verificato" },
  ];
}

export function getUsersDept() {
  return ["IT", "HR", "Marketing", "Finance"];
}

export function getEvaluationMethods(): string[] {
  return ["sum", "avg"];
}

export const eventCategories = [
  {
    id: "personal",
    name: {
      it: "Personale",
      en: "Personal",
    },
    icon: UserRound,
  },
  {
    id: "work",
    name: {
      it: "Lavoro",
      en: "Work",
    },
    icon: BriefcaseBusiness,
  },
  {
    id: "family",
    name: {
      it: "Famiglia",
      en: "Family",
    },
    icon: Users,
  },
  {
    id: "health",
    name: {
      it: "Salute",
      en: "Health",
    },
    icon: HeartPulse,
  },
  {
    id: "travel",
    name: {
      it: "Viaggio",
      en: "Travel",
    },
    icon: Compass,
  },
  {
    id: "other",
    name: {
      it: "Altro",
      en: "Other",
    },
    icon: Shuffle,
  },
];

export const companyCategories = [
  {
    id: "meeting",
    name: {
      it: "Incontro",
      en: "Meeting",
    },
    icon: FaChalkboardTeacher,
  },
  {
    id: "training",
    name: {
      it: "Formazione",
      en: "Training",
    },
    icon: MdWorkOutline,
  },
  {
    id: "milestone",
    name: {
      it: "Milestone",
      en: "Milestone",
    },
    icon: VscMilestone,
  },
  {
    id: "recruitment",
    name: {
      it: "Assunzione",
      en: "Recruitment",
    },
    icon: BsPersonPlus,
  },
  {
    id: "firing",
    name: {
      it: "Licenziamento",
      en: "Firing",
    },
    icon: AiOutlineFire,
  },
  {
    id: "relocation",
    name: {
      it: "Trasferimento",
      en: "Relocation",
    },
    icon: MdOutlineMoving,
  },
  {
    id: "new_location",
    name: {
      it: "Nuova sede",
      en: "New location",
    },
    icon: BsBuilding,
  },
  {
    id: "break",
    name: {
      it: "Break",
      en: "Break",
    },
    icon: AiOutlinePauseCircle,
  },
  {
    id: "other",
    name: {
      it: "Altro",
      en: "Other",
    },
    icon: BsPatchQuestion,
  },
];

export function getIconByCategory(category: string, company: boolean) {
  const cat = company ? companyCategories : eventCategories;
  const c = cat.find((c) => c.id === category);
  return c?.icon || BsPatchQuestion;
}

export function getEventNameByCategory(category: string) {
  const cat = eventCategories.find((c) => c.id === category);
  if (cat == undefined) return "Altro";
  return cat.name;
}
