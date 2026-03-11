import React, { useState, useEffect, useContext } from "react";
import { toast } from "sonner";
import { Button } from "../ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import {
  sendCustomQuizNotification,
  sendNotificationByDept,
} from "@/fetch/notifications";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { BiMailSend } from "react-icons/bi";
import { fetchCompanyIdQuiz } from "@/fetch/admin/company";
import { LanguageContext } from "../language-provider";

export default function SendNotifyPopUp({
  closePopup,
  company,
  dept,
}: {
  closePopup: () => void;
  company: string;
  dept: string;
}) {
  const { translations } = useContext(LanguageContext);
  const [open, setOpen] = useState(true);
  const [quiz, setQuiz] = useState<Quiz[]>([]);
  const [selectedQuiz, setSelectedQuiz] = useState<string>("");

  useEffect(() => {
    fetchCompanyIdQuiz(company).then((res) => {
      if (res && res instanceof Response && res.status === 200) {
        res.json().then((quizzes) => {
          setQuiz(quizzes);
        });
      }
    });
  }, [company]);

  function notifyDept(id: string) {
    sendNotificationByDept(id, company).then((res) => {
      if (res?.status === 200) {
        toast.success(translations.done);
        closePopup();
      }
      if (res?.status === 400) {
        toast.error(translations.error);
      }
    });
  }

  function notifyWithQuiz() {
    sendCustomQuizNotification(selectedQuiz, dept, company).then((res) => {
      if (res?.status === 200) {
        toast.success(translations.done);
        closePopup();
      }
      if (res?.status === 400) {
        toast.error(translations.error);
      }
    });
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(open: boolean | ((prevState: boolean) => boolean)) => {
        setOpen(open);
        if (!open) closePopup();
      }}
    >
      <DialogContent className="mx-auto w-full max-w-sm rounded-3xl border-none bg-neutral-800 md:max-w-md lg:max-w-xl">
        <DialogHeader>
          <DialogTitle className="text-center text-3xl font-bold text-primary lg:py-5">
            {translations.wich_notification_you_want}
          </DialogTitle>
        </DialogHeader>
        <>
          <div className="mx-auto flex w-72 flex-col space-y-6 text-center">
            <div className="flex flex-row">
              <Select onValueChange={setSelectedQuiz}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Seleziona un questionario" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {quiz.map((item) => (
                      <SelectItem key={item._id} value={item.title}>
                        {item.title}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
              <Button
                variant={"default"}
                className="ml-4"
                onClick={() => notifyWithQuiz()}
              >
                <BiMailSend className="text-xl" />
              </Button>
            </div>
            <p>{translations.or}</p>
            <Button variant="outline" onClick={() => notifyDept(dept)}>
              {translations.general_notification}
            </Button>
          </div>
        </>
        <DialogFooter className="flex justify-end space-x-2 pt-4">
          <DialogClose asChild>
            <Button variant="ghost">{translations.close}</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
