"use client";
import { useContext } from "react";
import { AiOutlineInfo } from "react-icons/ai";
import { BiLeftArrow } from "react-icons/bi";
import { toast } from "sonner";
import { LanguageContext } from "../language-provider";

export default function InfoNavbar({
  title,
  exitQuiz,
}: Readonly<{ title: string | undefined; exitQuiz: () => void }>) {
  const { translations } = useContext(LanguageContext);
  const showInfo = () => {
    toast.info(translations.quiz_help);
  };

  return (
    <div className="mx-auto flex max-w-6xl items-center px-8 py-4">
      <button
        className="border-1 base-content flex -translate-x-2 items-center rounded-full border-2 p-2"
        onClick={exitQuiz}
      >
        <BiLeftArrow className="text-base-color" />
        <span className="sr-only">Back</span>
      </button>
      <h1 className="flex flex-1 items-center justify-center text-3xl font-bold text-primary lg:text-5xl">
        {title}
      </h1>
      <button
        onClick={showInfo}
        className="border-1 base-content flex translate-x-2 items-center rounded-full border-2 p-2"
      >
        <AiOutlineInfo className="text-base-color" />
      </button>
    </div>
  );
}
