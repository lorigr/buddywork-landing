import React, { useContext, useState } from "react";
import {
  eventCategories,
  companyCategories,
} from "../../static/static_objects";
import { toast } from "sonner";
import { sendEvent } from "@/fetch/diary";
import { Button } from "../ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import { LanguageContext } from "../language-provider";

const formatDateForInput = (date: Date) => {
  const offset = date.getTimezoneOffset();
  const adjustedDate = new Date(date.getTime() - offset * 60 * 1000);
  return adjustedDate.toISOString().split("T")[0];
};

export default function DiaryAddPopup({
  closePopup,
  mutate,
  company,
  activeDay,
}: {
  closePopup: () => void;
  mutate?: () => void;
  company: boolean;
  activeDay: Date | null;
}) {
  const { language, translations } = useContext(LanguageContext) as {
    language: "it" | "en";
    translations: any;
  };
  const categories = company ? companyCategories : eventCategories;

  const emptyEvent: DiaryEvent = {
    userId: "",
    title: "",
    description: "",
    date: activeDay
      ? new Date(formatDateForInput(activeDay))
      : new Date(formatDateForInput(new Date())),
    category: "",
    type: "event",
  };

  const [inputPopup, setInputPopup] = useState(false);
  const [newEvent, setNewEvent] = useState(emptyEvent);
  const [open, setOpen] = useState(true);

  function showInputPopup(category: any) {
    setNewEvent({ ...newEvent, category: category.id });
    setInputPopup(true);
  }

  function saveEvent() {
    sendEvent(newEvent, company).then((res) => {
      if (res?.status === 200) {
        if (mutate) {
          mutate();
        }
        toast.success(translations.event_saved);
        closePopup();
      } else {
        toast.error(translations.event_error);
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
      <DialogContent className="mx-auto w-full max-w-[22rem] rounded-3xl border-none bg-card p-3 md:max-w-md lg:max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-center text-3xl font-bold text-primary lg:py-5">
            {translations.remember}
          </DialogTitle>
        </DialogHeader>
        <>
          {!inputPopup ? (
            <div className="mx-auto mt-4 grid w-full max-w-xl grid-cols-2 gap-2 lg:grid-cols-3">
              {categories.map((category, index) => (
                <div
                  key={index}
                  className="flex w-full border-collapse flex-col items-center rounded-lg border border-none bg-background p-4 shadow-md backdrop-blur-lg hover:bg-primary/[0.1] lg:px-10 lg:py-6"
                  onClick={() => showInputPopup(category)}
                >
                  <category.icon className="mb-2 h-[3rem] w-[3rem] text-primary lg:h-16 lg:w-16" />
                  <p className="cursor-pointer text-center text-xl font-bold text-base-content lg:text-xl">
                    {category.name[language]}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-3 flex w-full flex-col items-center space-y-2">
              <input
                type="date"
                className="w-full rounded-lg bg-base-200/[0.5] p-2 text-base-content"
                onChange={(e) =>
                  setNewEvent({ ...newEvent, date: new Date(e.target.value) })
                }
                value={formatDateForInput(newEvent.date)}
              />
              <input
                type="text"
                placeholder={translations.what_do_you_want_to_remember}
                className="w-full rounded-lg bg-base-200/[0.5] p-2 text-base-content"
                value={newEvent.title}
                required
                maxLength={50}
                onChange={(e) =>
                  setNewEvent({ ...newEvent, title: e.target.value })
                }
              />
              {newEvent.title && (
                <textarea
                  placeholder={translations.event_description}
                  className="w-full rounded-lg bg-base-200/[0.5] p-2 text-base-content"
                  value={newEvent.description}
                  maxLength={200}
                  rows={5}
                  onChange={(e) =>
                    setNewEvent({ ...newEvent, description: e.target.value })
                  }
                />
              )}
            </div>
          )}
        </>
        <DialogFooter className="flex justify-end space-x-2 pt-0 lg:pt-10">
          {inputPopup ? (
            <>
              <Button variant="ghost" onClick={() => setInputPopup(false)}>
                {translations.back}
              </Button>
              <Button variant="shine" className="" onClick={saveEvent}>
                {translations.save}
              </Button>
            </>
          ) : (
            <DialogClose asChild>
              <Button variant="ghost">{translations.close}</Button>
            </DialogClose>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
