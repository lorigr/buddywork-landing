import { addConsultant } from "@/fetch/admin/consulting";
import React, { useContext } from "react";
import { Fade } from "react-awesome-reveal";
import { toast } from "sonner";
import { Button } from "../ui/button";
import { LanguageContext } from "../language-provider";

export default function InviteConsulentModal({
  onClose,
  companyId,
}: {
  onClose: any;
  companyId: any;
}) {
  const { translations } = useContext(LanguageContext);
  const sendInvitation = () => {
    // get the email from the input field
    const email = (document.getElementById("email") as HTMLInputElement).value;
    addConsultant(email, companyId).then((res) => {
      if (res?.status === 200) {
        toast.success(translations.done);
        onClose();
        window.location.reload();
      } else {
        toast.error(translations.error);
      }
    });
  };

  return (
    <div className="fixed left-0 top-0 z-50 ml-0 flex h-full w-full items-center justify-center bg-base-100 bg-opacity-90 pl-0 backdrop-blur-2xl">
      <div className="flex w-full max-w-4xl flex-col items-center px-4 text-primary">
        <Fade
          cascade
          direction="up"
          triggerOnce
          damping={0.3}
          className="flex w-full flex-col items-center justify-center" // Add justify-center to vertically align content
        >
          <div>
            <h1 className="mb-5 w-full text-5xl font-black text-primary">
              {translations.add_consultant}
            </h1>
            <h4 className="mb-10 w-full text-xl font-medium text-base-content">
              {translations.consultant_description}
            </h4>

            {/* add a text field */}
            <div className="w-full">
              <div className="mx-auto flex h-12 w-full flex-row justify-center">
                <input
                  type="text"
                  className="h-full w-3/4 rounded-lg bg-card text-base-content"
                  placeholder="Email"
                  id="email"
                />
                <Button className="ml-2 h-full" onClick={sendInvitation}>
                  {translations.invite}
                </Button>
              </div>
            </div>
          </div>
        </Fade>
      </div>
      <div className="absolute right-5 top-5 ">
        <Button className="rounded-full" onClick={onClose}>
          X
        </Button>
      </div>
    </div>
  );
}
