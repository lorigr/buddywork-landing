"use client";
import React, { useState } from "react";
import { Button } from "../ui/button";
import { toast } from "sonner";
import { notifyAllCompany } from "@/fetch/system";

export default function NotifyCompany({
  company,
}: Readonly<{ company: string }>) {
  const [loading, setLoading] = useState(false);

  async function sendNotify() {
    setLoading(true);
    try {
      const res = await notifyAllCompany(company);
      if (res?.status === 200) {
        const data = await res.json();
        toast.success(data.message);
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
        <h1 className="text-3xl font-bold text-primary">Notifica azienda</h1>
      </div>
      <div className="flex w-full flex-col items-center justify-center space-y-4 rounded-md bg-card p-4">
        <div>
          <span className="font-bold">Attenzione</span> per adesso mandiamo le
          notifiche manualmete una volta ogni 3 settimane
        </div>
        <div>
          Premendo il pulsante qui sotto,{" "}
          <span className="font-bold">ad ogni utente dell&#39;azienda</span>{" "}
          arriva una notifica che ci sono dei questionari da compilare. Nel
          pannello delle notifiche della home troverà tutti i questionari che
          non ha compilato nelle ultime 2 settimane
        </div>
        <Button onClick={sendNotify} disabled={loading}>
          {loading ? "Invio in corso, ci vorrà un attimo" : "Invia notifica"}
        </Button>
      </div>
    </div>
  );
}
