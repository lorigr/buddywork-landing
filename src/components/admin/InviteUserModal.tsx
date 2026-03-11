import { addConsultant } from "@/fetch/admin/consulting";
import React from "react";
import { Fade } from "react-awesome-reveal";
import { toast } from "sonner";
import { Button } from "../ui/button";

export default function InviteUserModal({
  onClose,
  companyId,
}: {
  onClose: any;
  companyId: any;
}) {
  const sendInvitation = () => {
    // get the email from the input field
    const email = (document.getElementById("email") as HTMLInputElement).value;
    addConsultant(email, companyId).then((res) => {
      if (res?.status === 200) {
        toast.success("Utente aggiunto con successo");
        onClose();
      } else {
        toast.error("Utente inesistente o non consulente");
      }
    });
  };

  const copyInviteUrl = () => {
    const inviteUrl =
      process.env.NEXT_PUBLIC_SHARE_URL + "/client/signup?company=" + companyId;
    console.log(inviteUrl);
    navigator.clipboard.writeText(inviteUrl);
    toast.success("Link copiato, invialo ai tuoi dipendenti!");
  };

  return (
    <div className="fixed left-0 top-0 z-50 ml-0 flex h-full w-full items-center justify-center bg-base-100 bg-opacity-90 pl-0 backdrop-blur-lg">
      <div className="flex w-full max-w-4xl flex-col items-center px-4 text-primary">
        <Fade
          cascade
          direction="up"
          triggerOnce
          damping={0.3}
          className="flex w-full flex-col items-center justify-center" // Add justify-center to vertically align content
        >
          <div>
            <h1 className="mb-5 w-full text-3xl font-bold text-primary">
              Utente lavoratore
            </h1>
            <h4 className="mb-10 w-full text-xl font-medium text-base-content">
              Invia il link ai tuoi dipendenti per farli iscrivere a Welbemo.
            </h4>

            {/* add a text field */}
            <div className="w-full">
              <div className="mx-auto flex h-12 w-full flex-row justify-center">
                <Button
                  variant={"linkHover1"}
                  className="text-2xl font-bold"
                  onClick={() => copyInviteUrl()}
                >
                  copia il link di invito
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
