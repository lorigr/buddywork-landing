"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sparkles, X } from "lucide-react";
import AiChat from "./AiChat";
import { motion, AnimatePresence } from "framer-motion";
import { useCompanyAdminStore } from "@/store/useStore";

export default function AiChatButton() {
  const { selectedCompany, setSelectedCompany } = useCompanyAdminStore();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {selectedCompany && selectedCompany.has_ai && (
        <div className="motion-fade fixed bottom-4 right-4 z-50 motion-delay-2000">
          <AnimatePresence>
            {isOpen && (
              <>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.8 }}
                  exit={{ opacity: 0 }}
                  className="fixed inset-0 z-40 bg-black"
                  onClick={() => setIsOpen(false)}
                />
                <motion.div
                  initial={{ opacity: 0, scale: 0.85, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.85, y: 20 }}
                  transition={{ type: "spring", stiffness: 300, damping: 25 }}
                  className="absolute -bottom-4 right-0 z-50 mb-2 w-[350px] md:w-[400px] lg:w-[600px] xl:w-[800px]"
                >
                  <AiChat onClose={() => setIsOpen(false)} />
                </motion.div>
              </>
            )}
          </AnimatePresence>

          <Button
            onClick={() => setIsOpen(!isOpen)}
            className={`cool-shadow h-14 w-14 rounded-full text-primary backdrop-blur-md hover:bg-card/[0.5] lg:h-16 lg:w-16 ${
              isOpen ? "hidden bg-card" : "bg-card "
            }`}
            aria-label={isOpen ? "Chiudi Welbemo AI" : "Apri Welbemo AI"}
          >
            {isOpen ? <X size={24} /> : <Sparkles size={24} />}
          </Button>
        </div>
      )}
    </>
  );
}
