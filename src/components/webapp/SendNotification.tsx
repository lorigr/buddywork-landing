"use client";
import {
  changeSubscriptionNotificationOnDB,
  sendNotificationById,
} from "@/fetch/notifications";
import { useSession } from "next-auth/react";
import type { MouseEventHandler } from "react";
import { useContext, useEffect, useState } from "react";
import { toast } from "sonner";
import { Button } from "../ui/button";
import { LanguageContext } from "../language-provider";

const base64ToUint8Array = (base64: string) => {
  const padding = "=".repeat((4 - (base64.length % 4)) % 4);
  const b64 = (base64 + padding).replace(/-/g, "+").replace(/_/g, "/");

  const rawData = window.atob(b64);
  const outputArray = new Uint8Array(rawData.length);

  for (let i = 0; i < rawData.length; ++i) {
    outputArray[i] = rawData.charCodeAt(i);
  }
  return outputArray;
};

export default function SendNotification({
  single,
  buttonClicked,
}: {
  single?: boolean;
  buttonClicked?: any;
}) {
  const { translations } = useContext(LanguageContext);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [subscription, setSubscription] = useState<PushSubscription | null>(
    null,
  );
  const [registration, setRegistration] =
    useState<ServiceWorkerRegistration | null>(null);
  const { data: session } = useSession();

  useEffect(() => {
    if (typeof window !== "undefined" && "serviceWorker" in navigator) {
      // run only in browser
      navigator.serviceWorker.ready.then((reg) => {
        reg.pushManager.getSubscription().then((sub) => {
          if (
            sub &&
            !(
              sub.expirationTime &&
              Date.now() > sub.expirationTime - 5 * 60 * 1000
            )
          ) {
            setSubscription(sub);
            setIsSubscribed(true);
          }
        });
        setRegistration(reg);
      });
    }
  }, []);

  const subscribeButtonOnClick = async () => {
    if (single) {
      buttonClicked();
    }
    if (!process.env.NEXT_PUBLIC_WEB_PUSH_PUBLIC_KEY) {
      throw new Error("Environment variables supplied not sufficient.");
    }
    if (!registration) {
      console.error("No SW registration available.");
      return;
    }
    const sub = await registration.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: base64ToUint8Array(
        process.env.NEXT_PUBLIC_WEB_PUSH_PUBLIC_KEY,
      ),
    });
    const ret = changeSubscriptionNotificationOnDB(
      sub,
      (session?.user as { _id?: string })?._id,
    );
    if (!ret) {
      toast.error(translations.error);
      return;
    }
    setSubscription(sub);
    setIsSubscribed(true);
    toast.success(translations.subscribed_notifications);

    console.log(sub);
  };

  const unsubscribeButtonOnClick = async () => {
    if (!subscription) {
      console.error("Web push not subscribed");
      return;
    }
    await subscription.unsubscribe();
    const ret = changeSubscriptionNotificationOnDB(
      null,
      (session?.user as { _id?: string })?._id,
    );
    if (!ret) {
      toast.error(translations.error);
      return;
    }
    setSubscription(null);
    setIsSubscribed(false);
    toast.success(translations.unsubscribe_notifications);
  };

  function changeSubStatus() {
    console.log("changeSubStatus");
    if (isSubscribed) {
      unsubscribeButtonOnClick();
    } else {
      subscribeButtonOnClick();
    }
  }

  const testNotification: MouseEventHandler<HTMLButtonElement> = async () => {
    if (!subscription) {
      toast.info(translations.notification_warning);
      return;
    }
    sendNotificationById((session?.user as { _id?: string })?._id);
  };

  return (
    <>
      {single ? (
        <Button
          onClick={subscribeButtonOnClick}
          className=" text-xl font-bold text-base-content"
          variant={"ringHover"}
        >
          {translations.turn_on_notifications}
        </Button>
      ) : (
        <div className="justify-left mt-2 flex flex-row">
          <label
            htmlFor="app_notification"
            className="float-left mr-5 text-lg font-bold text-primary"
          >
            App
          </label>
          <input
            type="checkbox"
            id="app_notification"
            name="app_notification"
            className="mt-1 h-6 w-6 rounded border border-primary p-1 text-primary"
            checked={isSubscribed}
            onChange={changeSubStatus}
          />
          {isSubscribed && (
            <button
              type="button"
              onClick={testNotification}
              disabled={!isSubscribed}
              className="ml-4 rounded-sm bg-primary px-4"
            >
              Test
            </button>
          )}
        </div>
      )}
    </>
  );
}
