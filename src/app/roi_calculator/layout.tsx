import { Metadata } from "next";
import RoiCalculator from "./page";

// TODO: FUTURE cambiare
export const metadata: Metadata = {
  title: "Calcolatore ROI",
  description:
    "Scopri quanto la tua azienda può risparmiare nei costi legati al benessere aziendale tramite Welbemo",
};

export default function PageLayout() {
  return <RoiCalculator />;
}
