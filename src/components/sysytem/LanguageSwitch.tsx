import React, { useContext, useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { LanguageContext } from "../language-provider";
import { changeUserLanguage } from "@/fetch/userSend";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { toast } from "sonner";
interface LanguageSwitchProps {
  showToast?: boolean;
  ignoreServer?: boolean;
  compactMode?: boolean;
}
const LanguageSwitch = ({
  showToast = true,
  ignoreServer = false,
  compactMode = false,
}: LanguageSwitchProps) => {
  const { language, changeLanguage } = useContext(LanguageContext);
  const [alertMessage, setAlertMessage] = useState("");
  const [isAlertOpen, setIsAlertOpen] = useState(false);

  const openAlertDialog = (message: string) => {
    setAlertMessage(message);
    setIsAlertOpen(true);
  };

  const changeLanguageOnServer = (value: string) => () => {
    changeUserLanguage(value).then(() => {
      if (showToast) {
        if (value === "en") {
          openAlertDialog(
            "⚠️ Language changed to English, please re-open the app ⚠️",
          );
        } else {
          openAlertDialog(
            "⚠️ Lingua cambiata in Italiano, per favore riapri l'app ⚠️",
          );
        }
      }
    });
  };

  return (
    <>
      <Select
        value={language}
        onValueChange={(value) => {
          changeLanguage(value);
          if (!ignoreServer) {
            changeLanguageOnServer(value)();
          }
        }}
      >
        <SelectTrigger className="w-auto">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="en">
            {compactMode ? "🇬🇧" : "🇬🇧 English"}
          </SelectItem>
          <SelectItem value="it">
            {compactMode ? "🇮🇹" : "🇮🇹 Italiano"}
          </SelectItem>
        </SelectContent>
      </Select>

      <AlertDialog open={isAlertOpen} onOpenChange={setIsAlertOpen}>
        <AlertDialogContent className="px-4">
          <AlertDialogHeader>
            <AlertDialogTitle>{alertMessage}</AlertDialogTitle>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction>OK</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
};

export default LanguageSwitch;
