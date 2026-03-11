"use client";
import { useContext, useEffect, useState } from "react";
import { Dialog } from "@headlessui/react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useSession } from "next-auth/react";
import CompanySelector from "./CompanySelector";
import { LanguageContext } from "../language-provider";

export default function Navbar() {
  const { language, translations } = useContext(LanguageContext) as {
    language: "it" | "en";
    translations: any;
  };
  const whitelabelIconPath =
    process.env.NEXT_PUBLIC_WHITELABEL_ICON_PATH || "/loading.svg";
  const help_email =
    process.env.NEXT_PUBLIC_HELP_EMAIL || "support@welbemo.com";

  const navigation = [
    {
      name: {
        en: "Dashboard",
        it: "Dashboard",
      },
      link: "/client/admin",
      roles: ["A", "C", "S"],
    },
    {
      name: {
        en: "Users",
        it: "Utenti",
      },
      link: "/client/admin/utenti",
      roles: ["A", "S"],
    },
    {
      name: {
        en: "Evaluation (IT)",
        it: "Valutazione",
      },
      link: "/client/admin/valutazione",
      roles: ["A", "C", "S"],
    },
    {
      name: {
        en: "Diary",
        it: "Diario",
      },
      link: "/client/admin/diario",
      roles: ["A", "S"],
    },
    {
      name: {
        en: "Consultants",
        it: "Consulenti",
      },
      link: "/client/admin/consulenti",
      roles: ["A", "S"],
    },
    // {
    //   name: {
    //     en: "Slack",
    //     it: "Slack",
    //   },
    //   link: "/client/admin/slack",
    //   roles: ["A", "S"],
    // },
  ];

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const pathname = usePathname();
  const isActiveRoute = (route: string) => {
    return pathname === route;
  };

  const { data: session, status } = useSession();
  const [userRole, setUserRole] = useState<string | undefined | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (session) {
      setUserRole((session.user as { role?: string })?.role);
      setLoading(false);
    }
  }, [session]);

  const navigateTo = (route: string) => {
    window.location.href = route;
    setMobileMenuOpen(false);
  };

  return (
    <header className="bg-base-100">
      {!loading && (
        <>
          <nav
            className="mx-auto flex max-w-[120em] items-center justify-between p-4"
            aria-label="Global"
          >
            <div className="flex items-center gap-x-6 lg:gap-x-14">
              <Link href="/client" className="-m-1.5 p-1.5">
                <Image
                  width={32}
                  height={32}
                  className="h-12 w-auto"
                  src={whitelabelIconPath}
                  alt=""
                />
              </Link>
              <CompanySelector />
            </div>
            <div className="flex lg:hidden">
              <button
                type="button"
                className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-base-content"
                onClick={() => setMobileMenuOpen(true)}
              >
                <span className="sr-only">Open main menu</span>
                <Bars3Icon className="h-6 w-6" aria-hidden="true" />
              </button>
            </div>
            <div className="hidden lg:flex lg:gap-x-12">
              {navigation.map((item) => (
                <div key={item.name[language]}>
                  {userRole && item.roles.includes(userRole) && (
                    <Link
                      href={item.link}
                      className={`text-sm leading-6 duration-150 hover:text-secondary ${
                        isActiveRoute(item.link)
                          ? "font-black text-primary"
                          : "font-semibold text-base-content/70"
                      }`}
                    >
                      {item.name[language]}
                    </Link>
                  )}
                </div>
              ))}
              <Link
                href="mailto:team@welbemo.com"
                className="text-sm font-semibold leading-6 text-primary"
              >
                {translations.support} <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </nav>
          <Dialog
            as="div"
            className="lg:hidden"
            open={mobileMenuOpen}
            onClose={setMobileMenuOpen}
          >
            <div className="fixed inset-0 z-10" />
            <Dialog.Panel className="fixed inset-y-0 right-0 z-10 w-full overflow-y-auto bg-card px-6 py-6 sm:max-w-sm sm:ring-1 sm:ring-gray-900/10">
              <div className="flex items-center justify-between">
                <Link href="#" className="-m-1.5 p-1.5">
                  <span className="sr-only">Welbemo</span>
                  <Image
                    width={32}
                    height={32}
                    className="h-8 w-auto"
                    src="/logo.svg"
                    alt=""
                  />
                </Link>
                <button
                  type="button"
                  className="-m-2.5 rounded-md p-2.5 text-base-content"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <span className="sr-only">Close menu</span>
                  <XMarkIcon className="h-6 w-6" aria-hidden="true" />
                </button>
              </div>
              <div className="mt-6 flow-root">
                <div className="-my-6 divide-y divide-gray-500/10">
                  <div className="space-y-2 py-6">
                    {navigation.map((item) => (
                      <div
                        key={item.name[language]}
                        onClick={() => navigateTo(item.link)}
                        className={`-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-base-content hover:bg-primary ${
                          isActiveRoute(item.link)
                            ? "text-primary"
                            : "text-base-content/70"
                        }`}
                      >
                        {item.name[language]}
                      </div>
                    ))}
                  </div>
                  <div className="py-6">
                    <Link
                      href={`mailto:${help_email}`}
                      className="text-sm font-semibold leading-6 text-primary"
                    >
                      {translations.support}{" "}
                      <span aria-hidden="true">&rarr;</span>
                    </Link>
                  </div>
                </div>
              </div>
            </Dialog.Panel>
          </Dialog>
        </>
      )}
    </header>
  );
}
