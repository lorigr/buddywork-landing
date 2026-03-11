import React, { useContext } from "react";

import { AiOutlinePlusSquare } from "react-icons/ai";
import { FaTimes, FaBars } from "react-icons/fa";
import { ImArrowDown } from "react-icons/im";
import { FiShare } from "react-icons/fi";
import { LanguageContext } from "../language-provider";

interface Props {
  closePrompt: () => void;
  doNotShowAgain: () => void;
}

export default function AddToMobileFirefoxIos(props: Props) {
  const { translations } = useContext(LanguageContext);
  const { closePrompt, doNotShowAgain } = props;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 h-[70%] px-4 pb-12 text-base-content">
      <div className="relative flex h-full flex-col items-center justify-around rounded-xl bg-base-200 p-4 text-center">
        <button className="absolute right-0 top-0 p-3" onClick={closePrompt}>
          <FaTimes className="text-2xl" />
        </button>
        <p className="text-lg">{translations.PWA_tutorial_welcome}</p>
        <div className="flex items-center gap-2 text-lg">
          <p>{translations.press} </p>
          <FaBars className="text-4xl" />
          <p>icon</p>
        </div>
        <div className="flex w-full flex-col items-center gap-2 px-4 text-lg">
          <p>{translations.go_down_then_press}</p>
          <div className="flex w-full items-center justify-between rounded-lg bg-zinc-800 px-8 py-2">
            <p>{translations.share}</p>
            <FiShare className="text-2xl" />
          </div>
        </div>
        <div className="flex w-full flex-col items-center gap-2 px-4 text-lg">
          <p>{translations.press}</p>
          <div className="flex w-full items-center justify-between rounded-lg bg-zinc-800 px-8 py-2">
            <p>{translations.add_to_home}</p>
            <AiOutlinePlusSquare className="text-2xl" />
          </div>
        </div>
        <button className="border-2 p-1" onClick={doNotShowAgain}>
          {translations.got_it}
        </button>
        <ImArrowDown className="absolute -bottom-[50px] right-[5px] z-10 animate-bounce text-4xl text-primary" />
      </div>
    </div>
  );
}
