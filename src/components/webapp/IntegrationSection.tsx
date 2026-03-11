import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { BadgeInfo } from "lucide-react";
import { toast } from "sonner";

type Integration = { id: string; type: "whatsapp" | "telegram"; value: string };

export default function IntegrationSection() {
  const defaultTypes: Integration[] = [
    { id: "", type: "whatsapp", value: "" },
    { id: "", type: "telegram", value: "" },
  ];
  const [integrations, setIntegrations] = useState<Integration[]>(defaultTypes);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    fetchIntegrations();
  }, []);

  const fetchIntegrations = async () => {
    try {
      setIsLoading(true);
      const response = await fetch("/api/fetchIntegrations");

      if (!response.ok) {
        throw new Error("Failed to fetch integrations");
      }

      const data = await response.json();

      if (Array.isArray(data) && data.length > 0) {
        // Ensure all expected integration types are present
        const whatsappIntegration = data.find((i) => i.type === "whatsapp") || {
          id: "",
          type: "whatsapp",
          value: "",
        };
        const telegramIntegration = data.find((i) => i.type === "telegram") || {
          id: "",
          type: "telegram",
          value: "",
        };

        setIntegrations([whatsappIntegration, telegramIntegration]);
      }
    } catch (error) {
      console.error("Error fetching integrations:", error);
      toast.error("Impossibile recuperare le integrazioni");
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (index: number, value: string) => {
    setIntegrations((prev) => {
      const newIntegrations = [...prev];
      newIntegrations[index] = { ...newIntegrations[index], value };
      return newIntegrations;
    });
  };

  const getPlaceholder = (type: "whatsapp" | "telegram") => {
    switch (type) {
      case "whatsapp":
        return "39XXXXXXXXX";
      case "telegram":
        return "Samu_Mona";
      default:
        return "Inserisci il valore";
    }
  };

  const getTooltipContent = (type: "whatsapp" | "telegram") => {
    switch (type) {
      case "whatsapp":
        return "Inserisci il tuo numero di telefono WhatsApp in formato internazionale, senza il simbolo + e senza spazi";
      case "telegram":
        return "Inserisci l'username del tuo account Telegram, senza il simbolo @";
      default:
        return "Informazioni aggiuntive";
    }
  };

  const onSave = async (integrations: Integration[]) => {
    try {
      setIsLoading(true);
      const response = await fetch("/api/updateIntegrations", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(integrations),
      });

      if (!response.ok) {
        throw new Error("Failed to update integrations");
      }

      const data = await response.json();
      toast.success(
        `Integrazioni aggiornate con successo! ${data.count} integrazioni salvate.`,
      );
    } catch (error) {
      console.error("Error saving integrations:", error);
      toast.error("Impossibile aggiornare le integrazioni. Riprova più tardi.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative mt-6 rounded-2xl border border-primary/20 bg-base-100 p-4 pt-6 text-left text-base-content">
      <h4 className="absolute -top-3 left-4 bg-base-100 px-2 text-left text-lg font-bold text-primary">
        Integrazioni di Welby
      </h4>
      {integrations.map((integration, idx) => (
        <div key={integration.type} className="mb-4 pt-4">
          <input
            type="hidden"
            name={`id-${integration.type}`}
            value={integration.id}
          />
          <div className="flex items-center gap-2">
            <label
              htmlFor={integration.type}
              className="text-md mb-1 block font-bold capitalize text-primary"
            >
              {integration.type}
            </label>
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="mb-2 h-5 w-5 p-0"
                  >
                    <BadgeInfo className="h-4 w-4 text-primary" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>{getTooltipContent(integration.type)}</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
          <input
            type="text"
            id={integration.type}
            name={integration.type}
            value={integration.value}
            maxLength={80}
            placeholder={getPlaceholder(integration.type)}
            onChange={(e) => handleChange(idx, e.target.value)}
            className="mt-1 w-full rounded-md border bg-base-100 p-2 placeholder-base-content/[0.4] focus:ring-primary"
          />
        </div>
      ))}
      <div className="w-full text-center">
        <Button
          className="mx-auto text-primary"
          variant={"outline"}
          onClick={() => onSave(integrations)}
          disabled={isLoading}
        >
          {isLoading ? "Saving..." : "Save"}
        </Button>
      </div>
    </div>
  );
}
