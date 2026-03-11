import React, { useContext } from "react";
import Image from "next/image";

import { FaTimes } from "react-icons/fa";
import { HiDotsVertical } from "react-icons/hi";
import { ImArrowDownRight } from "react-icons/im";
import ffIcon from "@/firefox-install.png";
import { BsDownload } from "react-icons/bs";
import { LanguageContext } from "../language-provider";

interface Props {
  closePrompt: () => void;
  doNotShowAgain: () => void;
}

export default function AddToMobileFirefox(props: Props) {
  const { translations } = useContext(LanguageContext);
  const { closePrompt, doNotShowAgain } = props;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 h-[60%] px-4 pb-12 text-base-content">
      <div className="relative flex h-full flex-col items-center justify-around rounded-xl bg-base-200 p-4 text-center">
        <button className="absolute right-0 top-0 p-3" onClick={closePrompt}>
          <FaTimes className="text-2xl" />
        </button>
        <p className="text-lg">{translations.PWA_tutorial_welcome}</p>
        <div className="flex items-center gap-2 text-lg">
          <p>{translations.press} </p>
          <HiDotsVertical className="text-4xl" />
          <p>icon</p>
        </div>
        <div className="flex w-full flex-col items-center gap-2 px-4 text-lg">
          <p>{translations.go_down_then_press}:</p>
          <div className="flex w-full items-center justify-around rounded-lg bg-zinc-800 px-4 py-2">
            <div className="flex items-center gap-6">
              <BsDownload />
              <p>{translations.install}</p>
            </div>
          </div>
        </div>
        <button className="border-2 p-1" onClick={doNotShowAgain}>
          {translations.got_it}
        </button>
        <ImArrowDownRight className="absolute -bottom-[50px] right-1 z-10 animate-bounce text-4xl text-primary" />
      </div>
    </div>
  );
}
