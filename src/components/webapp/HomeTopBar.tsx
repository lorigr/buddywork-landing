"use client";
import React, { useState, useEffect, useContext } from "react";
import Link from "next/link";
import { IoIosNotifications } from "react-icons/io";
import { useSession } from "next-auth/react";
import posthog from "posthog-js";
import { FetchUserNotifications } from "@/fetch/notifications";
import Notifications from "./Notifications";
import { LanguageContext } from "../language-provider";

export default function HomeTopBar({ quizzes }: { quizzes: Quiz[] }) {
  const { data: session, status } = useSession();
  const user = (session?.user as { name?: string })?.name;

  const [showNotify, setShowNotify] = useState(false);
  const { data } = FetchUserNotifications();
  const [notifications, setNotifications] = useState<QuizNotification[]>(data);

  useEffect(() => {
    setNotifications(data);
  }, [data]);

  const showNotification = () => {
    setShowNotify(!showNotify);
  };

  const handleNotifyDeleted = (quiz_title: string) => {
    setNotifications((prev) => prev.filter((n) => n.quiz_title !== quiz_title));
  };

  const { translations } = useContext(LanguageContext);

  return (
    <div className="z-40 mx-auto mb-4 w-full max-w-6xl">
      <div className="container mx-auto flex h-10 w-full items-center justify-between px-2 md:px-3">
        <div className="flex items-center">
          <h3 className="text-light md:text-md -mb-1.5 text-sm lg:text-lg">
            {translations.hello}
          </h3>

          <Link
            href={"/client/profile"}
            className="hover:text-primary-dark user_link ml-0.5 pl-1 text-xl font-black capitalize tracking-tight text-primary transition-colors duration-300 ease-in-out hover:underline md:text-2xl lg:text-3xl"
            onClick={() => {
              posthog.capture("profile_clicked_from_home");
            }}
          >
            {user}
          </Link>
        </div>

        <button
          className="rounded-full align-top text-2xl duration-300 hover:text-primary"
          onClick={() => showNotification()}
        >
          <div
            className={`relative rounded-full p-2 transition-colors ${
              showNotify ? "text-primary" : ""
            }`}
          >
            <IoIosNotifications />
            {notifications?.length > 0 && (
              <div className="absolute right-[3px] top-1 h-3 w-3 animate-pulse rounded-full bg-red-500" />
            )}
          </div>
        </button>

        <Notifications
          showNotify={showNotify}
          notifications={notifications}
          onNotificationDelete={handleNotifyDeleted}
          quizzes={quizzes}
        />
      </div>
    </div>
  );
}
