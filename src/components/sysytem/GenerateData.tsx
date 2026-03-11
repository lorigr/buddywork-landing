"use client";

import React from "react";
import { Button } from "../ui/button";
import { toast } from "sonner";
import { generateFakeData } from "@/fetch/system";

export default function GenerateData() {
  const [loading, setLoading] = React.useState(false);

  async function handleGenerateData() {
    setLoading(true);
    try {
      const res = await generateFakeData();
      if (res?.status === 200) {
        toast.success(
          "Generazione dati completata, controlla il pannello admin",
        );
      } else {
        toast.error("Errore durante l'invio della notifica");
      }
    } catch (error) {
      toast.error("Errore durante l'invio della notifica");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mb-20 flex w-full flex-col items-center justify-center space-y-4 p-4">
      <div className="w-full text-center">
        <h1 className="text-3xl font-bold text-primary">Genera dati</h1>
      </div>
      <div className="flex w-full flex-col items-center justify-center space-y-4 rounded-md bg-card p-4">
        <div>
          <span className="font-bold">Attenzione</span> questa funzione è
          disponibile solo per Welbemo SRL
        </div>
        <div>
          Premendo il pulsante qui sotto,{" "}
          <span className="font-bold">genererà dati</span> visibili nel pannello
          admin
        </div>
        <Button onClick={handleGenerateData} disabled={loading}>
          Genera dati
        </Button>
      </div>
    </div>
  );
}
