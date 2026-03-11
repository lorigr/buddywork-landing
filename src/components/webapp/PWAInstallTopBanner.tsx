"use client";

import { useState, useEffect, useContext } from "react";
import { Button } from "@/components/ui/button";
import { X, Download } from "lucide-react";
import AddToHomeScreen from "../AddToHomeScreen/AddToHomeScreen";
import posthog from "posthog-js";
import { LanguageContext } from "../language-provider";

export default function PWAInstallTopBanner() {
  const { translations } = useContext(LanguageContext);
  const [showBanner, setShowBanner] = useState(true);
  const [showAddToHomeScreen, setShowAddToHomeScreen] = useState(false);
  const BANNER_NAME = "pwa_install_banner_dismiss";
  const DAYS_TO_SHOW = 1;
  useEffect(() => {
    const lastDismissed = localStorage.getItem(BANNER_NAME);
    if (lastDismissed) {
      const twentyFourHoursAgo =
        new Date().getTime() - DAYS_TO_SHOW * 24 * 60 * 60 * 1000;
      if (parseInt(lastDismissed) > twentyFourHoursAgo) {
        setShowBanner(false);
      }
    }
  }, []);

  const handleInstall = async () => {
    setShowAddToHomeScreen(true);
    posthog.capture("pwa_install_banner_clicked");
  };

  const handleDismiss = () => {
    setShowBanner(false);
    localStorage.setItem(BANNER_NAME, new Date().getTime().toString());
    posthog.capture("pwa_install_banner_dismissed");
  };

  if (!showBanner) {
    return null;
  }

  return (
    <>
      {!showAddToHomeScreen && (
        <div className="motion-preset-bounce fixed left-0 right-0 top-0 z-50 mx-2 my-2 flex items-center justify-between rounded-2xl bg-card/[0.5] px-5 py-6 text-base-content backdrop-blur-2xl motion-duration-500 motion-delay-2000 standalone:hidden md:hidden lg:hidden">
          <p className="text-md pr-2 font-medium leading-5">
            {translations.web_app_install}
          </p>
          <div className="mt-2 flex gap-0">
            <Button variant="default" size="sm" onClick={handleInstall}>
              <Download className="mr-2 h-4 w-4 animate-bounce" />
              {translations.install}
            </Button>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="absolute -right-1 -top-1"
            onClick={handleDismiss}
          >
            <X className="h-3 w-3" />
          </Button>
        </div>
      )}
      {showAddToHomeScreen && <AddToHomeScreen showAnyway={true} />}
    </>
  );
}
