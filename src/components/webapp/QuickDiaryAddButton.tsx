import React, { useContext } from "react";
import DiaryAddPopup from "./DiaryAddPopup";
import { LanguageContext } from "../language-provider";
import { BookMarked } from "lucide-react";

export default function QuickDiaryAddButton() {
  const { translations } = useContext(LanguageContext);
  const [popup, setPopup] = React.useState(false);

  function togglePopup() {
    setPopup(!popup);
  }

  return (
    <>
      <div
        onClick={togglePopup}
        className="row-span-1 flex h-auto cursor-pointer items-center justify-between rounded-2xl border-2 border-secondary bg-card/[0.7] px-4 py-6 shadow-lg backdrop-blur-xl lg:rounded-3xl lg:px-6 lg:py-10"
      >
        <BookMarked className="h-12 w-12 font-bold text-secondary" />
        <span className="cursor-pointer text-right text-xl font-bold leading-none text-base-content md:text-xl lg:text-3xl">
          {translations.add_diary}
        </span>
      </div>
      {popup && (
        <DiaryAddPopup
          closePopup={togglePopup}
          company={false}
          activeDay={null}
        />
      )}
    </>
  );
}
