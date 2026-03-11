import React, { useContext } from "react";
import Link from "next/link";

import { FaTimes } from "react-icons/fa";
import { LanguageContext } from "../language-provider";

interface Props {
  closePrompt: () => void;
  doNotShowAgain: () => void;
}

export default function AddToOtherBrowser(props: Props) {
  const { translations } = useContext(LanguageContext);
  const { closePrompt, doNotShowAgain } = props;
  const searchUrl = `https://www.google.com/search?q=add+to+home+screen+for+common-mobile-browsers`;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 flex h-[60%] flex-col items-center justify-around px-4 pb-12 text-base-content">
      <div className="relative flex h-full flex-col items-center justify-around rounded-xl bg-base-200 p-4 text-center">
        <button className="absolute right-0 top-0 p-3" onClick={closePrompt}>
          <FaTimes className="text-2xl" />
        </button>
        <p className="text-lg">{translations.PWA_tutorial_welcome}</p>
        <div className="flex flex-col items-center gap-4 text-lg">
          <p>{translations.PWA_tutorial_no_browser}</p>
          <Link className="text-primary" href={searchUrl} target="_blank">
            {translations.go}
          </Link>
        </div>
        <button className="border-2 p-1" onClick={doNotShowAgain}>
          {translations.got_it}
        </button>
      </div>
    </div>
  );
}
