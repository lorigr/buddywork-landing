"use client";

import React, { useContext, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useSession } from "next-auth/react";
import { FloatingDock } from "../ui/floating-dock";
import {
  IconBuildings,
  IconMessage,
  IconRadioactive,
  IconUserCircle,
} from "@tabler/icons-react";
import { GrList } from "react-icons/gr";
import { BiCalendar } from "react-icons/bi";
import { RiHomeLine } from "react-icons/ri";
import { LanguageContext } from "../language-provider";
import { FiHelpCircle } from "react-icons/fi";

const showNavbarPaths = [
  "/client",
  "/client/options",
  "/client/profile",
  "/client/quiz",
];

export default function AppNavbar() {
  const { translations } = useContext(LanguageContext);
  const routes = [
    {
      href: "/client",
      title: "Home",
      icon: <RiHomeLine className="h-full w-full" />,
    },
    {
      href: "/client/quiz",
      title: translations.quizzes,
      icon: <GrList className="h-full w-full" />,
    },
    {
      href: "/client/diary",
      title: translations.diary,
      icon: <BiCalendar className="h-full w-full " />,
    },
    {
      href: "/client/chat",
      title: "Chat",
      icon: <IconMessage className="h-full w-full " />,
      acceptedRoles: ["S"],
    },
    {
      href: "/client/profile",
      title: translations.profile,
      icon: <IconUserCircle className="h-full w-full " />,
    },
    {
      href: "/client/admin",
      title: "Admin",
      icon: <IconBuildings className="h-full w-full " />,
      acceptedRoles: ["A", "S", "M", "C"],
    },
    {
      href: "/client/system",
      title: "Sistema",
      icon: <IconRadioactive className="h-full w-full " />,
      acceptedRoles: ["S"],
    },
    {
      href: "/client/help",
      title: "Help center",
      icon: <FiHelpCircle className="h-full w-full " />,
    },
  ];
  const pathname = usePathname();

  const { data: session } = useSession();
  const [userRole, setUserRole] = useState<string | undefined>(undefined);
  const [showNavbar, setShowNavbar] = useState(false);
  const [shownRoutes, setShownRoutes] = useState(routes);

  useEffect(() => {
    const role = (session?.user as { role?: string })?.role;
    setUserRole(role);
    let newRoutes = routes;
    if (role !== undefined) {
      newRoutes = routes.filter(
        (route) =>
          !route.acceptedRoles || route.acceptedRoles.includes(role as string),
      );
    }
    setShownRoutes(newRoutes);
  }, [session?.user]);

  useEffect(() => {
    if (showNavbarPaths.includes(pathname)) {
      setShowNavbar(true);
    } else {
      setShowNavbar(false);
    }
  }, [pathname]);

  return (
    <>
      {showNavbar && (
        <div className="fixed bottom-2 flex w-full items-center justify-end lg:justify-center">
          <FloatingDock items={shownRoutes} />
        </div>
      )}
    </>
  );
}
