"use client";

import { BsQuestionLg } from "react-icons/bs";
import { BiLeftArrow } from "react-icons/bi";
import Link from "next/link";
import { toast } from "sonner";
import posthog from "posthog-js";

export default function InfoNavbar({
  title,
  link,
  helpTitle,
  helpMessage,
  fixed,
  bg,
  border_white,
}: Readonly<{
  title?: string;
  link: string;
  helpTitle?: string;
  helpMessage?: string;
  fixed?: boolean;
  bg?: string;
  border_white?: boolean;
}>) {
  function showToast() {
    if (!helpTitle || !helpMessage) return;

    posthog.capture("help_message_shown", {
      title: helpTitle,
      message: helpMessage,
    });

    if (!helpMessage) {
      toast.info(helpTitle);
    } else {
      const descriptionString = helpMessage.split("\n");
      toast.info(helpTitle, {
        description: descriptionString,
        duration: 4000,
      });
    }
  }

  return (
    <div
      className={`z-40 mx-auto flex w-full max-w-6xl items-center px-4 py-4 backdrop-blur-3xl ${
        fixed ? "fixed" : ""
      }
      ${bg ? bg : "bg-base-100"}
      
      `}
    >
      <Link
        className={`base-content flex items-center rounded-full border-2 ${
          border_white ? "border-base-content" : "border-primary"
        } p-[0.4rem] lg:p-2`}
        href={link}
      >
        <BiLeftArrow className="text-base-color text-xl" />
        <span className="sr-only">Back</span>
      </Link>
      <h1
        className={`flex flex-1 items-center justify-center px-1 text-3xl font-black capitalize md:text-5xl lg:text-6xl ${
          bg === "bg-primary" ? "text-base-content" : "text-primary"
        }`}
      >
        {title && title.length > 25 ? `${title.slice(0, 25)}...` : title}
      </h1>
      <div
        className={`base-content flex cursor-help items-center rounded-full border-2 ${
          border_white ? "border-base-content" : "border-primary"
        } p-[0.4rem] lg:p-2`}
        onClick={showToast}
      >
        <BsQuestionLg className="text-base-color text-xl" />
      </div>
    </div>
  );
}
