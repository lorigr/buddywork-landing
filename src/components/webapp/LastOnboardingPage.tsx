import React, { use, useContext, useState } from "react";
import { Fade } from "react-awesome-reveal";
import { Button } from "../ui/button";
import SendNotification from "./SendNotification";
import { LanguageContext } from "../language-provider";

export default function LastOnboardingPage() {
  const { translations } = useContext(LanguageContext);
  const [notification, setNotification] = useState<boolean>(false);
  const notificationClicked = () => {
    setNotification(true);
  };

  const goForward = () => {
    window.location.href = "/client/user_info";
  };

  return (
    <div className="mx-auto flex w-full flex-col justify-center pt-5 text-center">
      <Fade cascade direction="up" triggerOnce damping={0.3} delay={1200}>
        <div className="flex items-center justify-center pt-4 lg:pt-0">
          {!notification ? (
            <div className="flex flex-col space-y-2">
              <SendNotification
                single={true}
                buttonClicked={notificationClicked}
              />
              <Button
                onClick={notificationClicked}
                className=" text-sm text-base-content/[0.8]"
                variant={"outline"}
              >
                {translations.skip_notification}
              </Button>
            </div>
          ) : (
            <Button
              variant={"ringHover"}
              className="motion-preset-fade-md px-6 py-2 text-xl font-bold uppercase text-base-content focus:motion-preset-confetti"
              onClick={goForward}
            >
              {translations.start_now}
            </Button>
          )}
        </div>
      </Fade>
    </div>
  );
}
