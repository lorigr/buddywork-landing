import React, { useContext } from "react";

import { FaTimes } from "react-icons/fa";
import { HiDotsVertical } from "react-icons/hi";
import { MdAddToHomeScreen } from "react-icons/md";
import { ImArrowUp } from "react-icons/im";
import { LanguageContext } from "../language-provider";

interface Props {
  closePrompt: () => void;
  doNotShowAgain: () => void;
}

export default function AddToMobileChrome(props: Props) {
  const { translations } = useContext(LanguageContext);
  const { closePrompt, doNotShowAgain } = props;

  return (
    <div className="fixed left-0 right-0 top-0 z-50 h-[60%] px-4 pt-12 text-base-content">
      <ImArrowUp className="absolute right-[10px] top-[10px] z-10 animate-bounce text-4xl text-primary" />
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
          <p>{translations.go_down_then_press} :</p>
          <div className="flex w-full items-center justify-between rounded-lg bg-zinc-800 px-4 py-2 ">
            <MdAddToHomeScreen className="text-2xl" />
            <p>{translations.add_to_home}</p>
          </div>
        </div>
        <button className="border-2 p-1" onClick={doNotShowAgain}>
          {translations.got_it}
        </button>
      </div>
    </div>
  );
}
